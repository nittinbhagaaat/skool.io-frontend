import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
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
import {
  UserCheck,
  Search,
  Users,
  Filter,
  RefreshCw,
  UserX,
  Loader2,
  BookOpen,
  CalendarDays,
  TrendingUp,
  Download,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { API_URL } from "@/utils/constants";
import axios from "axios";
import { getAllClasses } from "@/services/class.service";
import { getStudentsWithQuery } from "@/services/student.service";
import AttendanceStudentsCard from "@/components/admin/attendance/AttendanceStudentsCard";
import LoadingComponent from "@/components/common/LoadingComponent";
import StudentAttendanceHeader from "@/components/admin/attendance/student/StudentAttendanceHeader";
import { updateUrlSearchParams } from "@/hooks/useSearchQueryState";

export default function AdminStudentAttendance() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialClass = searchParams.get("class") || "";
  const initialSearch = searchParams.get("search") || "";
  const initialSearched =
    searchParams.get("searched") === "1" && Boolean(initialClass);

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);

  // State management
  const [state, setState] = useState({
    selectedClass: initialClass,
    searchQuery: initialSearch,
    isLoading: true,
    attendanceLoading: false,
    hasSearched: initialSearched,
  });

  const [attendanceData, setAttendanceData] = useState({});

  // Fetch Classes Data on mount
  useEffect(() => {
    async function fetchClasses() {
      try {
        setState((prev) => ({ ...prev, isLoading: true }));
        let classes = await getAllClasses();
        if (classes) {
          setClasses(classes);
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
      console.log(`📋 Fetching attendance for student: ${studentId}`);

      const response = await axios.get(`${API_URL}/attendance/${studentId}`);

      if (response.data.success) {
        const attendanceRecords = response.data.data;
        console.log(attendanceRecords);
        const totalClasses = attendanceRecords.length;
        const presentCount = attendanceRecords.filter(
          (record) => record.status === "present",
        ).length;
        const attendancePercentage =
          totalClasses > 0 ? (presentCount / totalClasses) * 100 : 0;

        console.log(
          `✅ Student ${studentId}: ${presentCount}/${totalClasses} = ${attendancePercentage}%`,
        );

        return {
          studentId,
          attendancePercentage,
          totalClasses,
          presentCount,
        };
      } else {
        console.warn(`⚠️ No successful response for student ${studentId}`);
        return {
          studentId,
          attendancePercentage: 0,
          totalClasses: 0,
          presentCount: 0,
        };
      }
    } catch (error) {
      console.error(
        `❌ Error fetching student attendance for ${studentId}:`,
        error,
      );

      return {
        studentId,
        attendancePercentage: 0,
        totalClasses: 0,
        presentCount: 0,
      };
    }
  }, []);

  const fetchAttendanceForStudents = useCallback(
    async (studentList) => {
      if (!studentList || studentList.length === 0) {
        return {};
      }

      try {
        console.log(
          `🔍 Fetching attendance for ${studentList.length} students...`,
        );

        setState((prev) => ({ ...prev, attendanceLoading: true }));

        const attendancePromises = studentList.map((student) =>
          fetchStudentAttendance(student._id),
        );

        const results = await Promise.all(attendancePromises);
        console.log(results);
        const updatedAttendanceData = {};

        results.forEach(
          ({ studentId, attendancePercentage, totalClasses, presentCount }) => {
            updatedAttendanceData[studentId] = {
              percentage: parseFloat(attendancePercentage),
              totalDays: totalClasses,
              presentDays: presentCount,
            };
          },
        );

        console.log(
          `✅ Successfully processed attendance for ${
            Object.keys(updatedAttendanceData).length
          } students`,
        );

        setAttendanceData(updatedAttendanceData);
        setState((prev) => ({ ...prev, attendanceLoading: false }));

        toast.success(`Loaded attendance for ${studentList.length} students`, {
          duration: 3000,
        });

        return updatedAttendanceData;
      } catch (error) {
        console.error("❌ Error fetching attendances:", error);
        setState((prev) => ({ ...prev, attendanceLoading: false }));
        toast.error("Error fetching attendances.", {
          description:
            error.response?.data?.message ||
            "An error occurred while fetching attendances.",
        });
        throw error;
      }
    },
    [fetchStudentAttendance],
  );

  const runClassAttendanceFetch = useCallback(
    async (classIdToFetch) => {
      if (!classIdToFetch) return;
      try {
        setState((prev) => ({ ...prev, attendanceLoading: true }));
        const query = {};
        if (classIdToFetch !== "all") {
          query.classId = classIdToFetch;
        }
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
    [fetchAttendanceForStudents],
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
    [classes],
  );

  const filteredStudents = useMemo(() => {
    let filtered = students;

    if (state.selectedClass !== "all") {
      filtered = filtered.filter(
        (student) =>
          student.studentClass &&
          (student.studentClass._id === state.selectedClass ||
            student.studentClass === state.selectedClass),
      );
    }

    if (state.searchQuery.trim()) {
      const query = state.searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (student) =>
          student.name?.toLowerCase().includes(query) ||
          student.username?.toLowerCase().includes(query) ||
          student.admissionNumber?.toLowerCase().includes(query),
      );
    }

    return filtered;
  }, [students, state.selectedClass, state.searchQuery]);

  const statistics = useMemo(() => {
    const totalStudents = filteredStudents.length;
    const studentsWithAttendance = filteredStudents.filter(
      (student) => attendanceData[student._id],
    );

    const excellentAttendance = studentsWithAttendance.filter(
      (student) => attendanceData[student._id]?.percentage >= 90,
    ).length;

    const goodAttendance = studentsWithAttendance.filter((student) => {
      const percentage = attendanceData[student._id]?.percentage || 0;
      return percentage >= 80 && percentage < 90;
    }).length;

    const poorAttendance = studentsWithAttendance.filter(
      (student) => (attendanceData[student._id]?.percentage || 0) < 75,
    ).length;

    const averageAttendance =
      studentsWithAttendance.length > 0
        ? studentsWithAttendance.reduce(
            (sum, student) =>
              sum + (attendanceData[student._id]?.percentage || 0),
            0,
          ) / studentsWithAttendance.length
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
      console.log(`🎯 Class filter changed to: ${value}`);
      updateState({ selectedClass: value, hasSearched: false });
      updateUrlSearchParams(setSearchParams, {
        class: value,
        searched: "",
      });
      setStudents([]);
      setAttendanceData({});
    },
    [updateState, setSearchParams],
  );

  const handleSearchChange = useCallback(
    (e) => {
      const nextVal = e.target.value;
      updateState({ searchQuery: nextVal });
      updateUrlSearchParams(setSearchParams, { search: nextVal });
    },
    [updateState, setSearchParams],
  );

  const handleSearchClear = useCallback(() => {
    updateState({ searchQuery: "" });
    updateUrlSearchParams(setSearchParams, { search: "" });
  }, [updateState, setSearchParams]);

  const getClassName = useCallback(
    (classId) => {
      const cls = CLASSES_LIST.find((c) => c._id === classId);
      return cls?.className || "Unknown Class";
    },
    [CLASSES_LIST],
  );

  const stats = [
    {
      title: "Total Students",
      value: statistics.totalStudents,
      icon: Users,
      gradient: "from-red-700 to-red-800",
    },
    {
      title: "Excellent (≥90%)",
      value: statistics.excellentAttendance,
      icon: TrendingUp,
      gradient: "from-red-700 to-red-800",
    },
    {
      title: "Good (80-89%)",
      value: statistics.goodAttendance,
      icon: UserCheck,
      gradient: "from-red-700 to-red-800",
    },
    {
      title: "Poor (<75%)",
      value: statistics.poorAttendance,
      icon: UserX,
      gradient: "from-red-700 to-red-800",
    },
    {
      title: "Average",
      value: `${statistics.averageAttendance}%`,
      icon: CalendarDays,
      gradient: "from-red-700 to-red-800",
    },
  ];

  if (state.isLoading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <StudentAttendanceHeader state={state} getClassName={getClassName} />

        {/* Filters */}
        <Card className="shadow-sm border-l-4 border-l-red-700">
          <CardContent className="p-4">
            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
              <div className="flex items-center gap-2 min-w-0">
                <Filter className="h-5 w-5 text-red-700 shrink-0" />
                <Label className="font-semibold text-gray-700 whitespace-nowrap">
                  Filters:
                </Label>
              </div>

              <div className="flex flex-col md:flex-row gap-3 flex-1 items-end">
                {/* Class Filter */}
                <div className="flex-1 max-w-sm">
                  <Label className="text-sm text-gray-600 mb-1 block font-medium">
                    Class
                  </Label>
                  <Select
                    value={state.selectedClass}
                    onValueChange={handleClassChange}
                  >
                    <SelectTrigger className="w-full transition-colors">
                      <SelectValue placeholder="Select a class" />
                    </SelectTrigger>
                    <SelectContent>
                      {CLASSES_LIST.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          <div className="flex items-center gap-2">
                            {cls._id === "all" ? (
                              <Users className="h-4 w-4 text-red-700" />
                            ) : (
                              <BookOpen className="h-4 w-4 text-gray-600" />
                            )}
                            {cls.className}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Search Input */}
                <div className="flex-1 max-w-md">
                  <Label className="text-sm text-gray-600 mb-1 block font-medium">
                    Search Student
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      value={state.searchQuery}
                      onChange={handleSearchChange}
                      placeholder="Search by name, username, admission number..."
                      className="pl-10 pr-10"
                    />
                    {state.searchQuery && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleSearchClear}
                        className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                      >
                        <RefreshCw className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>

                {/* Search Button */}
                <div className="w-full md:w-auto">
                  <Button
                    onClick={handleSearchSubmit}
                    disabled={!state.selectedClass || state.attendanceLoading}
                    className="w-full md:w-auto bg-red-700 hover:bg-red-800 text-white font-semibold flex items-center justify-center gap-2 h-10 px-6 shadow-sm hover:shadow-md transition-all duration-200"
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

              <div className="flex flex-wrap items-center gap-2 text-sm">
                <Badge variant="secondary" className="bg-gray-100">
                  {filteredStudents.length} students
                </Badge>
                {state.selectedClass && state.selectedClass !== "all" && (
                  <Badge className="bg-red-100 text-red-800 border-red-200">
                    {getClassName(state.selectedClass)}
                  </Badge>
                )}
                {state.attendanceLoading && (
                  <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                    <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                    Loading...
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {state.hasSearched ? (
          <>
            {/* Class Info Card */}
            {state.selectedClass !== "all" && (
              <Card className="shadow-sm border-l-4 border-l-red-700 bg-linear-to-r from-transparent to-red-50">
                <CardContent className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-linear-to-br from-red-700 to-red-800 flex items-center justify-center text-white">
                        <BookOpen className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">
                          {getClassName(state.selectedClass)}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Attendance overview for this class
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <p className="text-xl font-bold text-red-700">
                          {filteredStudents.length}
                        </p>
                        <p className="text-xs text-gray-600">Students</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-green-600">
                          {statistics.averageAttendance}%
                        </p>
                        <p className="text-xs text-gray-600">Avg Attendance</p>
                      </div>
                      {state.attendanceLoading && (
                        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                          <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                          Loading...
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Statistics Cards */}
            <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
              {stats?.map((stat) => (
                <Card
                  key={stat.title}
                  className="flex-1 shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
                >
                  <CardContent className="p-4 lg:p-6 h-full">
                    <div className="flex items-center gap-3 h-full">
                      <div
                        className={`w-10 h-10 lg:w-12 lg:h-12 bg-linear-to-r ${stat.gradient} rounded-lg flex items-center justify-center shrink-0`}
                      >
                        <stat.icon className="h-5 w-5 lg:h-6 lg:w-6 text-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs lg:text-sm font-medium text-gray-500 uppercase tracking-wide truncate">
                          {stat.title}
                        </p>
                        <p className="text-xl lg:text-2xl font-bold text-gray-900">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Students Display */}
            <AttendanceStudentsCard
              attendanceData={attendanceData}
              filteredStudents={filteredStudents}
              state={state}
              handleSearchClear={handleSearchClear}
              getClassName={getClassName}
            />
          </>
        ) : (
          <Card className="shadow-sm border-l-4 border-l-red-700 bg-white">
            <CardContent className="p-8 text-center flex flex-col items-center justify-center space-y-3">
              <Users className="h-12 w-12 text-gray-400 animate-pulse" />
              <h3 className="font-semibold text-gray-800 text-lg">
                No Class Selected
              </h3>
              <p className="text-sm text-gray-500 max-w-sm">
                Please select a class from the dropdown and click the **Search** button to retrieve the list of students and calculate their attendance records.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
