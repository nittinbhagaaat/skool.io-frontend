import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
  Calendar,
  Plus,
  Edit,
  Trash2,
  FileText,
  BookOpen,
  Clock,
  Users,
  Eye,
  ArrowLeft,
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
} from "@/services/datesheet.service";
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";

const initialFormState = {
  examination: "",
  class: "",
  subject: "",
  date: "",
  startTime: "",
  endTime: "",
};

export default function AdminCreateDatesheet() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Data lists
  const [examinations, setExaminations] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [datesheets, setDatesheets] = useState([]);

  // Form state
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingEntry, setDeletingEntry] = useState(null);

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
      console.log(examsData, classesData, subjectsData, datesheetsData);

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

  const handleFormChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.examination ||
      !form.class ||
      !form.subject ||
      !form.date ||
      !form.startTime ||
      !form.endTime
    ) {
      toast.error("Please fill all required fields");
      return;
    }
    console.log(form);

    setSubmitting(true);

    try {
      if (isEditing) {
        const result = await updateDatesheetById(editingId, form);
        if (result) {
          toast.success("Datesheet entry updated successfully!");
          handleReset();
          fetchAllData();
        }
      } else {
        const result = await createDatesheet(form);
        if (result) {
          toast.success("Datesheet entry created successfully!");
          handleReset();
          fetchAllData();
        }
      }
    } catch (error) {
      console.error("Error saving datesheet entry:", error);
      toast.error("Failed to save datesheet entry");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (entry) => {
    setForm({
      examination: entry.examination._id || entry.examination,
      class: entry.class._id || entry.class,
      subject: entry.subject._id || entry.subject,
      date: entry.date ? new Date(entry.date).toISOString().split("T")[0] : "",
      startTime: entry.startTime || "",
      endTime: entry.endTime || "",
    });
    setIsEditing(true);
    setEditingId(entry._id);
  };

  const handleDeleteClick = (entry) => {
    setDeletingEntry(entry);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEntry) return;

    try {
      const result = await deleteDatesheetById(deletingEntry._id);
      if (result) {
        toast.success("Datesheet entry deleted successfully!");
        setIsDeleteOpen(false);
        setDeletingEntry(null);
        fetchAllData();
      }
    } catch (error) {
      console.error("Error deleting datesheet entry:", error);
      toast.error("Failed to delete datesheet entry");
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

  const formatTime = (time) => {
    if (!time) return "";
    return new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getExaminationName = (examId) => {
    const exam = examinations.find((e) => e._id === examId);
    return exam?.name || "Unknown";
  };

  const getClassName = (classId) => {
    const cls = classes.find((c) => c._id === classId);
    return cls?.className || "Unknown";
  };

  const getSubjectName = (subjectId) => {
    const subject = subjects.find((s) => s._id === subjectId);
    return subject?.subjectName || "Unknown";
  };

  const navigate = useNavigate();

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex items-center flex-col sm:flex-row justify-between gap-4">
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
                    Create Datesheet
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Add and manage examination datesheet entries
                  </p>
                </div>
              </div>
              <Button
                className="bg-red-700 hover:bg-red-800 text-white max-sm:flex-1"
                onClick={() => navigate("/school/examinations/view-datesheet")}
              >
                <Eye className="w-4 h-4" />
                View Datesheet
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Form Card */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5 text-red-700" />
              {isEditing ? "Edit Entry" : "Add New Entry"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Examination */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <FileText className="h-4 w-4 text-red-700" />
                    Examination *
                  </Label>
                  <Select
                    value={form.examination}
                    onValueChange={(value) =>
                      handleFormChange("examination", value)
                    }
                    disabled={submitting}
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select examination" />
                    </SelectTrigger>
                    <SelectContent>
                      {examinations.length > 0 ? (
                        examinations.map((exam) => (
                          <SelectItem key={exam._id} value={exam._id}>
                            {exam.name}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No examinations available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Class */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Users className="h-4 w-4 text-red-700" />
                    Class *
                  </Label>
                  <Select
                    value={form.class}
                    onValueChange={(value) => handleFormChange("class", value)}
                    disabled={submitting}
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.length > 0 ?classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      )) : (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No classes available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-red-700" />
                    Subject *
                  </Label>
                  <Select
                    value={form.subject}
                    onValueChange={(value) =>
                      handleFormChange("subject", value)
                    }
                    disabled={submitting}
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.length > 0 ?subjects.map((subject) => (
                        <SelectItem key={subject._id} value={subject._id}>
                          {subject.subjectName}
                        </SelectItem>
                      )) : (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No subjects available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-red-700" />
                    Exam Date *
                  </Label>
                  <Input
                    type="date"
                    value={form.date}
                    onChange={(e) => handleFormChange("date", e.target.value)}
                    disabled={submitting}
                    className="h-10"
                  />
                </div>

                {/* Start Time */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-red-700" />
                    Start Time *
                  </Label>
                  <Input
                    type="time"
                    value={form.startTime}
                    onChange={(e) =>
                      handleFormChange("startTime", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>

                {/* End Time */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-red-700" />
                    End Time *
                  </Label>
                  <Input
                    type="time"
                    value={form.endTime}
                    onChange={(e) =>
                      handleFormChange("endTime", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-red-700 hover:bg-red-800 h-11"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      {isEditing ? "Updating..." : "Adding..."}
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      {isEditing ? "Update Entry" : "Add Entry"}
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

        {/* Table Card */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Datesheet Entries
            </h2>

            {datesheets.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">
                  No datesheet entries available
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Add an entry using the form above
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">#</TableHead>
                      <TableHead className="font-semibold">
                        Examination
                      </TableHead>
                      <TableHead className="font-semibold">Class</TableHead>
                      <TableHead className="font-semibold">Subject</TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold">Time</TableHead>
                      <TableHead className="font-semibold text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {datesheets.map((entry, index) => (
                      <TableRow key={entry._id}>
                        <TableCell className="font-medium">
                          {index + 1}
                        </TableCell>
                        <TableCell className="font-medium">
                          {typeof entry.examination === "object"
                            ? entry.examination.name
                            : getExaminationName(entry.examination)}
                        </TableCell>
                        <TableCell>
                          {typeof entry.class === "object"
                            ? entry.class.className
                            : getClassName(entry.class)}
                        </TableCell>
                        <TableCell>
                          {typeof entry.subject === "object"
                            ? entry.subject.subjectName
                            : getSubjectName(entry.subject)}
                        </TableCell>
                        <TableCell>{formatDate(entry.date)}</TableCell>
                        <TableCell>
                          {formatTime(entry.startTime)} -{" "}
                          {formatTime(entry.endTime)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(entry)}
                              className="border-blue-600 text-blue-600 hover:bg-blue-50"
                            >
                              <Edit className="h-4 w-4 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteClick(entry)}
                              className="border-red-600 text-red-600 hover:bg-red-50"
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

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete this datesheet entry. This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Entry
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
