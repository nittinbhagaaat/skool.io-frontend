// pages/teacher/attendance/TeacherSeeAttendance.jsx

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  XCircle,
  Users,
  Calendar,
  ArrowLeft,
  Search,
  Download,
  Filter,
  BarChart3,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import { getAttendanceByClassAndDate } from "@/services/attendance.service";
import { useNavigate } from "react-router-dom";
import moment from "moment";

export default function TeacherSeeAttendance() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  const navigate = useNavigate();

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const data = await getAttendeeClasses();
      setClasses(data || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendanceRecords = async () => {
    if (!selectedClass || !selectedDate) {
      toast.error("Please select both class and date");
      return;
    }

    setLoading(true);
    try {
      const res = await getAttendanceByClassAndDate(
        selectedClass,
        selectedDate
      );

      const records = res?.data || res || [];
      const leaveList = res?.approvedLeaves || [];

      if (records.length === 0) {
        toast.info("No attendance records found for this date");
      } else {
        toast.success(`Found ${records.length} attendance records`);
      }

      setAttendanceRecords(records);
      setApprovedLeaves(leaveList);
    } catch (error) {
      console.error("Error fetching attendance records:", error);
      setAttendanceRecords([]);
      setApprovedLeaves([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const statistics = {
    total: attendanceRecords.length,
    present: attendanceRecords.filter((r) => r.status === "present").length,
    halfDay: attendanceRecords.filter((r) => r.status === "half_day").length,
    onLeave: attendanceRecords.filter((r) => r.status === "leave").length,
    absent: attendanceRecords.filter((r) => r.status === "absent").length,
    presentPercentage:
      attendanceRecords.length > 0
        ? (
            ((attendanceRecords.filter((r) => r.status === "present").length +
              attendanceRecords.filter((r) => r.status === "half_day").length * 0.5) /
              attendanceRecords.length) *
            100
          ).toFixed(1)
        : 0,
  };

  const filteredRecords =
    filterStatus === "all"
      ? attendanceRecords
      : attendanceRecords.filter((r) => r.status === filterStatus);

  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  const maxDate = getTodayDate();

  const currentDate = selectedDate
    ? new Date(selectedDate).toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Select a date";

  const selectedClassName =
    classes.find((c) => c._id === selectedClass)?.className || "";

  const exportToCSV = () => {
    if (attendanceRecords.length === 0) {
      toast.error("No data to export");
      return;
    }

    const headers = ["Student Name", "Username", "Status"];
    const rows = attendanceRecords.map((record) => [
      record.student?.name || "N/A",
      record.student?.username || "N/A",
      record.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `attendance_${selectedClassName}_${selectedDate}.csv`
    );
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success("Attendance exported successfully");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  className="bg-red-700 hover:bg-red-800 cursor-pointer rounded-lg h-10 w-10 flex items-center justify-center"
                  onClick={() => navigate(-1)}
                >
                  <ArrowLeft className="h-5 w-5 text-white" />
                </Button>
                <div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    View Class Attendance
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    View attendance & approved student leave records by class and date
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs text-gray-600">
                <Calendar className="h-4 w-4 text-red-700" />
                {currentDate}
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Filters */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-4 pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Filter className="h-4 w-4 text-red-700" />
              Select Class and Date
            </CardTitle>
          </CardHeader>
          <CardContent className="py-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Select Class <span className="text-red-700">*</span>
                </Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="border-gray-300 w-full">
                    <SelectValue placeholder="Choose a class" />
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

              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Select Date <span className="text-red-700">*</span>
                </Label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  max={maxDate}
                  className="border-gray-300"
                />
              </div>

              <div className="flex items-end">
                <Button
                  onClick={fetchAttendanceRecords}
                  className="w-full bg-red-700 hover:bg-red-800 font-semibold"
                  disabled={loading || !selectedClass || !selectedDate}
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Loading...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      View Attendance
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Statistics Cards */}
        {attendanceRecords.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <Card className="shadow-sm border-t-4 border-t-blue-500">
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-gray-500 uppercase">Total Students</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{statistics.total}</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-t-4 border-t-emerald-500">
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-emerald-700 uppercase">Present</p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">{statistics.present}</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-t-4 border-t-amber-500">
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-amber-800 uppercase">On Leave</p>
                <p className="text-2xl font-bold text-amber-600 mt-1">{statistics.onLeave}</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-t-4 border-t-purple-500">
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-purple-700 uppercase">Half Day</p>
                <p className="text-2xl font-bold text-purple-600 mt-1">{statistics.halfDay}</p>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-t-4 border-t-red-500 col-span-2 md:col-span-1">
              <CardContent className="pt-4 pb-4">
                <p className="text-xs font-semibold text-red-700 uppercase">Absent</p>
                <p className="text-2xl font-bold text-red-600 mt-1">{statistics.absent}</p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Attendance Table */}
        {selectedClass && selectedDate && (
          <DataTable
            title="Attendance & Leave Records"
            titleIcon={<Users className="h-4 w-4 text-red-700" />}
            headerBadge={
              attendanceRecords.length > 0
                ? `${filteredRecords.length} of ${attendanceRecords.length}`
                : undefined
            }
            headerActions={
              attendanceRecords.length > 0 ? (
                <div className="flex items-center gap-2">
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-36 h-8 text-xs bg-white border-gray-200">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="present">Present Only</SelectItem>
                      <SelectItem value="leave">On Leave Only</SelectItem>
                      <SelectItem value="half_day">Half Day Only</SelectItem>
                      <SelectItem value="absent">Absent Only</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={exportToCSV}
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs border-gray-200"
                  >
                    <Download className="h-3.5 w-3.5 mr-1" />
                    Export CSV
                  </Button>
                </div>
              ) : null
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
                key: "studentName",
                label: "Student Name",
                render: (record) => {
                  const studentId = record.student?._id || record.student;
                  const studentLeave = approvedLeaves.find(
                    (l) => (l.applicantStudent?._id || l.applicantStudent)?.toString() === studentId?.toString()
                  );
                  return (
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-linear-to-br from-red-600 to-red-800 flex items-center justify-center text-white font-bold text-xs">
                          {record.student?.name?.charAt(0)?.toUpperCase() || "?"}
                        </div>
                        <span className="font-bold text-sm text-gray-900">
                          {record.student?.name || "N/A"}
                        </span>
                      </div>
                      {studentLeave && (
                        <div className="block pl-9">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                            <Calendar className="w-3 h-3 text-amber-700" />
                            {studentLeave.leaveCategory === "half_day"
                              ? `Half Day (${studentLeave.halfDayTiming?.from} - ${studentLeave.halfDayTiming?.to})`
                              : `Approved Leave ("${studentLeave.subject}")`}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                },
              },
              {
                key: "username",
                label: "Username",
                headerClassName: "hidden sm:table-cell",
                className: "hidden sm:table-cell font-mono text-xs text-gray-600 font-medium",
                render: (record) => record.student?.username || "N/A",
              },
              {
                key: "status",
                label: "Status",
                headerClassName: "text-center",
                className: "text-center",
                render: (record) => {
                  if (record.status === "present") {
                    return (
                      <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 text-xs px-2.5 py-0.5 border border-emerald-200 font-bold">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Present
                      </Badge>
                    );
                  }
                  if (record.status === "leave") {
                    return (
                      <Badge className="bg-amber-100 text-amber-900 hover:bg-amber-100 text-xs px-2.5 py-0.5 border border-amber-300 font-bold">
                        <Calendar className="h-3 w-3 mr-1 text-amber-700" />
                        On Leave
                      </Badge>
                    );
                  }
                  if (record.status === "half_day") {
                    return (
                      <Badge className="bg-purple-100 text-purple-900 hover:bg-purple-100 text-xs px-2.5 py-0.5 border border-purple-300 font-bold">
                        <Clock className="h-3 w-3 mr-1 text-purple-700" />
                        Half Day
                      </Badge>
                    );
                  }
                  return (
                    <Badge className="bg-red-100 text-red-800 hover:bg-red-100 text-xs px-2.5 py-0.5 border border-red-200 font-bold">
                      <XCircle className="h-3 w-3 mr-1" />
                      Absent
                    </Badge>
                  );
                },
              },
              {
                key: "timeMarked",
                label: "Time Marked",
                headerClassName: "text-center hidden sm:table-cell",
                className: "text-center hidden sm:table-cell text-xs text-gray-600 font-medium",
                render: (record) =>
                  new Date(record.date).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
              },
            ]}
            data={filteredRecords}
            isLoading={loading}
            emptyMessage="No attendance records found for this class and date."
            cardWrapper={true}
          />
        )}
      </div>
    </div>
  );
}
