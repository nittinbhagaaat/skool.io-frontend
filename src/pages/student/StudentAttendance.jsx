import React, { useState, useMemo, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import CommonHeader from "@/components/common/CommonHeader";
import {
  ArrowLeft,
  Calendar,
  Phone,
  TrendingUp,
  TrendingDown,
  UserCheck,
  UserX,
  CalendarDays,
  AlertCircle,
  Clock,
  PlusCircle,
  FileText,
  RotateCcw,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";
import { toast } from "sonner";
import { getStudentOwnAttendance } from "../../services/attendance.service";
import { getStudentProfile } from "../../services/student.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import {
  updateUrlSearchParams,
  useQueryParam,
} from "@/hooks/useSearchQueryState";
import { formatClassLabel } from "@/utils/formatClassLabel";
import moment from "moment";
import { colors } from "@/theme";

const COLORS = colors.attendance;

export default function StudentAttendance() {
  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [student, setStudent] = useState(null);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [stats, setStats] = useState({
    totalDays: 0,
    presentDays: 0,
    halfDays: 0,
    absentDays: 0,
    leaveCount: 0,
  });
  const [sessionFilter, setSessionFilter] = useQueryParam("session", "all");
  const [statusFilter, setStatusFilter] = useQueryParam("status", "all");
  const [monthFilter, setMonthFilter] = useQueryParam("month", "all");

  const fetchStudentAttendanceData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [studentData, attendanceResponse] = await Promise.all([
        getStudentProfile(),
        getStudentOwnAttendance(),
      ]);

      setStudent(studentData);

      const respData = attendanceResponse?.data || attendanceResponse || {};
      const records = Array.isArray(respData.attendance) ? respData.attendance : [];
      const leaves = Array.isArray(respData.approvedLeaves) ? respData.approvedLeaves : [];
      const serverStats = respData.stats || {
        totalDays: 0,
        presentDays: 0,
        halfDays: 0,
        absentDays: 0,
        leaveCount: 0,
      };

      setAttendanceRecords(records);
      setApprovedLeaves(leaves);
      setStats(serverStats);
    } catch (error) {
      console.error("Error fetching attendance:", error);
      setError("Failed to load attendance data");
      toast.error("Failed to load attendance data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentAttendanceData();
  }, []);

  // Helper to match approved leave for a specific date
  const getLeaveForDate = (dateStr) => {
    const target = moment(dateStr).startOf("day");
    return approvedLeaves.find((leave) => {
      const start = moment(leave.startDate).startOf("day");
      const end = moment(leave.endDate).endOf("day");
      return target.isSameOrAfter(start) && target.isSameOrBefore(end);
    });
  };

  const filteredRecords = useMemo(() => {
    let filtered = [...attendanceRecords];

    if (sessionFilter !== "all") {
      filtered = filtered.filter((record) => record.session === sessionFilter);
    }

    if (statusFilter !== "all") {
      if (statusFilter === "leave") {
        filtered = filtered.filter((record) => {
          const leave = getLeaveForDate(record.date);
          return (
            record.status === "leave" ||
            record.status === "half_day" ||
            !!leave
          );
        });
      } else {
        filtered = filtered.filter((record) => record.status === statusFilter);
      }
    }

    if (monthFilter !== "all") {
      const targetMonth = parseInt(monthFilter);
      filtered = filtered.filter((record) => {
        const recordDate = new Date(record.date);
        return recordDate.getMonth() + 1 === targetMonth;
      });
    }

    return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [attendanceRecords, approvedLeaves, sessionFilter, statusFilter, monthFilter]);

  const statistics = useMemo(() => {
    const total = filteredRecords.length;
    const present = filteredRecords.filter((r) => r.status === "present").length;
    const halfDay = filteredRecords.filter((r) => r.status === "half_day").length;
    const leave = filteredRecords.filter((r) => r.status === "leave").length;
    const absent = filteredRecords.filter((r) => r.status === "absent").length;
    const percentage = total > 0 ? (((present + halfDay * 0.5) / total) * 100).toFixed(1) : 0;

    return {
      total,
      present,
      halfDay,
      leave,
      absent,
      percentage: parseFloat(percentage),
    };
  }, [filteredRecords]);

  const pieData = [
    { name: "Present", value: statistics.present, color: COLORS.present },
    { name: "Half Day", value: statistics.halfDay, color: COLORS.half_day },
    { name: "Leave", value: statistics.leave, color: COLORS.leave || colors.accent },
    { name: "Absent", value: statistics.absent, color: COLORS.absent },
  ].filter((d) => d.value > 0);

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize="12"
        fontWeight="600"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const handlePhoneCall = (phoneNumber) => {
    if (phoneNumber) {
      window.location.href = `tel:${phoneNumber}`;
    }
  };

  const formatDate = (dateString) => {
    return moment(dateString).format("ddd, MMM DD, YYYY");
  };

  const availableSessions = useMemo(() => {
    const sessions = new Set();
    attendanceRecords.forEach((record) => {
      if (record.session) {
        sessions.add(record.session);
      }
    });
    return Array.from(sessions).sort();
  }, [attendanceRecords]);

  const availableMonths = useMemo(() => {
    const months = new Set();
    attendanceRecords.forEach((record) => {
      const month = new Date(record.date).getMonth() + 1;
      months.add(month);
    });
    return Array.from(months).sort((a, b) => a - b);
  }, [attendanceRecords]);

  if (loading) {
    return <LoadingComponent />;
  }

  if (error || !student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-700 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Unable to Load Data</h2>
            <p className="text-sm text-gray-600 mb-4">
              {error || "Attendance data could not be loaded"}
            </p>
            <div className="flex gap-3 justify-center">
              <Button onClick={fetchStudentAttendanceData} variant="primary">
                Retry
              </Button>
              <Button variant="outline" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <CommonHeader
          title="My Attendance"
          elements={[
            <Button
              key="apply-leave"
              variant="primary"
              size="sm"
              onClick={() => navigate("/student/leave")}
              className="font-semibold flex items-center gap-1.5 text-xs"
            >
              <PlusCircle className="h-4 w-4" /> Apply / View Leaves
            </Button>,
          ]}
        />

        {/* Approved Leave Notice Bar if any active */}
        {approvedLeaves.length > 0 && (
          <div className="bg-purple-50 border border-purple-200 p-4 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-purple-900">
                  {approvedLeaves.length} Approved Leave / Half-Day Application(s)
                </p>
                <p className="text-xs text-purple-700">
                  Latest: {approvedLeaves[0].subject} ({moment(approvedLeaves[0].startDate).format("MMM DD")} - {moment(approvedLeaves[0].endDate).format("MMM DD")})
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => navigate("/student/leave")}
              className="border-purple-300 text-purple-800 hover:bg-purple-100 text-xs h-8"
            >
              <FileText className="w-3.5 h-3.5 mr-1" /> View Leave Details
            </Button>
          </div>
        )}

        {/* Main Content Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Sidebar */}
          <div className="lg:w-1/3">
            <div className="sticky top-6 space-y-6">
              {/* Student Profile Summary Card */}
              <Card className="shadow-xs border border-gray-200">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-red-700 flex items-center justify-center text-white text-xl font-bold">
                      {student?.name?.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold">{student.name}</CardTitle>
                      <p className="text-xs text-gray-500">@{student?.username}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Admission No.</Label>
                      <p className="font-bold text-gray-900">{student?.admissionNumber || "N/A"}</p>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Class</Label>
                      <p className="font-bold text-gray-900">
                        {formatClassLabel(student.studentClass) || "N/A"}
                      </p>
                    </div>
                  </div>

                  {student?.guardian && (
                    <div className="pt-3 border-t text-xs space-y-1.5">
                      <Label className="text-gray-500 text-[11px] block">Guardian Contact</Label>
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-gray-800">{student?.guardian?.name}</p>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handlePhoneCall(student?.guardian?.phone)}
                          className="h-7 text-xs border-gray-300 text-gray-700"
                        >
                          <Phone className="h-3 w-3 mr-1 text-red-700" />
                          {student?.guardian?.phone}
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Attendance Overview Card */}
              <Card className="shadow-xs border border-gray-200">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-red-700" />
                    Attendance Statistics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-1.5 mb-4 text-center">
                    <div className="p-2 bg-gray-50 rounded-lg">
                      <p className="text-base font-bold text-gray-900">{statistics.total}</p>
                      <p className="text-[10px] text-gray-500 uppercase font-semibold">Total</p>
                    </div>
                    <div className="p-2 bg-emerald-50 rounded-lg">
                      <p className="text-base font-bold text-emerald-600">{statistics.present}</p>
                      <p className="text-[10px] text-emerald-700 uppercase font-semibold">Present</p>
                    </div>
                    <div className="p-2 bg-purple-50 rounded-lg">
                      <p className="text-base font-bold text-purple-600">{statistics.halfDay}</p>
                      <p className="text-[10px] text-purple-700 uppercase font-semibold">Half</p>
                    </div>
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <p className="text-base font-bold text-blue-600">{statistics.leave}</p>
                      <p className="text-[10px] text-blue-700 uppercase font-semibold">Leave</p>
                    </div>
                    <div className="p-2 bg-red-50 rounded-lg">
                      <p className="text-base font-bold text-red-600">{statistics.absent}</p>
                      <p className="text-[10px] text-red-700 uppercase font-semibold">Absent</p>
                    </div>
                  </div>

                  {statistics.total > 0 ? (
                    <div className="h-52">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomLabel}
                            outerRadius={70}
                            fill={colors.chart.seriesPurpleAlt}
                            dataKey="value"
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value, name) => [`${value} days`, name]} />
                          <Legend wrapperStyle={{ fontSize: "12px" }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-48 flex items-center justify-center text-gray-400 text-xs">
                      No attendance data recorded yet
                    </div>
                  )}

                  <div className="mt-4 text-center">
                    <div
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-base font-bold ${
                        statistics.percentage >= 90
                          ? "bg-emerald-100 text-emerald-800"
                          : statistics.percentage >= 80
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {statistics.percentage >= 75 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      {statistics.percentage}% Attendance Rate
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Content - Records Table */}
          <div className="lg:w-2/3">
            <DataTable
              title="Daily Attendance Records"
              titleIcon={<Calendar className="h-4 w-4 text-red-700" />}
              headerBadge={`${filteredRecords.length} Days`}
              headerActions={
                <div className="flex flex-wrap items-center gap-2">
                  <Select value={sessionFilter} onValueChange={setSessionFilter}>
                    <SelectTrigger className="w-32 h-8 text-xs bg-white border-gray-200">
                      <SelectValue placeholder="All Sessions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sessions</SelectItem>
                      {availableSessions.map((session) => (
                        <SelectItem key={session} value={session}>
                          {session}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-36 h-8 text-xs bg-white border-gray-200">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="present">Present</SelectItem>
                      <SelectItem value="half_day">Half Day</SelectItem>
                      <SelectItem value="absent">Absent</SelectItem>
                      <SelectItem value="leave">On Leave / Half-Day</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={monthFilter} onValueChange={setMonthFilter}>
                    <SelectTrigger className="w-28 h-8 text-xs bg-white border-gray-200">
                      <SelectValue placeholder="All Months" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Months</SelectItem>
                      {availableMonths.map((month) => (
                        <SelectItem key={month} value={month.toString()}>
                          {new Date(2025, month - 1).toLocaleDateString("en-US", { month: "short" })}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {(sessionFilter !== "all" ||
                    statusFilter !== "all" ||
                    monthFilter !== "all") && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs"
                      onClick={() => {
                        updateUrlSearchParams(setSearchParams, {
                          session: "",
                          status: "",
                          month: "",
                        });
                      }}
                    >
                      <RotateCcw className="h-3 w-3 mr-1" />
                      Clear
                    </Button>
                  )}
                </div>
              }
              columns={[
                {
                  key: "date",
                  label: "Date",
                  render: (record) => {
                    const leave = getLeaveForDate(record.date);
                    return (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 font-semibold text-xs text-gray-900">
                          <Calendar className="h-3.5 w-3.5 text-gray-400" />
                          <span>{formatDate(record.date)}</span>
                        </div>
                        {leave && (
                          <p className="text-[11px] text-purple-700 font-medium truncate max-w-xs">
                            📝 Approved Leave: "{leave.subject}"
                          </p>
                        )}
                      </div>
                    );
                  },
                },
                {
                  key: "session",
                  label: "Session",
                  headerClassName: "hidden sm:table-cell",
                  className: "hidden sm:table-cell font-mono text-xs text-gray-600 font-medium",
                  render: (record) => record.session || "-",
                },
                {
                  key: "status",
                  label: "Attendance / Leave Status",
                  headerClassName: "text-center",
                  className: "text-center",
                  render: (record) => {
                    const leave = getLeaveForDate(record.date);

                    if (record.status === "present") {
                      return (
                        <Badge className="text-xs px-2.5 py-0.5 bg-emerald-100 text-emerald-800 border-emerald-200">
                          <UserCheck className="h-3 w-3 mr-1" /> Present
                        </Badge>
                      );
                    }

                    if (record.status === "half_day" || (leave && leave.leaveCategory === "half_day")) {
                      return (
                        <Badge className="text-xs px-2.5 py-0.5 bg-purple-100 text-purple-800 border-purple-200">
                          <Clock className="h-3 w-3 mr-1" />
                          Half Day {leave?.halfDayTiming ? `(${leave.halfDayTiming.from} - ${leave.halfDayTiming.to})` : ""}
                        </Badge>
                      );
                    }

                    if (record.status === "leave" || (leave && leave.leaveCategory === "full_day")) {
                      return (
                        <Badge className="text-xs px-2.5 py-0.5 bg-blue-100 text-blue-800 border-blue-200">
                          <Calendar className="h-3 w-3 mr-1" />{" "}
                          {leave ? "On Approved Leave" : "On Leave"}
                        </Badge>
                      );
                    }

                    return (
                      <Badge className="text-xs px-2.5 py-0.5 bg-red-100 text-red-800 border-red-200">
                        <UserX className="h-3 w-3 mr-1" /> Absent
                      </Badge>
                    );
                  },
                },
              ]}
              data={filteredRecords}
              isLoading={loading}
              emptyMessage={
                sessionFilter !== "all" || statusFilter !== "all" || monthFilter !== "all"
                  ? "No attendance records match your filters."
                  : "No attendance records available."
              }
              emptyIcon={<Calendar className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
              itemsPerPage={15}
              cardWrapper={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
