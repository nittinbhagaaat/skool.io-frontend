/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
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
  BookOpen,
  Calendar,
  CalendarCheck,
  Clock,
  Edit,
  LayoutGrid,
  List,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { getAllSubjects } from "@/services/subject.service";
import { getTeachersWithQuery } from "@/services/teacher.service";
import {
  deletePeriodById,
  getPeriodsByClass,
  updatePeriodById,
} from "@/services/period.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminViewPeriodsHeader from "@/components/admin/timetable/periods/AdminViewPeriodsHeader";
import { useQueryParam } from "@/hooks/useSearchQueryState";
import { formatClassLabel } from "@/utils/formatClassLabel";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function toInputDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().split("T")[0];
}

function formatDisplayDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function AdminViewPeriods() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [fetchingPeriods, setFetchingPeriods] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [periods, setPeriods] = useState([]);

  const [selectedClass, setSelectedClass] = useQueryParam("class", "");
  const [dayFilter, setDayFilter] = useQueryParam("day", "all");
  const [viewMode, setViewMode] = useQueryParam("view", "grid");

  // Edit modal state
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
        getTeachersWithQuery({}),
      ]);
      const safeClasses = classesData || [];
      setClasses(safeClasses);
      setSubjects(subjectsData || []);
      setTeachers(teachersData || []);
      if (!selectedClass && safeClasses.length > 0) {
        setSelectedClass(safeClasses[0]._id);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to fetch timetable data");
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
    } finally {
      setFetchingPeriods(false);
    }
  };

  const filteredPeriods = useMemo(() => {
    if (dayFilter === "all") return periods;
    return periods.filter((p) => p.day === dayFilter);
  }, [periods, dayFilter]);

  const periodsByDay = useMemo(() => {
    const map = {};
    DAYS.forEach((day) => {
      map[day] = [];
    });
    filteredPeriods.forEach((period) => {
      if (map[period.day]) {
        map[period.day].push(period);
      }
    });
    Object.values(map).forEach((dayList) =>
      dayList.sort((a, b) =>
        String(a.startTime || "").localeCompare(String(b.startTime || ""))
      )
    );
    return map;
  }, [filteredPeriods]);

  const selectedClassObj = useMemo(
    () => classes.find((c) => c._id === selectedClass) || null,
    [classes, selectedClass]
  );

  const handleEditClick = (period) => {
    setEditingPeriod(period);
    setEditForm({
      teacher: period.teacher?._id || period.teacher || "",
      subject: period.subject?._id || period.subject || "",
      day: period.day || "",
      startTime: period.startTime || "",
      endTime: period.endTime || "",
      validFrom: toInputDate(period.validFrom),
      validTill: toInputDate(period.validTill),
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

    if (editForm.endTime <= editForm.startTime) {
      toast.error("End time must be after start time");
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
        setIsEditOpen(false);
        setEditingPeriod(null);
        fetchPeriods();
      }
    } catch (error) {
      console.error("Error updating period:", error);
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
        setIsDeleteOpen(false);
        setDeletingPeriod(null);
        fetchPeriods();
      }
    } catch (error) {
      console.error("Error deleting period:", error);
    }
  };

  const getSubjectName = (subject) => {
    if (typeof subject === "object" && subject !== null) {
      return subject?.subjectName || "Unknown";
    }
    const subjectObj = subjects.find((s) => s._id === subject);
    return subjectObj?.subjectName || "Unknown";
  };

  const getTeacherName = (teacher) => {
    if (typeof teacher === "object" && teacher !== null) {
      return teacher?.name || "Unknown";
    }
    const teacherObj = teachers.find((t) => t._id === teacher);
    return teacherObj?.name || "Unknown";
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminViewPeriodsHeader
          elements={[
            <Button
              key="calendar"
              variant="outline"
              onClick={() => navigate("/school/timetable/calendar")}
              className="gap-2"
            >
              <Calendar className="h-4 w-4" />
              Calendar
            </Button>,
            <Button
              key="add"
              variant="primary"
              onClick={() => navigate("/school/timetable/periods")}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Periods
            </Button>,
          ]}
        />

        {/* Controls Bar */}
        <Card className="shadow-sm border border-[var(--color-border)] p-0">
          <CardContent className="p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-2 flex-1 max-w-md">
                <Label className="text-xs font-semibold uppercase tracking-wide text-gray-500 flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  Select Class
                </Label>
                <Select
                  value={selectedClass}
                  onValueChange={setSelectedClass}
                  disabled={fetchingPeriods}
                >
                  <SelectTrigger className="h-10 bg-white">
                    <SelectValue placeholder="Choose a class to view periods" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls._id} value={cls._id}>
                        {formatClassLabel(cls)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1">
                  <Button
                    type="button"
                    size="sm"
                    variant={viewMode === "grid" ? "primary" : "ghost"}
                    onClick={() => setViewMode("grid")}
                    className="h-8 gap-1.5 text-xs"
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Weekly Grid
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={viewMode === "table" ? "primary" : "ghost"}
                    onClick={() => setViewMode("table")}
                    className="h-8 gap-1.5 text-xs"
                  >
                    <List className="h-3.5 w-3.5" />
                    Table View
                  </Button>
                </div>
              </div>
            </div>

            {selectedClass && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant={dayFilter === "all" ? "primary" : "outline"}
                    onClick={() => setDayFilter("all")}
                    className="h-8 text-xs"
                  >
                    All Days ({periods.length})
                  </Button>
                  {DAYS.map((day) => {
                    const count = periods.filter((p) => p.day === day).length;
                    return (
                      <Button
                        key={day}
                        type="button"
                        size="sm"
                        variant={dayFilter === day ? "primary" : "outline"}
                        onClick={() => setDayFilter(day)}
                        className="h-8 text-xs"
                      >
                        {day.slice(0, 3)} ({count})
                      </Button>
                    );
                  })}
                </div>
                {selectedClassObj && (
                  <p className="text-xs text-gray-500">
                    Class:{" "}
                    <span className="font-semibold text-gray-900">
                      {formatClassLabel(selectedClassObj)}
                    </span>
                  </p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Weekly Grid View */}
        {selectedClass && viewMode === "grid" && (
          <>
            {fetchingPeriods ? (
              <LoadingComponent />
            ) : filteredPeriods.length === 0 ? (
              <Card className="shadow-sm border border-[var(--color-border)] p-0">
                <CardContent className="py-12 text-center">
                  <Clock className="h-10 w-10 mx-auto mb-3 text-gray-300" />
                  <p className="font-semibold text-gray-800">
                    No periods scheduled
                    {dayFilter !== "all" ? ` on ${dayFilter}` : ""}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 mb-4">
                    Add weekly periods for this class to populate the timetable.
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => navigate("/school/timetable/periods")}
                    className="gap-1.5"
                  >
                    <Plus className="h-4 w-4" />
                    Add Periods
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {DAYS.filter(
                  (day) => dayFilter === "all" || day === dayFilter
                ).map((day) => {
                  const dayList = periodsByDay[day] || [];
                  return (
                    <Card
                      key={day}
                      className="shadow-sm border border-[var(--color-border)] p-0 flex flex-col"
                    >
                      <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/70 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-[var(--color-primary)]" />
                          <h3 className="font-bold text-sm text-gray-900">
                            {day}
                          </h3>
                        </div>
                        <Badge variant="outline" className="text-xs bg-white">
                          {dayList.length}{" "}
                          {dayList.length === 1 ? "Period" : "Periods"}
                        </Badge>
                      </div>
                      <CardContent className="p-3 space-y-2.5 flex-1">
                        {dayList.length === 0 ? (
                          <p className="text-xs text-gray-400 text-center py-6">
                            No periods on {day}
                          </p>
                        ) : (
                          dayList.map((period) => (
                            <div
                              key={period._id}
                              className="p-3 rounded-xl border border-gray-200 bg-white hover:border-[var(--color-primary)]/40 transition-colors space-y-2"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="font-semibold text-sm text-gray-900 truncate flex items-center gap-1.5">
                                    <BookOpen className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
                                    {getSubjectName(period.subject)}
                                  </p>
                                  <p className="text-xs text-gray-600 mt-0.5 flex items-center gap-1.5">
                                    <Users className="h-3 w-3 text-gray-400 shrink-0" />
                                    {getTeacherName(period.teacher)}
                                  </p>
                                </div>
                                <Badge className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 text-xs shrink-0">
                                  {period.startTime} – {period.endTime}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                <span className="text-[11px] text-gray-500">
                                  {formatDisplayDate(period.validFrom)} –{" "}
                                  {formatDisplayDate(period.validTill)}
                                </span>
                                <div className="flex items-center gap-1">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleEditClick(period)}
                                    className="h-7 px-2 text-xs"
                                    aria-label={`Edit ${getSubjectName(period.subject)}`}
                                  >
                                    <Edit className="h-3.5 w-3.5" />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleDeleteClick(period)}
                                    className="h-7 px-2 text-xs text-red-600 hover:bg-red-50"
                                    aria-label={`Delete ${getSubjectName(period.subject)}`}
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Table View */}
        {selectedClass && viewMode === "table" && (
          <DataTable
            title="Class Periods"
            titleIcon={<Clock className="h-4 w-4 text-[var(--color-primary)]" />}
            headerBadge={`${filteredPeriods.length} Periods`}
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
                key: "subject",
                label: "Subject",
                render: (period) => (
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    <span className="font-bold text-sm text-gray-900">
                      {getSubjectName(period.subject)}
                    </span>
                  </div>
                ),
              },
              {
                key: "teacher",
                label: "Teacher",
                render: (period) => (
                  <div className="flex items-center gap-2 text-xs text-gray-700 font-medium">
                    <Users className="h-3.5 w-3.5 text-gray-400" />
                    {getTeacherName(period.teacher)}
                  </div>
                ),
              },
              {
                key: "day",
                label: "Day",
                render: (period) => (
                  <Badge variant="outline" className="text-xs bg-gray-50 text-gray-700 font-medium">
                    {period.day}
                  </Badge>
                ),
              },
              {
                key: "timing",
                label: "Time Slot",
                className: "text-xs text-gray-700 font-semibold",
                render: (period) => `${period.startTime} – ${period.endTime}`,
              },
              {
                key: "validity",
                label: "Validity",
                className: "text-xs text-gray-500",
                render: (period) =>
                  `${formatDisplayDate(period.validFrom)} – ${formatDisplayDate(period.validTill)}`,
              },
              {
                key: "actions",
                label: "Actions",
                headerClassName: "text-right",
                className: "text-right",
                render: (period) => (
                  <div className="flex justify-end gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditClick(period)}
                      className="h-8 text-xs"
                    >
                      <Edit className="h-3.5 w-3.5 mr-1" />
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteClick(period)}
                      className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5 mr-1" />
                      Delete
                    </Button>
                  </div>
                ),
              },
            ]}
            data={filteredPeriods}
            isLoading={fetchingPeriods}
            itemsPerPage={12}
            emptyMessage="No periods have been added for this class yet."
            emptyIcon={<Clock className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            cardWrapper={true}
          />
        )}

        {/* Unified Edit Modal */}
        <Modal
          isOpen={isEditOpen}
          onClose={() => !submitting && setIsEditOpen(false)}
          title="Edit Period"
          subtitle="Update teacher, subject, weekday, or timing slot"
          maxWidth="max-w-lg"
          footer={
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditOpen(false)}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={handleEditSubmit}
                disabled={submitting}
              >
                {submitting ? "Updating..." : "Update Period"}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[var(--color-primary)]" />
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

            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Users className="h-4 w-4 text-[var(--color-primary)]" />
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

            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[var(--color-primary)]" />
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[var(--color-primary)]" />
                  Start Time *
                </Label>
                <Input
                  type="time"
                  value={editForm.startTime}
                  onChange={(e) => handleEditChange("startTime", e.target.value)}
                  disabled={submitting}
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[var(--color-primary)]" />
                  End Time *
                </Label>
                <Input
                  type="time"
                  value={editForm.endTime}
                  onChange={(e) => handleEditChange("endTime", e.target.value)}
                  disabled={submitting}
                  className="h-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 text-[var(--color-primary)]" />
                  Valid From *
                </Label>
                <Input
                  type="date"
                  value={editForm.validFrom}
                  onChange={(e) => handleEditChange("validFrom", e.target.value)}
                  disabled={submitting}
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 text-[var(--color-primary)]" />
                  Valid Till *
                </Label>
                <Input
                  type="date"
                  value={editForm.validTill}
                  onChange={(e) => handleEditChange("validTill", e.target.value)}
                  disabled={submitting}
                  className="h-10"
                />
              </div>
            </div>
          </div>
        </Modal>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Period?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete this{" "}
                <span className="font-semibold text-gray-900">
                  {getSubjectName(deletingPeriod?.subject)}
                </span>{" "}
                period on {deletingPeriod?.day}? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
