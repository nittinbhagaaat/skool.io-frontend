import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import {
  BookOpen,
  CalendarDays,
  Download,
  Filter,
  Loader2,
  RotateCcw,
  Search,
  TrendingUp,
  UserCheck,
  Users,
  UserX,
} from "lucide-react";

import AttendanceStudentsCard from "@/components/admin/attendance/AttendanceStudentsCard";
import StudentAttendanceHeader from "@/components/admin/attendance/student/StudentAttendanceHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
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
import { updateUrlSearchParams, useQueryParam } from "@/hooks/useSearchQueryState";
import { getAllClasses } from "@/services/class.service";
import { getStudentsWithQuery } from "@/services/student.service";
import { API_URL } from "@/utils/constants";
import { formatClassLabel } from "@/utils/formatClassLabel";

const INITIAL_STUDENT_STATS = {
  percentage: 0,
  totalDays: 0,
  presentDays: 0,
  halfDayDays: 0,
  leaveDays: 0,
  absentDays: 0,
};

export default function AdminStudentAttendance() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialClass = searchParams.get("class") || "";
  const initialSearch = searchParams.get("search") || "";
  const initialSearched = searchParams.get("searched") === "1";

  const [tierFilter, setTierFilter] = useQueryParam("tier", "all");
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [state, setState] = useState({
    isLoading: false,
    attendanceLoading: false,
    selectedClass: initialClass,
    searchQuery: initialSearch,
    hasSearched: initialSearched && !!initialClass,
  });

  useEffect(() => {
    async function fetchClasses() {
      try {
        setState((prev) => ({ ...prev, isLoading: true }));
        const data = await getAllClasses();
        if (data) {
          setClasses(data);
        }
      } catch (err) {
        console.error("Failed to fetch classes:", err);
      } finally {
        setState((prev) => ({ ...prev, isLoading: false }));
      }
    }
    fetchClasses();
  }, []);

  const fetchStudentAttendance = useCallback(async (studentId) => {
    try {
      const response = await axios.get(`${API_URL}/attendance/${studentId}`);
      if (!response.data?.success) {
        return { studentId, ...INITIAL_STUDENT_STATS };
      }

      const records = Array.isArray(response.data.data) ? response.data.data : [];
      const totalDays = records.length;
      const presentDays = records.filter((r) => r.status === "present").length;
      const halfDayDays = records.filter((r) => r.status === "half_day").length;
      const leaveDays = records.filter((r) => r.status === "leave").length;
      const absentDays = records.filter((r) => r.status === "absent").length;
      const percentage =
        totalDays > 0
          ? ((presentDays + halfDayDays * 0.5) / totalDays) * 100
          : 0;

      return {
        studentId,
        percentage,
        totalDays,
        presentDays,
        halfDayDays,
        leaveDays,
        absentDays,
      };
    } catch (error) {
      console.error(`Error fetching attendance for student ${studentId}:`, error);
      return { studentId, ...INITIAL_STUDENT_STATS };
    }
  }, []);

  const fetchAttendanceForStudents = useCallback(
    async (studentList) => {
      if (!studentList || studentList.length === 0) return {};

      setState((prev) => ({ ...prev, attendanceLoading: true }));
      try {
        const results = await Promise.all(
          studentList.map((student) => fetchStudentAttendance(student._id))
        );

        const nextData = {};
        results.forEach(({ studentId, ...metrics }) => {
          nextData[studentId] = metrics;
        });

        setAttendanceData(nextData);
        return nextData;
      } catch (error) {
        console.error("Error fetching attendances:", error);
        toast.error("Error loading student attendance summaries.");
        throw error;
      } finally {
        setState((prev) => ({ ...prev, attendanceLoading: false }));
      }
    },
    [fetchStudentAttendance]
  );

  const runClassAttendanceFetch = useCallback(
    async (classIdToFetch) => {
      if (!classIdToFetch) return;
      setState((prev) => ({ ...prev, attendanceLoading: true }));
      try {
        const query = classIdToFetch !== "all" ? { classId: classIdToFetch } : {};
        const fetchedStudents = await getStudentsWithQuery(query);
        if (fetchedStudents && fetchedStudents.length > 0) {
          setStudents(fetchedStudents);
          await fetchAttendanceForStudents(fetchedStudents);
        } else {
          setStudents([]);
          setAttendanceData({});
          toast.info("No students found in the selected class.");
        }
        setState((prev) => ({ ...prev, hasSearched: true }));
      } catch (error) {
        console.error("Error fetching class students and attendance:", error);
      } finally {
        setState((prev) => ({ ...prev, attendanceLoading: false }));
      }
    },
    [fetchAttendanceForStudents]
  );

  useEffect(() => {
    if (initialSearched && initialClass) {
      runClassAttendanceFetch(initialClass);
    }
  }, []);

  const handleSearchSubmit = async () => {
    if (!state.selectedClass) {
      toast.error("Please select a class first.");
      return;
    }

    updateUrlSearchParams(setSearchParams, {
      class: state.selectedClass,
      search: state.searchQuery,
      searched: "1",
    });

    await runClassAttendanceFetch(state.selectedClass);
  };

  const CLASSES_LIST = useMemo(
    () => [{ _id: "all", className: "All Classes" }, ...classes],
    [classes]
  );

  const filteredStudents = useMemo(() => {
    let list = students;

    if (state.selectedClass && state.selectedClass !== "all") {
      list = list.filter(
        (student) =>
          student.studentClass &&
          (student.studentClass._id === state.selectedClass ||
            student.studentClass === state.selectedClass)
      );
    }

    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase().trim();
      list = list.filter(
        (student) =>
          student.name?.toLowerCase().includes(q) ||
          student.username?.toLowerCase().includes(q) ||
          student.admissionNumber?.toLowerCase().includes(q)
      );
    }

    if (tierFilter !== "all" && !state.attendanceLoading) {
      list = list.filter((student) => {
        const pct = attendanceData[student._id]?.percentage ?? 0;
        if (tierFilter === "excellent") return pct >= 90;
        if (tierFilter === "good") return pct >= 75 && pct < 90;
        if (tierFilter === "attention") return pct < 75;
        return true;
      });
    }

    return list;
  }, [students, state.selectedClass, state.searchQuery, tierFilter, attendanceData, state.attendanceLoading]);

  const statistics = useMemo(() => {
    const totalStudents = filteredStudents.length;
    const withData = filteredStudents.filter((s) => attendanceData[s._id]);

    const excellentAttendance = withData.filter(
      (s) => (attendanceData[s._id]?.percentage || 0) >= 90
    ).length;
    const goodAttendance = withData.filter((s) => {
      const pct = attendanceData[s._id]?.percentage || 0;
      return pct >= 75 && pct < 90;
    }).length;
    const poorAttendance = withData.filter(
      (s) => (attendanceData[s._id]?.percentage || 0) < 75
    ).length;

    const averageAttendance =
      withData.length > 0
        ? withData.reduce(
            (sum, s) => sum + (attendanceData[s._id]?.percentage || 0),
            0
          ) / withData.length
        : 0;

    return {
      totalStudents,
      excellentAttendance,
      goodAttendance,
      poorAttendance,
      averageAttendance: Math.round(averageAttendance * 10) / 10,
    };
  }, [filteredStudents, attendanceData]);

  const updateState = useCallback((updates) => {
    setState((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleClassChange = useCallback(
    (value) => {
      updateState({ selectedClass: value, hasSearched: false });
      updateUrlSearchParams(setSearchParams, {
        class: value,
        searched: "",
      });
      setStudents([]);
      setAttendanceData({});
    },
    [updateState, setSearchParams]
  );

  const handleSearchChange = useCallback(
    (e) => {
      const nextVal = e.target.value;
      updateState({ searchQuery: nextVal });
      updateUrlSearchParams(setSearchParams, { search: nextVal });
    },
    [updateState, setSearchParams]
  );

  const handleSearchClear = useCallback(() => {
    updateState({ searchQuery: "" });
    updateUrlSearchParams(setSearchParams, { search: "", tier: "" });
  }, [updateState, setSearchParams]);

  const getClassName = useCallback(
    (classId) => {
      const cls = CLASSES_LIST.find((c) => c._id === classId);
      if (!cls) return "Unknown Class";
      return cls._id === "all" ? cls.className : formatClassLabel(cls);
    },
    [CLASSES_LIST]
  );

  const handleExportSummary = () => {
    if (filteredStudents.length === 0) {
      toast.info("No student attendance records to export");
      return;
    }

    const headers = [
      "Name",
      "Username",
      "Class",
      "Present",
      "Half Day",
      "Leave",
      "Absent",
      "Total Days",
      "Attendance %",
    ];
    const rows = filteredStudents.map((student) => {
      const stats = attendanceData[student._id] || INITIAL_STUDENT_STATS;
      const clsName =
        typeof student.studentClass === "object"
          ? formatClassLabel(student.studentClass)
          : getClassName(student.studentClass);
      return [
        `"${student.name || ""}"`,
        `"${student.username || ""}"`,
        `"${clsName || ""}"`,
        stats.presentDays,
        stats.halfDayDays,
        stats.leaveDays,
        stats.absentDays,
        stats.totalDays,
        `${Math.round(stats.percentage)}%`,
      ];
    });

    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `student_attendance_summary_${state.selectedClass || "all"}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Student attendance summary exported");
  };

  const kpiCards = [
    {
      title: "Total Students",
      value: statistics.totalStudents,
      icon: Users,
      iconWrap: "bg-[var(--color-primary-light)] text-[var(--color-primary)]",
    },
    {
      title: "Excellent (≥90%)",
      value: statistics.excellentAttendance,
      icon: TrendingUp,
      iconWrap: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Good (75–89%)",
      value: statistics.goodAttendance,
      icon: UserCheck,
      iconWrap: "bg-blue-50 text-blue-700",
    },
    {
      title: "Needs Attention (<75%)",
      value: statistics.poorAttendance,
      icon: UserX,
      iconWrap: "bg-amber-50 text-amber-700",
    },
    {
      title: "Class Average",
      value: `${statistics.averageAttendance}%`,
      icon: CalendarDays,
      iconWrap: "bg-[var(--color-primary-light)] text-[var(--color-primary)]",
    },
  ];

  if (state.isLoading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <StudentAttendanceHeader
          state={state}
          getClassName={getClassName}
          elements={[
            state.hasSearched && filteredStudents.length > 0 ? (
              <Button
                key="export-summary"
                variant="outline"
                size="sm"
                onClick={handleExportSummary}
              >
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
            ) : null,
            <Button
              key="teacher-attendance-nav"
              variant="primary"
              size="sm"
              onClick={() => navigate("/school/attendance/teacher")}
            >
              <UserCheck className="h-4 w-4" />
              Teacher Attendance
            </Button>,
          ].filter(Boolean)}
        />

        {/* Filters */}
        <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                <Filter className="h-4 w-4 text-[var(--color-primary)]" />
                <span>Filter Student Attendance</span>
              </div>
              {(state.searchQuery || tierFilter !== "all") && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSearchClear}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear Filters
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4">
                <Label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Class <span className="text-[var(--color-primary)]">*</span>
                </Label>
                <Select value={state.selectedClass} onValueChange={handleClassChange}>
                  <SelectTrigger className="w-full border-gray-300 bg-white">
                    <SelectValue placeholder="Select a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {CLASSES_LIST.map((cls) => (
                      <SelectItem key={cls._id} value={cls._id}>
                        <div className="flex items-center gap-2">
                          {cls._id === "all" ? (
                            <Users className="h-4 w-4 text-[var(--color-primary)]" />
                          ) : (
                            <BookOpen className="h-4 w-4 text-gray-500" />
                          )}
                          {cls._id === "all" ? cls.className : formatClassLabel(cls)}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-4">
                <Label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Search Student
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    value={state.searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search by name, username, admission number..."
                    className="pl-9 border-gray-300 bg-white"
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <Label className="text-xs font-medium text-gray-600 mb-1.5 block">
                  Attendance Tier
                </Label>
                <Select value={tierFilter} onValueChange={setTierFilter}>
                  <SelectTrigger className="w-full border-gray-300 bg-white">
                    <SelectValue placeholder="All Tiers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Students</SelectItem>
                    <SelectItem value="excellent">Excellent (≥90%)</SelectItem>
                    <SelectItem value="good">Good (75–89%)</SelectItem>
                    <SelectItem value="attention">Needs Attention (&lt;75%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Button
                  variant="primary"
                  onClick={handleSearchSubmit}
                  disabled={!state.selectedClass || state.attendanceLoading}
                  className="w-full"
                >
                  {state.attendanceLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                  Search
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
              <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                {filteredStudents.length} students
              </Badge>
              {state.selectedClass && state.selectedClass !== "all" && (
                <Badge
                  variant="outline"
                  className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)]"
                >
                  {getClassName(state.selectedClass)}
                </Badge>
              )}
              {state.attendanceLoading && (
                <Badge variant="outline" className="bg-amber-50 text-amber-800 border-amber-200">
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Loading attendance...
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {state.hasSearched ? (
          <>
            {/* KPI Summary Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {kpiCards.map((stat) => (
                <Card
                  key={stat.title}
                  className="border border-gray-200 shadow-xs bg-white rounded-xl"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${stat.iconWrap}`}
                    >
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-gray-500 truncate">
                        {stat.title}
                      </p>
                      <p className="text-xl font-bold text-gray-900 mt-0.5">
                        {stat.value}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <AttendanceStudentsCard
              attendanceData={attendanceData}
              filteredStudents={filteredStudents}
              state={state}
              handleSearchClear={handleSearchClear}
              getClassName={getClassName}
            />
          </>
        ) : (
          <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
            <CardContent className="py-12 px-6 text-center flex flex-col items-center justify-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-semibold text-gray-900 text-base">
                Select a Class to View Student Attendance
              </h3>
              <p className="text-sm text-gray-500 max-w-md">
                Choose a specific class or All Classes above and click{" "}
                <strong>Search</strong> to view attendance rates, breakdowns, and
                per-student details.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
