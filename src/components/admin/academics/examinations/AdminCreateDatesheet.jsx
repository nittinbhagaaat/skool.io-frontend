/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import {
  Plus,
  Edit,
  Trash2,
  FileText,
  BookOpen,
  X,
  Search,
  Eye,
  Printer,
} from "lucide-react";
import { toast } from "sonner";
import { getAllExaminations } from "@/services/examination.service";
import { getAllClasses } from "@/services/class.service";
import { getAllSubjects } from "@/services/subject.service";
import {
  createDatesheet,
  getAllDatesheets,
  updateDatesheetById,
  deleteDatesheetById,
  getDatesheetByExamAndClass,
} from "@/services/datesheet.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminCreateDatesheetHeader from "./AdminCreateDatesheetHeader";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";
import { Badge } from "@/components/ui/badge";
import { useReactToPrint } from "react-to-print";
import { SCHOOL_PATH, getImageUrl } from "@/utils/constants";
import { Separator } from "@/components/ui/separator";

const emptySubjectRow = () => ({
  subject: "",
  date: "",
  startTime: "",
  endTime: "",
});

export default function AdminCreateDatesheet() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Data lists
  const [examinations, setExaminations] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [datesheets, setDatesheets] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Create / Edit Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [subjectRows, setSubjectRows] = useState([emptySubjectRow()]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // View Datesheet Modal State
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [viewingSchedules, setViewingSchedules] = useState([]);
  const [viewingSchoolData, setViewingSchoolData] = useState({});
  const [viewingExamName, setViewingExamName] = useState("");
  const [viewingClassName, setViewingClassName] = useState("");
  const [fetchingView, setFetchingView] = useState(false);

  // Print ref
  const printRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Datesheet-${viewingExamName}-${viewingClassName}`,
  });

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingDatesheet, setDeletingDatesheet] = useState(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [examsData, classesData, subjectsData, datesheetsData] =
        await Promise.all([
          getAllExaminations(),
          getAllClasses(),
          getAllSubjects(),
          getAllDatesheets(),
        ]);

      setExaminations(examsData || []);
      setClasses(classesData || []);
      setSubjects(subjectsData || []);
      setDatesheets(datesheetsData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setSelectedExam("");
    setSelectedClass("");
    setSubjectRows([emptySubjectRow()]);
    setIsEditing(false);
    setEditingId(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedExam("");
    setSelectedClass("");
    setSubjectRows([emptySubjectRow()]);
    setIsEditing(false);
    setEditingId(null);
  };

  // Add / Remove Subject Rows
  const handleAddSubjectRow = () => {
    setSubjectRows((prev) => [...prev, emptySubjectRow()]);
  };

  const handleRemoveSubjectRow = (index) => {
    if (subjectRows.length === 1) {
      toast.error("At least one subject row is required");
      return;
    }
    setSubjectRows((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubjectRowChange = (index, field, value) => {
    setSubjectRows((prev) =>
      prev.map((row, i) => (i === index ? { ...row, [field]: value } : row))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedExam || !selectedClass) {
      toast.error("Please select an Examination and a Class");
      return;
    }

    for (let i = 0; i < subjectRows.length; i++) {
      const row = subjectRows[i];
      if (!row.subject || !row.date || !row.startTime || !row.endTime) {
        toast.error(`Please fill all fields for subject row #${i + 1}`);
        return;
      }
    }

    setSubmitting(true);

    try {
      const payload = {
        examination: selectedExam,
        class: selectedClass,
        subjects: subjectRows,
      };

      if (isEditing && editingId) {
        const result = await updateDatesheetById(editingId, payload);
        if (result) {
          handleCloseModal();
          fetchAllData();
        }
      } else {
        const result = await createDatesheet(payload);
        if (result) {
          handleCloseModal();
          fetchAllData();
        }
      }
    } catch (error) {
      console.error("Error saving datesheet entry:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (datesheetDoc) => {
    setSelectedExam(datesheetDoc.examination?._id || datesheetDoc.examination);
    setSelectedClass(datesheetDoc.class?._id || datesheetDoc.class);

    const formattedRows = (datesheetDoc.schedules || []).map((sch) => ({
      subject: sch.subject?._id || sch.subject,
      date: sch.date ? new Date(sch.date).toISOString().split("T")[0] : "",
      startTime: sch.startTime || "",
      endTime: sch.endTime || "",
    }));

    setSubjectRows(formattedRows.length > 0 ? formattedRows : [emptySubjectRow()]);
    setIsEditing(true);
    setEditingId(datesheetDoc._id);
    setIsModalOpen(true);
  };

  const handleView = async (datesheetDoc) => {
    const examId = datesheetDoc.examination?._id || datesheetDoc.examination;
    const classId = datesheetDoc.class?._id || datesheetDoc.class;
    setViewingExamName(datesheetDoc.examination?.name || "Examination");
    setViewingClassName(datesheetDoc.class?.className || "Class");

    setFetchingView(true);
    setIsViewModalOpen(true);

    try {
      const { datesheets: schedulesData, schoolData } =
        await getDatesheetByExamAndClass(examId, classId);

      setViewingSchedules(schedulesData || []);
      setViewingSchoolData(schoolData || {});
    } catch (error) {
      console.error("Error fetching datesheet view:", error);
      setViewingSchedules([]);
    } finally {
      setFetchingView(false);
    }
  };

  const handleDeleteClick = (datesheetDoc) => {
    setDeletingDatesheet(datesheetDoc);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingDatesheet) return;

    try {
      const result = await deleteDatesheetById(deletingDatesheet._id);
      if (result) {
        setIsDeleteOpen(false);
        setDeletingDatesheet(null);
        fetchAllData();
      }
    } catch (error) {
      console.error("Error deleting datesheet:", error);
      setIsDeleteOpen(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatLongDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";
    return new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Filter datesheets by search query
  const filteredDatesheets = datesheets.filter((doc) => {
    const q = searchQuery.toLowerCase();
    const examName = (doc.examination?.name || "").toLowerCase();
    const className = (doc.class?.className || "").toLowerCase();
    return examName.includes(q) || className.includes(q);
  });

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminCreateDatesheetHeader />

        {/* TOP ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Datesheet Management</h2>
            <p className="text-xs text-gray-500">Create & manage exam timetables for each class.</p>
          </div>

          <Button
            onClick={handleOpenAddModal}
            style={{ backgroundColor: primaryColor }}
            className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
          >
            <Plus className="w-4 h-4 stroke-[3]" /> Create Datesheet
          </Button>
        </div>

        {/* FULL WIDTH DATESHEET TABLE */}
        <DataTable
          title="All Class Datesheets"
          titleIcon={<FileText className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredDatesheets.length} Datesheets`}
          headerActions={
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <Input
                placeholder="Search exam or class..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-xs bg-white border-gray-200"
              />
            </div>
          }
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
              key: "examination",
              label: "Examination",
              render: (doc) => (
                <span className="font-bold text-sm text-gray-900">
                  {doc.examination?.name || "N/A"}
                </span>
              ),
            },
            {
              key: "class",
              label: "Class",
              className: "font-semibold text-xs text-gray-700",
              render: (doc) => doc.class?.className || "N/A",
            },
            {
              key: "schedulesCount",
              label: "Total Subjects",
              render: (doc) => (
                <Badge className="bg-red-50 text-red-700 border-red-200 font-bold text-xs">
                  {doc.schedules?.length || 0} Subjects
                </Badge>
              ),
            },
            {
              key: "createdAt",
              label: "Created Date",
              className: "text-xs text-gray-500 font-medium",
              render: (doc) => formatDate(doc.createdAt),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right space-x-1",
              render: (doc) => (
                <div className="flex justify-end gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleView(doc)}
                    className="h-8 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                  >
                    <Eye className="h-3.5 w-3.5 mr-1" /> View
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(doc)}
                    className="h-8 text-xs border-blue-200 text-blue-600 hover:bg-blue-50"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" /> Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteClick(doc)}
                    className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1" /> Delete
                  </Button>
                </div>
              ),
            },
          ]}
          data={filteredDatesheets}
          itemsPerPage={10}
          emptyMessage="No datesheet records found."
          emptyIcon={<FileText className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* CREATE / EDIT DATESHEET MODAL */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          title={isEditing ? "Edit Class Datesheet" : "Create Class Datesheet"}
          maxWidth="max-w-3xl"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Exam & Class Selection */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-3.5 rounded-xl border border-gray-200">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Select Examination <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={selectedExam}
                  onValueChange={setSelectedExam}
                  disabled={submitting || isEditing}
                >
                  <SelectTrigger className="h-9 text-xs bg-white border-gray-300">
                    <SelectValue placeholder="Select examination" />
                  </SelectTrigger>
                  <SelectContent>
                    {examinations.map((exam) => (
                      <SelectItem key={exam._id} value={exam._id}>
                        {exam.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Select Class <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={selectedClass}
                  onValueChange={setSelectedClass}
                  disabled={submitting || isEditing}
                >
                  <SelectTrigger className="h-9 text-xs bg-white border-gray-300">
                    <SelectValue placeholder="Select class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls._id} value={cls._id}>
                        {cls.className}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* DYNAMIC SUBJECTS LIST */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-gray-800">
                  Subjects & Timings Schedule <span className="text-red-500">*</span>
                </Label>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleAddSubjectRow}
                  className="h-7 text-xs border-red-200 text-red-700 hover:bg-red-50 flex items-center gap-1 font-semibold"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Subject
                </Button>
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {subjectRows.map((row, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 bg-white border border-gray-200 rounded-xl space-y-3 shadow-2xs relative"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                      <span className="text-xs font-bold text-red-700 flex items-center gap-1.5">
                        <BookOpen className="h-3.5 w-3.5" /> Subject #{idx + 1}
                      </span>
                      {subjectRows.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveSubjectRow(idx)}
                          className="h-6 w-6 p-0 text-red-600 hover:bg-red-50 rounded-full"
                          title="Remove subject"
                        >
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      {/* Subject */}
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-gray-600">
                          Subject *
                        </Label>
                        <Select
                          value={row.subject}
                          onValueChange={(val) =>
                            handleSubjectRowChange(idx, "subject", val)
                          }
                          disabled={submitting}
                        >
                          <SelectTrigger className="h-8 text-xs border-gray-300">
                            <SelectValue placeholder="Subject" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects.map((sub) => (
                              <SelectItem key={sub._id} value={sub._id}>
                                {sub.subjectName}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      {/* Date */}
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-gray-600">
                          Date *
                        </Label>
                        <Input
                          type="date"
                          value={row.date}
                          onChange={(e) =>
                            handleSubjectRowChange(idx, "date", e.target.value)
                          }
                          disabled={submitting}
                          className="h-8 text-xs border-gray-300"
                        />
                      </div>

                      {/* Start Time */}
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-gray-600">
                          Start Time *
                        </Label>
                        <Input
                          type="time"
                          value={row.startTime}
                          onChange={(e) =>
                            handleSubjectRowChange(idx, "startTime", e.target.value)
                          }
                          disabled={submitting}
                          className="h-8 text-xs border-gray-300"
                        />
                      </div>

                      {/* End Time */}
                      <div className="space-y-1">
                        <Label className="text-[11px] font-semibold text-gray-600">
                          End Time *
                        </Label>
                        <Input
                          type="time"
                          value={row.endTime}
                          onChange={(e) =>
                            handleSubjectRowChange(idx, "endTime", e.target.value)
                          }
                          disabled={submitting}
                          className="h-8 text-xs border-gray-300"
                        />
                      </div>
                    </div>
                  </div>
                ))}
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
                disabled={submitting || !selectedExam || !selectedClass}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {submitting ? (
                  "Saving..."
                ) : isEditing ? (
                  "Update Datesheet"
                ) : (
                  `Save Datesheet (${subjectRows.length} ${
                    subjectRows.length === 1 ? "Subject" : "Subjects"
                  })`
                )}
              </Button>
            </div>
          </form>
        </Modal>

        {/* VIEW & PRINT DATESHEET MODAL */}
        <Modal
          isOpen={isViewModalOpen}
          onClose={() => setIsViewModalOpen(false)}
          title={`Datesheet - ${viewingExamName} (${viewingClassName})`}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-4">
            {/* Top Print Action */}
            <div className="flex justify-end border-b border-gray-100 pb-3">
              <Button
                onClick={handlePrint}
                disabled={fetchingView || viewingSchedules.length === 0}
                style={{ backgroundColor: primaryColor }}
                className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
              >
                <Printer className="h-4 w-4" /> Print Datesheet
              </Button>
            </div>

            {fetchingView ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-red-700 mx-auto"></div>
                <p className="text-xs text-gray-600 mt-3">Loading datesheet details...</p>
              </div>
            ) : viewingSchedules.length === 0 ? (
              <div className="text-center py-10 text-gray-500 text-xs">
                No schedule entries found for this datesheet.
              </div>
            ) : (
              <div ref={printRef} className="print-container bg-white rounded-xl border border-gray-200 overflow-hidden">
                {/* Print Banner / Header */}
                <div className="print-only text-center border-b-2 bg-red-700 border-gray-300 pt-4 pb-4 px-6">
                  <div className="flex items-center flex-col md:flex-row justify-between">
                    <div>
                      <img
                        src={getImageUrl(viewingSchoolData?.schoolLogo, SCHOOL_PATH)}
                        alt="School Logo"
                        height={100}
                        width={100}
                        className="rounded-full border border-red-50 mx-auto"
                      />
                    </div>
                    <div className="flex flex-col justify-center items-end text-right mt-2 md:mt-0">
                      <p className="font-semibold text-2xl text-white">
                        {viewingSchoolData?.schoolName || "School Name"}
                      </p>
                      <p className="text-sm text-gray-200">
                        {viewingSchoolData?.schoolContact || ""}
                      </p>
                    </div>
                  </div>
                  <Separator className="mt-4 bg-red-600" />
                  <div className="flex items-center justify-between mt-3 text-white">
                    <h1 className="text-lg font-bold">
                      Examination Datesheet
                    </h1>
                    <div className="text-right">
                      <p className="text-xs font-semibold">{viewingExamName}</p>
                      <p className="text-xs text-gray-200">{viewingClassName}</p>
                    </div>
                  </div>
                </div>

                {/* Schedules Table */}
                <div className="overflow-x-auto p-4">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-bold text-xs text-gray-700 py-3">#</TableHead>
                        <TableHead className="font-bold text-xs text-gray-700 py-3">Date</TableHead>
                        <TableHead className="font-bold text-xs text-gray-700 py-3">Subject</TableHead>
                        <TableHead className="font-bold text-xs text-gray-700 py-3">Timing</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {viewingSchedules.map((entry, index) => (
                        <TableRow key={entry._id || index} className="border-b">
                          <TableCell className="font-semibold text-xs py-3 text-gray-400">
                            {index + 1}
                          </TableCell>
                          <TableCell className="font-medium text-xs py-3 text-gray-700">
                            {formatLongDate(entry.date)}
                          </TableCell>
                          <TableCell className="font-bold text-xs py-3 text-gray-900">
                            {typeof entry.subject === "object"
                              ? entry.subject.subjectName
                              : entry.subject}
                          </TableCell>
                          <TableCell className="text-xs py-3 text-gray-700 font-medium">
                            {formatTime(entry.startTime)} - {formatTime(entry.endTime)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </div>
        </Modal>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Class Datesheet?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the entire datesheet for this class and examination.
                This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Datesheet
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
