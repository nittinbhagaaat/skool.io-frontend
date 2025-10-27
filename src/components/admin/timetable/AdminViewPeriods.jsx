/* eslint-disable react-hooks/exhaustive-deps */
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
  Clock,
  Users,
  Edit,
  Trash2,
  Calendar,
  BookOpen,
  Eye,
  CalendarCheck,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { getAllSubjects } from "@/services/subject.service";
import { getAllTeachers } from "@/services/teacher.service";
import {
  getPeriodsByClass,
  updatePeriodById,
  deletePeriodById,
} from "@/services/period.service";
import { useNavigate } from "react-router-dom";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function AdminViewPeriods() {
  const [loading, setLoading] = useState(true);
  const [fetchingPeriods, setFetchingPeriods] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [periods, setPeriods] = useState([]);
  const navigate = useNavigate();

  // Edit sheet state
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingPeriod, setEditingPeriod] = useState(null);
  const [editForm, setEditForm] = useState({
    teacher: "",
    subject: "",
    day: "",
    startTime: "",
    endTime: "",
    validFrom: "",
    validTill: "",
  });

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingPeriod, setDeletingPeriod] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchPeriods();
    } else {
      setPeriods([]);
    }
  }, [selectedClass]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [classesData, subjectsData, teachersData] = await Promise.all([
        getAllClasses(),
        getAllSubjects(),
        getAllTeachers(),
      ]);

      setClasses(classesData || []);
      setSubjects(subjectsData || []);
      setTeachers(teachersData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const fetchPeriods = async () => {
    if (!selectedClass) return;

    setFetchingPeriods(true);
    try {
      const periodsData = await getPeriodsByClass(selectedClass);
      setPeriods(periodsData || []);
    } catch (error) {
      console.error("Error fetching periods:", error);
      toast.error("Failed to load periods");
    } finally {
      setFetchingPeriods(false);
    }
  };

  const handleEditClick = (period) => {
    setEditingPeriod(period);
    setEditForm({
      teacher: period.teacher?._id || period.teacher || "",
      subject: period.subject?._id || period.subject || "",
      day: period.day || "",
      startTime: period.startTime || "",
      endTime: period.endTime || "",
      validFrom: period.validFrom
        ? new Date(period.validFrom).toISOString().split("T")[0]
        : "",
      validTill: period.validTill
        ? new Date(period.validTill).toISOString().split("T")[0]
        : "",
    });
    setIsEditOpen(true);
  };

  const handleEditChange = (field, value) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEditSubmit = async () => {
    if (
      !editForm.teacher ||
      !editForm.subject ||
      !editForm.day ||
      !editForm.startTime ||
      !editForm.endTime ||
      !editForm.validFrom ||
      !editForm.validTill
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (new Date(editForm.validFrom) > new Date(editForm.validTill)) {
      toast.error("Valid from date must be before valid till date");
      return;
    }

    setSubmitting(true);

    try {
      const updatedData = {
        teacher: editForm.teacher,
        class: selectedClass,
        subject: editForm.subject,
        day: editForm.day,
        startTime: editForm.startTime,
        endTime: editForm.endTime,
        validFrom: editForm.validFrom,
        validTill: editForm.validTill,
      };

      const result = await updatePeriodById(editingPeriod._id, updatedData);

      if (result) {
        toast.success("Period updated successfully!");
        setIsEditOpen(false);
        setEditingPeriod(null);
        fetchPeriods();
      } else {
        toast.error("Failed to update period");
      }
    } catch (error) {
      console.error("Error updating period:", error);
      toast.error("Failed to update period");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (period) => {
    setDeletingPeriod(period);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingPeriod) return;

    try {
      const result = await deletePeriodById(deletingPeriod._id);

      if (result) {
        toast.success("Period deleted successfully!");
        setIsDeleteOpen(false);
        setDeletingPeriod(null);
        fetchPeriods();
      } else {
        toast.error("Failed to delete period");
      }
    } catch (error) {
      console.error("Error deleting period:", error);
      toast.error("Failed to delete period");
    }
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

  const getSubjectName = (subject) => {
    if (typeof subject === "object") return subject?.subjectName || "Unknown";
    const subjectObj = subjects.find((s) => s._id === subject);
    return subjectObj?.subjectName || "Unknown";
  };

  const getTeacherName = (teacher) => {
    if (typeof teacher === "object") return teacher?.name || "Unknown";
    const teacherObj = teachers.find((t) => t._id === teacher);
    return teacherObj?.name || "Unknown";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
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
                  Manage Periods
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  View, edit, and delete class periods
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Class Selection */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="space-y-3">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-red-700" />
                Select Class
              </Label>
              <Select
                value={selectedClass}
                onValueChange={setSelectedClass}
                disabled={fetchingPeriods}
              >
                <SelectTrigger className="max-w-md h-11">
                  <SelectValue placeholder="Choose a class to view periods" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls._id} value={cls._id}>
                      {cls.className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedClass && (
                <p className="text-xs text-gray-600">
                  Showing periods for{" "}
                  <span className="font-semibold">
                    {classes.find((c) => c._id === selectedClass)?.className}
                  </span>
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Periods Table */}
        {selectedClass && (
          <Card className="shadow-sm p-0">
            <CardContent className="p-6">
              {fetchingPeriods ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-700 mx-auto"></div>
                  <p className="text-gray-600 mt-4">Loading periods...</p>
                </div>
              ) : periods.length === 0 ? (
                <div className="text-center py-12">
                  <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">No periods found</p>
                  <p className="text-sm text-gray-500 mt-1">
                    No periods have been added for this class yet.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="font-semibold">#</TableHead>
                        <TableHead className="font-semibold">Subject</TableHead>
                        <TableHead className="font-semibold">Teacher</TableHead>
                        <TableHead className="font-semibold">Day</TableHead>
                        <TableHead className="font-semibold">
                          Start Time
                        </TableHead>
                        <TableHead className="font-semibold">
                          End Time
                        </TableHead>
                        <TableHead className="font-semibold text-right">
                          Actions
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {periods.map((period, index) => (
                        <TableRow key={period._id}>
                          <TableCell className="font-medium">
                            {index + 1}
                          </TableCell>
                          <TableCell>
                            {getSubjectName(period.subject)}
                          </TableCell>
                          <TableCell>
                            {getTeacherName(period.teacher)}
                          </TableCell>
                          <TableCell>{period.day}</TableCell>
                          <TableCell>{period.startTime}</TableCell>
                          <TableCell>{period.endTime}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEditClick(period)}
                                className="border-blue-600 text-blue-600 hover:bg-blue-50"
                              >
                                <Edit className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteClick(period)}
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
        )}

        {/* Edit Sheet */}
        <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
          <SheetContent className="w-full sm:max-w-xl overflow-y-auto p-0">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200 px-6 py-5">
              <SheetHeader>
                <SheetTitle className="text-2xl font-bold text-gray-900">
                  Edit Period
                </SheetTitle>
                <SheetDescription className="text-gray-600 mt-1">
                  Update the period details
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="px-6 py-6 space-y-5">
              {/* Subject */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-700" />
                  Subject *
                </Label>
                <Select
                  value={editForm.subject}
                  onValueChange={(value) => handleEditChange("subject", value)}
                  disabled={submitting}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject._id} value={subject._id}>
                        {subject.subjectName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Teacher */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-blue-700" />
                  Teacher *
                </Label>
                <Select
                  value={editForm.teacher}
                  onValueChange={(value) => handleEditChange("teacher", value)}
                  disabled={submitting}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Select teacher" />
                  </SelectTrigger>
                  <SelectContent>
                    {teachers.map((teacher) => (
                      <SelectItem key={teacher._id} value={teacher._id}>
                        {teacher.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Day */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-700" />
                  Day *
                </Label>
                <Select
                  value={editForm.day}
                  onValueChange={(value) => handleEditChange("day", value)}
                  disabled={submitting}
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Select day" />
                  </SelectTrigger>
                  <SelectContent>
                    {DAYS.map((day) => (
                      <SelectItem key={day} value={day}>
                        {day}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Validity Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-blue-700" />
                    Valid From *
                  </Label>
                  <Input
                    type="date"
                    value={editForm.validFrom}
                    onChange={(e) =>
                      handleEditChange("validFrom", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-blue-700" />
                    Valid Till *
                  </Label>
                  <Input
                    type="date"
                    value={editForm.validTill}
                    onChange={(e) =>
                      handleEditChange("validTill", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
              </div>

              {/* Time Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-700" />
                    Start Time *
                  </Label>
                  <Input
                    type="time"
                    value={editForm.startTime}
                    onChange={(e) =>
                      handleEditChange("startTime", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-700" />
                    End Time *
                  </Label>
                  <Input
                    type="time"
                    value={editForm.endTime}
                    onChange={(e) =>
                      handleEditChange("endTime", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t">
                <Button
                  onClick={handleEditSubmit}
                  disabled={submitting}
                  className="flex-1 bg-blue-700 hover:bg-blue-800 h-11"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Updating...
                    </>
                  ) : (
                    "Update Period"
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditOpen(false)}
                  disabled={submitting}
                  className="h-11 px-6"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the period for{" "}
                <span className="font-semibold">
                  {deletingPeriod && getSubjectName(deletingPeriod.subject)}
                </span>{" "}
                on {deletingPeriod?.day}. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Period
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
