import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  FileText,
  Eye,
  UserPlus,
  CalendarDaysIcon,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  getAllExaminations,
  createExamination,
  updateExaminationById,
  deleteExaminationById,
  updateExaminationStatus,
} from "@/services/examination.service";

const initialFormState = {
  name: "",
  startDate: "",
  endDate: "",
};

export default function AdminExaminations() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [examinations, setExaminations] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingExam, setDeletingExam] = useState(null);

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
      toast.error("Failed to load examinations");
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
      toast.success(
        `Examination ${
          !currentStatus ? "activated" : "deactivated"
        } successfully!`
      );
      fetchExaminations();
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update examination status");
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
    console.log(form);

    try {
      if (isEditing) {
        const result = await updateExaminationById(editingId, form);
        if (result) {
          handleReset();
          fetchExaminations();
        }
      } else {
        const result = await createExamination(form);
        if (result) {
          handleReset();
          fetchExaminations();
        }
      }
    } catch (error) {
      console.error("Error saving examination:", error);
      toast.error("Failed to save examination");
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
      toast.error(error.message || "Failed to delete examination");
      setIsDeleteOpen(false);
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-700 mx-auto"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Examination Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Create and manage school examinations
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                className="bg-red-700 hover:bg-red-800 text-white flex-1"
                onClick={() =>
                  navigate("/school/examinations/create-datesheet")
                }
              >
                <CalendarDaysIcon className="w-4 h-4" />
                Create Datesheet
              </Button>
              <Button
                className="bg-red-700 hover:bg-red-800 text-white flex-1"
                onClick={() => navigate("/school/examinations/view-datesheet")}
              >
                <Eye className="w-4 h-4" />
                View Datesheet
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-red-700" />
                  {isEditing ? "Edit Examination" : "Add New Examination"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4 text-red-700" />
                      Examination Name *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., Mid-Term Exam 2025"
                      value={form.name}
                      onChange={(e) => handleFormChange("name", e.target.value)}
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Start Date */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-red-700" />
                      Start Date *
                    </Label>
                    <Input
                      type="date"
                      value={form.startDate}
                      onChange={(e) =>
                        handleFormChange("startDate", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* End Date */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-red-700" />
                      End Date *
                    </Label>
                    <Input
                      type="date"
                      value={form.endDate}
                      onChange={(e) =>
                        handleFormChange("endDate", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 bg-red-700 hover:bg-red-800 h-11"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                          {isEditing ? "Updating..." : "Adding..."}
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 mr-2" />
                          {isEditing ? "Update Exam" : "Add Exam"}
                        </>
                      )}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        disabled={submitting}
                        className="h-11 px-6"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right: Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm p-0">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  All Examinations
                </h2>

                {examinations.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">
                      No examinations available
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      Add an examination using the form
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-semibold">#</TableHead>
                          <TableHead className="font-semibold">Name</TableHead>
                          <TableHead className="font-semibold">
                            Start Date
                          </TableHead>
                          <TableHead className="font-semibold">
                            End Date
                          </TableHead>
                          <TableHead className="font-semibold">
                            Status
                          </TableHead>
                          <TableHead className="font-semibold text-right">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {examinations.map((exam, index) => (
                          <TableRow key={exam._id}>
                            <TableCell className="font-medium">
                              {index + 1}
                            </TableCell>
                            <TableCell className="font-medium">
                              {exam.name}
                            </TableCell>
                            <TableCell>{formatDate(exam.startDate)}</TableCell>
                            <TableCell>{formatDate(exam.endDate)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Switch
                                  checked={exam.isActive}
                                  onCheckedChange={() =>
                                    handleToggleStatus(exam._id, exam.isActive)
                                  }
                                  className={`${
                                    exam.isActive
                                      ? "data-[state=checked]:bg-green-600 cursor-pointer"
                                      : "data-[state=unchecked]:bg-red-600 cursor-pointer"
                                  }`}
                                />
                                <Badge
                                  className={`${
                                    exam.isActive
                                      ? "bg-green-100 text-green-800 border-green-200"
                                      : "bg-red-100 text-red-800 border-red-200"
                                  }`}
                                >
                                  {exam.isActive ? "Active" : "Inactive"}
                                </Badge>
                              </div>
                            </TableCell>

                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(exam)}
                                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                                >
                                  <Edit className="h-4 w-4 mr-1" />
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteClick(exam)}
                                  className="border-red-700 text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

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
      </div>
    </div>
  );
}
