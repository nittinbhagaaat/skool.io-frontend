import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import moment from "moment";
import { toast } from "sonner";
import {
  Calendar,
  CheckCheck,
  CheckCircle,
  Clock,
  Info,
  RotateCcw,
  Save,
  Search,
  Users,
  XCircle,
} from "lucide-react";

import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateUrlSearchParams } from "@/hooks/useSearchQueryState";
import {
  bulkMarkAttendance,
  getAttendanceByClassAndDate,
} from "@/services/attendance.service";
import { getAttendeeClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import { formatClassLabel } from "@/utils/formatClassLabel";

const STATUS_OPTIONS = [
  {
    value: "present",
    label: "Present",
    activeClass: "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-emerald-50 hover:text-emerald-700",
  },
  {
    value: "half_day",
    label: "Half Day",
    activeClass: "bg-amber-600 text-white border-amber-600 hover:bg-amber-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-amber-50 hover:text-amber-700",
  },
  {
    value: "leave",
    label: "Leave",
    activeClass: "bg-blue-600 text-white border-blue-600 hover:bg-blue-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-blue-50 hover:text-blue-700",
  },
  {
    value: "absent",
    label: "Absent",
    activeClass: "bg-red-600 text-white border-red-600 hover:bg-red-700",
    idleClass: "bg-white text-gray-700 border-gray-200 hover:bg-red-50 hover:text-red-700",
  },
];

function findStudentLeave(studentId, leaveList) {
  if (!studentId || !Array.isArray(leaveList) || leaveList.length === 0) return null;
  const targetId = String(studentId._id || studentId);
  return (
    leaveList.find((leave) => {
      if (!leave.applicantStudent) return false;
      const applicantId = String(leave.applicantStudent._id || leave.applicantStudent);
      return applicantId === targetId;
    }) || null
  );
}

export default function TeacherMarkAttendance() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const todayStr = moment().format("YYYY-MM-DD");
  const initialClass = searchParams.get("class") || "";
  const initialDate = searchParams.get("date") || todayStr;
  const initialSearched = searchParams.get("searched") === "1";

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(initialClass);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [hasSearched, setHasSearched] = useState(initialSearched && !!initialClass);
  const [searchTerm, setSearchTerm] = useState("");
  const [students, setStudents] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({});
  const [originalMap, setOriginalMap] = useState({});
  const [alreadyMarkedCount, setAlreadyMarkedCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const loadClasses = async () => {
    try {
      setLoading(true);
      const data = await getAttendeeClasses();
      const classList = data || [];
      setClasses(classList);
      if (!selectedClass && classList.length === 1) {
        setSelectedClass(classList[0]._id);
      }
    } catch (error) {
      console.error("Error fetching attendee classes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClasses();
    if (initialSearched && initialClass) {
      loadRosterAndExisting(initialClass, initialDate);
    }
  }, []);

  const loadRosterAndExisting = async (classId, dateStr) => {
    if (!classId || !dateStr) return;
    setLoading(true);
    try {
      const [fetchedStudents, attendanceRes] = await Promise.all([
        getStudentsByClass(classId),
        getAttendanceByClassAndDate(classId, dateStr).catch(() => ({
          data: [],
          approvedLeaves: [],
        })),
      ]);

      const studentList = fetchedStudents || [];
      const existingRecords = attendanceRes?.data || [];
      const leaveList = attendanceRes?.approvedLeaves || [];

      setStudents(studentList);
      setApprovedLeaves(leaveList);
      setAlreadyMarkedCount(existingRecords.length);

      const nextMap = {};
      studentList.forEach((student) => {
        const sId = String(student._id);
        const existing = existingRecords.find(
          (rec) => String(rec.student?._id || rec.student) === sId
        );
        const leave = findStudentLeave(sId, leaveList);
        if (existing) {
          nextMap[sId] = existing.status;
        } else if (leave) {
          nextMap[sId] = leave.leaveCategory === "half_day" ? "half_day" : "leave";
        } else {
          nextMap[sId] = "present";
        }
      });

      setAttendanceMap(nextMap);
      setOriginalMap(existingRecords.length > 0 ? { ...nextMap } : {});
      setHasSearched(true);
    } catch (error) {
      console.error("Error loading class attendance sheet:", error);
      toast.error("Failed to load students for this class");
    } finally {
      setLoading(false);
    }
  };

  const handleClassChange = (value) => {
    setSelectedClass(value);
    setHasSearched(false);
    setStudents([]);
    setApprovedLeaves([]);
    setAttendanceMap({});
    setOriginalMap({});
    setAlreadyMarkedCount(0);
    updateUrlSearchParams(setSearchParams, {
      class: value,
      date: selectedDate,
      searched: "",
    });
  };

  const handleDateChange = (value) => {
    const nextDate = value || todayStr;
    setSelectedDate(nextDate);
    setHasSearched(false);
    setStudents([]);
    setApprovedLeaves([]);
    setAttendanceMap({});
    setOriginalMap({});
    setAlreadyMarkedCount(0);
    updateUrlSearchParams(setSearchParams, {
      class: selectedClass,
      date: nextDate,
      searched: "",
    });
  };

  const handleSearch = () => {
    if (!selectedClass) {
      toast.error("Please select a class first");
      return;
    }
    updateUrlSearchParams(setSearchParams, {
      class: selectedClass,
      date: selectedDate,
      searched: "1",
    });
    loadRosterAndExisting(selectedClass, selectedDate);
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: status }));
  };

  const applyBulkStatus = (status) => {
    if (students.length === 0) return;
    setAttendanceMap((prev) => {
      const next = { ...prev };
      students.forEach((student) => {
        next[String(student._id)] = status;
      });
      return next;
    });
    toast.info(`All students set to ${status.replace("_", " ")}`);
  };

  const applyApprovedDefaults = () => {
    if (students.length === 0) return;
    setAttendanceMap((prev) => {
      const next = { ...prev };
      students.forEach((student) => {
        const sId = String(student._id);
        const leave = findStudentLeave(sId, approvedLeaves);
        next[sId] = leave
          ? leave.leaveCategory === "half_day"
            ? "half_day"
            : "leave"
          : "present";
      });
      return next;
    });
    toast.info("Applied Present + Approved Leave defaults");
  };

  const handleSubmit = async () => {
    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }
    if (students.length === 0) {
      toast.error("No students found in the selected class");
      return;
    }

    setSubmitting(true);
    try {
      const records = students.map((student) => ({
        student: student._id,
        status: attendanceMap[String(student._id)] || "present",
      }));

      await bulkMarkAttendance({
        classId: selectedClass,
        date: selectedDate,
        records,
      });

      toast.success(
        alreadyMarkedCount > 0
          ? `Updated attendance for ${records.length} student(s)`
          : `Saved attendance for ${records.length} student(s)`
      );
      await loadRosterAndExisting(selectedClass, selectedDate);
    } catch (error) {
      console.error("Error submitting attendance:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredStudents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) =>
      [s.name, s.username, s.admissionNumber, s.rollNumber]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [students, searchTerm]);

  const summary = useMemo(() => {
    const counts = {
      total: students.length,
      present: 0,
      absent: 0,
      leave: 0,
      half_day: 0,
    };
    students.forEach((student) => {
      const st = attendanceMap[String(student._id)] || "present";
      if (counts[st] !== undefined) counts[st] += 1;
    });
    return counts;
  }, [students, attendanceMap]);

  const modifiedCount = useMemo(() => {
    if (alreadyMarkedCount === 0) return 0;
    return students.filter(
      (s) =>
        originalMap[String(s._id)] &&
        attendanceMap[String(s._id)] !== originalMap[String(s._id)]
    ).length;
  }, [alreadyMarkedCount, students, originalMap, attendanceMap]);

  const handleDiscardChanges = () => {
    if (alreadyMarkedCount === 0) return;
    setAttendanceMap({ ...originalMap });
    toast.info("Changes discarded");
  };

  const selectedClassObj = classes.find((c) => c._id === selectedClass);

  const columns = [
    {
      key: "index",
      label: "#",
      render: (_row, index) => (
        <span className="text-xs font-medium text-gray-500">{index + 1}</span>
      ),
    },
    {
      key: "student",
      label: "Student",
      render: (row) => {
        const leave = findStudentLeave(row._id, approvedLeaves);
        const isModified =
          alreadyMarkedCount > 0 &&
          originalMap[String(row._id)] &&
          attendanceMap[String(row._id)] !== originalMap[String(row._id)];
        return (
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-gray-900 text-sm">
                {row.name}
              </span>
              {isModified && (
                <Badge
                  variant="outline"
                  className="bg-yellow-50 text-yellow-800 border-yellow-300 text-[11px]"
                >
                  Modified
                </Badge>
              )}
              {leave && (
                <Badge
                  variant="outline"
                  className={
                    leave.leaveCategory === "half_day"
                      ? "bg-amber-50 text-amber-800 border-amber-200 text-[11px]"
                      : "bg-blue-50 text-blue-800 border-blue-200 text-[11px]"
                  }
                >
                  <Clock className="h-3 w-3 mr-1" />
                  Approved {leave.leaveCategory === "half_day" ? "Half Day" : "Leave"}
                </Badge>
              )}
            </div>
            <p className="text-xs text-gray-500">
              {row.username || row.admissionNumber || "No username"}
            </p>
            {leave?.reason && (
              <p className="text-[11px] text-gray-500 italic line-clamp-1">
                Reason: {leave.reason}
              </p>
            )}
          </div>
        );
      },
    },
    {
      key: "status",
      label: "Status",
      render: (row) => {
        const currentStatus = attendanceMap[String(row._id)] || "present";
        return (
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="radiogroup"
            aria-label={`Attendance status for ${row.name}`}
          >
            {STATUS_OPTIONS.map((opt) => {
              const isActive = currentStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => handleStatusChange(String(row._id), opt.value)}
                  className={`px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    isActive ? opt.activeClass : opt.idleClass
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        );
      },
    },
  ];

  const headerElements = [
    selectedClass && students.length > 0 ? (
      <Button
        key="save-attendance-header"
        variant="primary"
        onClick={handleSubmit}
        disabled={submitting || loading}
        size="sm"
      >
        <Save className="h-4 w-4" />
        {submitting
          ? "Saving..."
          : alreadyMarkedCount > 0
          ? "Update Attendance"
          : "Save Attendance"}
      </Button>
    ) : null,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <CommonHeader
          title="Mark & Edit Attendance"
          description="Select an assigned class and date, click Search, and mark new or update existing attendance."
          elements={headerElements}
        />

        {!loading && classes.length === 0 ? (
          <Card className="border-red-200 bg-red-50/70">
            <CardContent className="py-5 flex items-center gap-3 text-sm text-red-800">
              <XCircle className="h-5 w-5 text-red-700 shrink-0" />
              <span>
                You are not assigned as the class teacher (attendee) of any class yet.
              </span>
            </CardContent>
          </Card>
        ) : (
          <>
            <Card className="shadow-xs border border-gray-200 bg-white rounded-xl">
              <CardContent className="pt-5 pb-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                  <div className="md:col-span-4">
                    <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Assigned Class <span className="text-[var(--color-primary)]">*</span>
                    </Label>
                    <Select value={selectedClass} onValueChange={handleClassChange}>
                      <SelectTrigger className="w-full border-gray-300">
                        <SelectValue placeholder="Choose a class" />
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

                  <div className="md:col-span-3">
                    <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Attendance Date
                    </Label>
                    <Input
                      type="date"
                      value={selectedDate}
                      max={todayStr}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className="border-gray-300"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                      Filter Student
                    </Label>
                    <div className="relative">
                      <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <Input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Filter by name or username..."
                        className="pl-9 border-gray-300"
                        disabled={!hasSearched}
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={handleSearch}
                      disabled={!selectedClass || loading}
                      className="w-full"
                    >
                      <Search className="h-4 w-4" />
                      {loading ? "Loading..." : "Search"}
                    </Button>
                  </div>
                </div>

                {hasSearched && students.length > 0 && (
                  <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                        Total: {summary.total}
                      </Badge>
                      <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                        Present: {summary.present}
                      </Badge>
                      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                        Half Day: {summary.half_day}
                      </Badge>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Leave: {summary.leave}
                      </Badge>
                      <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                        Absent: {summary.absent}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => applyBulkStatus("present")}
                      >
                        <CheckCheck className="h-3.5 w-3.5 text-emerald-600" />
                        Mark All Present
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => applyBulkStatus("absent")}
                      >
                        <XCircle className="h-3.5 w-3.5 text-red-600" />
                        Mark All Absent
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={applyApprovedDefaults}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Apply Leave Defaults
                      </Button>
                      {modifiedCount > 0 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={handleDiscardChanges}
                        >
                          <RotateCcw className="h-3.5 w-3.5 text-amber-600" />
                          Discard Changes ({modifiedCount})
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {hasSearched && alreadyMarkedCount > 0 && (
              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-lg flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-blue-900 text-sm font-medium">
                  <Info className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>
                    Attendance already exists for{" "}
                    <strong>{formatClassLabel(selectedClassObj)}</strong> on{" "}
                    <strong>{moment(selectedDate).format("DD MMM YYYY")}</strong>.
                    Editing below updates records in place.
                  </span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    navigate(
                      `/teacher/attendance/see-attendance?class=${selectedClass}&date=${selectedDate}&searched=1`
                    )
                  }
                >
                  <Calendar className="h-3.5 w-3.5" />
                  View Report
                </Button>
              </div>
            )}

            {hasSearched ? (
              <DataTable
                title={`Class Roster${selectedClassObj ? ` — ${formatClassLabel(selectedClassObj)}` : ""}`}
                titleIcon={<Users className="h-4 w-4 text-[var(--color-primary)]" />}
                headerBadge={`${filteredStudents.length} Students`}
                columns={columns}
                data={filteredStudents}
                isLoading={loading}
                emptyMessage="No matching students found in this class"
              />
            ) : (
              <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
                <CardContent className="py-10 text-center space-y-2">
                  <Users className="h-10 w-10 text-gray-300 mx-auto" />
                  <h3 className="text-base font-semibold text-gray-900">
                    Ready to Load Class Roster
                  </h3>
                  <p className="text-sm text-gray-500 max-w-md mx-auto">
                    Select an assigned class and attendance date above, then click{" "}
                    <strong>Search</strong> to load students.
                  </p>
                </CardContent>
              </Card>
            )}

            {hasSearched && students.length > 0 && (
              <div className="flex justify-end pt-1">
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  disabled={submitting || loading}
                >
                  <CheckCircle className="h-4 w-4" />
                  {submitting
                    ? "Saving Attendance..."
                    : alreadyMarkedCount > 0
                    ? `Update Attendance (${summary.total})`
                    : `Submit Attendance (${summary.total})`}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
