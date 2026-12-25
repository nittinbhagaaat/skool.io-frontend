import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Switch } from "@/components/ui/switch";
import { Plus, Edit, Trash2, FileText, TicketCheck } from "lucide-react";
import { toast } from "sonner";
import {
  getAllExaminations,
  createExamination,
  updateExaminationById,
  deleteExaminationById,
  updateExaminationStatus,
  publishAdmitCard,
} from "@/services/examination.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminExaminationsHeader from "@/components/admin/academics/examinations/AdminExaminationsHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";
import Modal from "@/components/common/Modal";

const initialFormState = {
  name: "",
  startDate: "",
  endDate: "",
};

export default function AdminExaminations() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [examinations, setExaminations] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingExam, setDeletingExam] = useState(null);

  // Admit Card publish modal state
  const [admitCardExam, setAdmitCardExam] = useState(null);
  const [admitIncludeDatesheet, setAdmitIncludeDatesheet] = useState(true);
  const [admitInstructions, setAdmitInstructions] = useState("");
  const [publishingAdmitCard, setPublishingAdmitCard] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("academics");

  useEffect(() => {
    fetchExaminations();
  }, []);

  const fetchExaminations = async () => {
    setLoading(true);
    try {
      const data = await getAllExaminations();
      setExaminations(data || []);
    } catch (error) {
      console.error("Error fetching examinations:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleToggleStatus = async (examId, currentStatus) => {
    try {
      await updateExaminationStatus(examId, !currentStatus);
      fetchExaminations();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const handleOpenAddModal = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
    setIsFormModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleOpenAdmitCardModal = (exam) => {
    setAdmitCardExam(exam);
    setAdmitIncludeDatesheet(exam?.admitCard?.includeDatesheet ?? true);
    setAdmitInstructions(exam?.admitCard?.instructions || "");
  };

  const handlePublishAdmitCard = async (nextPublished) => {
    if (!admitCardExam) return;
    setPublishingAdmitCard(true);
    try {
      await publishAdmitCard(admitCardExam._id, {
        isPublished: nextPublished,
        includeDatesheet: admitIncludeDatesheet,
        instructions: admitInstructions,
      });
      setAdmitCardExam(null);
      fetchExaminations();
    } catch {
      // Error toast handled in service
    } finally {
      setPublishingAdmitCard(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.startDate || !form.endDate) {
      toast.error("Please fill all required fields");
      return;
    }

    if (new Date(form.startDate) > new Date(form.endDate)) {
      toast.error("Start date must be before end date");
      return;
    }

    setSubmitting(true);

    try {
      if (isEditing) {
        const result = await updateExaminationById(editingId, form);
        if (result) {
          handleCloseModal();
          fetchExaminations();
        }
      } else {
        const result = await createExamination(form);
        if (result) {
          handleCloseModal();
          fetchExaminations();
        }
      }
    } catch (error) {
      console.error("Error saving examination:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (exam) => {
    setForm({
      name: exam.name || "",
      startDate: exam.startDate
        ? new Date(exam.startDate).toISOString().split("T")[0]
        : "",
      endDate: exam.endDate
        ? new Date(exam.endDate).toISOString().split("T")[0]
        : "",
    });
    setIsEditing(true);
    setEditingId(exam._id);
    setIsFormModalOpen(true);
  };

  const handleDeleteClick = (exam) => {
    setDeletingExam(exam);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingExam) return;

    try {
      const result = await deleteExaminationById(deletingExam._id);
      if (result) {
        setIsDeleteOpen(false);
        setDeletingExam(null);
        fetchExaminations();
      }
    } catch (error) {
      console.error("Error deleting examination:", error);
      setIsDeleteOpen(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminExaminationsHeader
          elements={[
            canAdd && (
              <Button
                key="add-examination"
                onClick={handleOpenAddModal}
                style={{ backgroundColor: primaryColor }}
                className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
              >
                <Plus className="w-4 h-4 stroke-[3]" /> Add Examination
              </Button>
            ),
          ].filter(Boolean)}
        />

        {/* FULL WIDTH EXAMINATIONS TABLE */}
        <DataTable
          title="All Examinations"
          titleIcon={<FileText className="h-4 w-4 text-red-700" />}
          headerBadge={`${examinations.length} Exams`}
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {index + 1}
                </span>
              ),
            },
            {
              key: "name",
              label: "Name",
              render: (exam) => <span className="font-bold text-sm text-gray-900">{exam.name}</span>,
            },
            {
              key: "startDate",
              label: "Start Date",
              className: "text-xs text-gray-600 font-medium",
              render: (exam) => formatDate(exam.startDate),
            },
            {
              key: "endDate",
              label: "End Date",
              className: "text-xs text-gray-600 font-medium",
              render: (exam) => formatDate(exam.endDate),
            },
            {
              key: "status",
              label: "Status",
              render: (exam) => (
                <div className="flex items-center gap-2">
                  <Switch
                    checked={exam.isActive}
                    disabled={!canEdit}
                    onCheckedChange={() => handleToggleStatus(exam._id, exam.isActive)}
                    className={`${
                      exam.isActive
                        ? "data-[state=checked]:bg-green-600 cursor-pointer"
                        : "data-[state=unchecked]:bg-red-600 cursor-pointer"
                    }`}
                  />
                  <Badge
                    className={`${
                      exam.isActive
                        ? "bg-green-100 text-green-800 border-green-200 text-xs"
                        : "bg-red-100 text-red-800 border-red-200 text-xs"
                    }`}
                  >
                    {exam.isActive ? "Active" : "Inactive"}
                  </Badge>
                </div>
              ),
            },
            {
              key: "admitCard",
              label: "Admit Card",
              render: (exam) =>
                exam?.admitCard?.isPublished ? (
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-[11px]">
                    {exam.admitCard.includeDatesheet
                      ? "Published · With Datesheet"
                      : "Published · No Datesheet"}
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-slate-500 border-slate-200 text-[11px]">
                    Not Published
                  </Badge>
                ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right space-x-1",
              render: (exam) => (
                <div className="flex justify-end gap-1.5">
                  {canEdit && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleOpenAdmitCardModal(exam)}
                      className="h-8 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                    >
                      <TicketCheck className="h-3.5 w-3.5 mr-1" />
                      {exam?.admitCard?.isPublished ? "Admit Card" : "Publish Admit Card"}
                    </Button>
                  )}
                  {canEdit && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(exam)}
                      className="h-8 text-xs border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      <Edit className="h-3.5 w-3.5 mr-1" />
                      Edit
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteClick(exam)}
                      className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" />
                      Delete
                    </Button>
                  )}
                </div>
              ),
            },
          ]}
          data={examinations}
          emptyMessage="No examinations available."
          itemsPerPage={10}
          cardWrapper={true}
        />

        {/* EXAMINATION FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={isEditing ? "Edit Examination" : "Add New Examination"}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Examination Name <span className="text-red-500">*</span>
              </Label>
              <Input
                type="text"
                placeholder="e.g., Mid-Term Exam 2025"
                value={form.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
                disabled={submitting}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Start Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => handleFormChange("startDate", e.target.value)}
                  disabled={submitting}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  End Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => handleFormChange("endDate", e.target.value)}
                  disabled={submitting}
                  className="h-9 text-xs border-gray-300"
                />
              </div>
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting || !form.name || !form.startDate || !form.endDate}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {submitting ? (
                  "Saving..."
                ) : isEditing ? (
                  "Update Exam"
                ) : (
                  "Add Exam"
                )}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the examination{" "}
                <span className="font-semibold">"{deletingExam?.name}"</span>.
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Examination
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* ADMIT CARD PUBLISH MODAL */}
        <Modal
          isOpen={Boolean(admitCardExam)}
          onClose={() => setAdmitCardExam(null)}
          title="Publish Examination Admit Card"
          subtitle={`Configure student admit card release for "${admitCardExam?.name || ""}"`}
          maxWidth="max-w-lg"
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-gray-800">
                Datesheet Inclusion Option
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAdmitIncludeDatesheet(true)}
                  className={`text-left rounded-lg border p-3 transition-colors ${
                    admitIncludeDatesheet
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-light)]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <p className="font-semibold text-xs text-gray-900">
                    Publish With Datesheet
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Attaches the student's class subject schedule & timings directly on the admit card.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setAdmitIncludeDatesheet(false)}
                  className={`text-left rounded-lg border p-3 transition-colors ${
                    !admitIncludeDatesheet
                      ? "border-[var(--color-primary)] bg-[var(--color-primary-light)]"
                      : "border-gray-200 bg-white hover:bg-gray-50"
                  }`}
                >
                  <p className="font-semibold text-xs text-gray-900">
                    Publish Without Datesheet
                  </p>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Publishes candidate hall ticket details & instructions without timetable rows.
                  </p>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Exam Hall Instructions (Optional)
              </Label>
              <textarea
                rows={3}
                value={admitInstructions}
                onChange={(e) => setAdmitInstructions(e.target.value)}
                placeholder="e.g., Report 15 minutes early with valid school ID card..."
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-gray-100">
              {admitCardExam?.admitCard?.isPublished && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handlePublishAdmitCard(false)}
                  disabled={publishingAdmitCard}
                  className="text-red-600 border-red-200 hover:bg-red-50 mr-auto"
                >
                  Unpublish
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                onClick={() => setAdmitCardExam(null)}
                disabled={publishingAdmitCard}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={() => handlePublishAdmitCard(true)}
                disabled={publishingAdmitCard}
              >
                <TicketCheck className="h-4 w-4" />
                {publishingAdmitCard
                  ? "Publishing..."
                  : admitCardExam?.admitCard?.isPublished
                    ? "Update Admit Card"
                    : "Publish Admit Card"}
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
}
