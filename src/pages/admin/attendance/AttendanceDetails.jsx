import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import moment from "moment";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CalendarDays,
  Clock,
  Download,
  Phone,
  RotateCcw,
  TrendingDown,
  TrendingUp,
  UserCheck,
  UserX,
} from "lucide-react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  updateUrlSearchParams,
  useQueryParam,
} from "@/hooks/useSearchQueryState";
import {
  getAttendanceForStudent,
  getAttendanceForTeacher,
} from "@/services/attendance.service";
import { getStudent } from "@/services/student.service";
import { getTeacher } from "@/services/teacher.service";
import { colors } from "@/theme";
import { formatClassLabel } from "@/utils/formatClassLabel";

const COLORS = colors.attendance;

const STATUS_BADGE = {
  present: {
    label: "Present",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: UserCheck,
  },
  half_day: {
    label: "Half Day",
    className: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Clock,
  },
  leave: {
    label: "On Leave",
    className: "bg-blue-50 text-blue-700 border-blue-200",
    icon: Calendar,
  },
  absent: {
    label: "Absent",
    className: "bg-red-50 text-red-700 border-red-200",
    icon: UserX,
  },
};

export default function AttendanceDetails() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();

  const [sessionFilter, setSessionFilter] = useQueryParam("session", "all");
  const [statusFilter, setStatusFilter] = useQueryParam("status", "all");
  const [monthFilter, setMonthFilter] = useQueryParam("month", "all");

  const [isLoading, setIsLoading] = useState(true);
  const [person, setPerson] = useState(null);
  const [attendanceRecords, setAttendanceRecords] = useState([]);

  const isTeacher = type === "teacher";

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        if (isTeacher) {
          const [teacherData, records] = await Promise.all([
            getTeacher(id),
            getAttendanceForTeacher(id),
          ]);
          setPerson(teacherData || null);
          setAttendanceRecords(Array.isArray(records) ? records : []);
        } else {
          const [studentData, attendanceRes] = await Promise.all([
            getStudent(id),
            getAttendanceForStudent(id),
          ]);
          setPerson(studentData || null);
          setAttendanceRecords(
            Array.isArray(attendanceRes?.data) ? attendanceRes.data : []
          );
        }
      } catch (error) {
        console.error("Error fetching attendance details:", error);
        toast.error("Failed to load attendance data");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchData();
    }
  }, [id, type, isTeacher]);

  const availableSessions = useMemo(() => {
    const set = new Set();
    attendanceRecords.forEach((r) => {
      if (r?.session) set.add(r.session);
    });
    return Array.from(set).sort();
  }, [attendanceRecords]);

  const availableMonths = useMemo(() => {
    const months = new Set();
    attendanceRecords.forEach((record) => {
      if (record?.date) {
        months.add(new Date(record.date).getMonth() + 1);
      }
    });
    return Array.from(months).sort((a, b) => a - b);
  }, [attendanceRecords]);

  const filteredRecords = useMemo(() => {
    return attendanceRecords
      .filter((record) => {
        if (sessionFilter !== "all" && record.session !== sessionFilter) {
          return false;
        }
        if (statusFilter !== "all" && record.status !== statusFilter) {
          return false;
        }
        if (monthFilter !== "all") {
          const recordMonth = new Date(record.date).getMonth() + 1;
          if (recordMonth !== parseInt(monthFilter, 10)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [attendanceRecords, sessionFilter, statusFilter, monthFilter]);

  const statistics = useMemo(() => {
    const source = filteredRecords;
    const total = source.length;
    const present = source.filter((r) => r.status === "present").length;
    const halfDay = source.filter((r) => r.status === "half_day").length;
    const leave = source.filter((r) => r.status === "leave").length;
    const absent = source.filter((r) => r.status === "absent").length;
    const percentage =
      total > 0 ? (((present + halfDay * 0.5) / total) * 100).toFixed(1) : "0.0";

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
  ].filter((item) => item.value > 0);

  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text
        x={x}
        y={y}
        fill={colors.white}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize="12"
        fontWeight="600"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  const handleBack = () => navigate(-1);

  const handlePhoneCall = (phoneNumber) => {
    if (phoneNumber) window.location.href = `tel:${phoneNumber}`;
  };

  const handleExport = () => {
    if (filteredRecords.length === 0) {
      toast.info("No attendance records to export");
      return;
    }

    const headers = ["Date", "Status", "Session"];
    const rows = filteredRecords.map((record) => [
      `"${moment(record.date).format("ddd, DD MMM YYYY")}"`,
      record.status,
      record.session || "-",
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const slug = (person?.username || person?.name || "attendance").replace(
      /\s+/g,
      "_"
    );
    link.download = `attendance_${slug}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Attendance exported to CSV");
  };

  if (isLoading) {
    return <LoadingComponent />;
  }

  if (!person) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border border-gray-200 shadow-xs bg-white rounded-xl">
          <CardContent className="p-6 text-center space-y-4">
            <AlertCircle className="h-12 w-12 text-[var(--color-primary)] mx-auto" />
            <h2 className="text-xl font-semibold text-gray-900">
              {isTeacher ? "Teacher Not Found" : "Student Not Found"}
            </h2>
            <Button variant="primary" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" />
              Back to Attendance
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <CommonHeader
          title={`${isTeacher ? "Faculty" : "Student"} Attendance — ${person.name}`}
          description={
            isTeacher
              ? "Detailed faculty attendance log, monthly statistics, and CSV export."
              : "Detailed student attendance history, analytics, and CSV export."
          }
          elements={[
            <Button key="back" variant="outline" size="sm" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>,
            <Button
              key="export"
              variant="primary"
              size="sm"
              onClick={handleExport}
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>,
          ]}
        />

        <div className="flex flex-col lg:flex-row gap-5">
          {/* Left Sidebar */}
          <div className="lg:w-1/3 space-y-5">
            <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary-border)] flex items-center justify-center text-xl font-bold shrink-0">
                    {person.name?.charAt(0)?.toUpperCase() || "?"}
                  </div>
                  <div className="min-w-0">
                    <CardTitle className="text-lg font-bold truncate">
                      {person.name}
                    </CardTitle>
                    <p className="text-xs text-gray-500 truncate">
                      @{person.username || "—"}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                {isTeacher ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Qualification</Label>
                      <p className="font-semibold text-gray-900 mt-0.5">
                        {person.qualification || "N/A"}
                      </p>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Email</Label>
                      <p className="font-semibold text-[var(--color-primary)] truncate mt-0.5">
                        {person.email || "N/A"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Admission No.</Label>
                      <p className="font-semibold text-gray-900 mt-0.5">
                        {person.admissionNumber || "N/A"}
                      </p>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Roll No.</Label>
                      <p className="font-semibold text-gray-900 mt-0.5">
                        {person.rollNumber || "N/A"}
                      </p>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Class</Label>
                      <p className="font-semibold text-gray-900 mt-0.5">
                        {formatClassLabel(person.studentClass) || "N/A"}
                      </p>
                    </div>
                    <div className="p-2.5 bg-gray-50 rounded-lg">
                      <Label className="text-gray-500 text-[11px]">Email</Label>
                      <p className="font-semibold text-[var(--color-primary)] truncate mt-0.5">
                        {person.email || "N/A"}
                      </p>
                    </div>
                  </div>
                )}

                {(isTeacher ? person.phone : person.guardian?.phone) && (
                  <div className="pt-3 border-t border-gray-100 space-y-2">
                    <Label className="text-gray-500 text-[11px] block">
                      {isTeacher ? "Contact Number" : "Guardian Contact"}
                    </Label>
                    <div className="flex items-center justify-between gap-2">
                      {!isTeacher && person.guardian?.name && (
                        <span className="font-semibold text-gray-800 truncate">
                          {person.guardian.name}
                        </span>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handlePhoneCall(
                            isTeacher ? person.phone : person.guardian?.phone
                          )
                        }
                        className="ml-auto"
                      >
                        <Phone className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                        {isTeacher ? person.phone : person.guardian?.phone}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-[var(--color-primary)]" />
                  Attendance Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  <div className="p-2 bg-gray-50 rounded-lg">
                    <p className="text-base font-bold text-gray-900">
                      {statistics.total}
                    </p>
                    <p className="text-[10px] text-gray-500 uppercase font-semibold">
                      Total
                    </p>
                  </div>
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    <p className="text-base font-bold text-emerald-700">
                      {statistics.present}
                    </p>
                    <p className="text-[10px] text-emerald-700 uppercase font-semibold">
                      Present
                    </p>
                  </div>
                  <div className="p-2 bg-amber-50 rounded-lg">
                    <p className="text-base font-bold text-amber-700">
                      {statistics.halfDay}
                    </p>
                    <p className="text-[10px] text-amber-700 uppercase font-semibold">
                      Half
                    </p>
                  </div>
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <p className="text-base font-bold text-blue-700">
                      {statistics.leave}
                    </p>
                    <p className="text-[10px] text-blue-700 uppercase font-semibold">
                      Leave
                    </p>
                  </div>
                  <div className="p-2 bg-red-50 rounded-lg">
                    <p className="text-base font-bold text-red-700">
                      {statistics.absent}
                    </p>
                    <p className="text-[10px] text-red-700 uppercase font-semibold">
                      Absent
                    </p>
                  </div>
                </div>

                {statistics.total > 0 ? (
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={renderCustomLabel}
                          outerRadius={76}
                          dataKey="value"
                        >
                          {pieData.map((entry, idx) => (
                            <Cell key={`cell-${idx}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v, name) => [`${v} days`, name]} />
                        <Legend wrapperStyle={{ fontSize: "12px" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-44 flex items-center justify-center text-xs text-gray-400">
                    No attendance records for the selected filters
                  </div>
                )}

                <div className="text-center pt-1">
                  <div
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold ${
                      statistics.percentage >= 90
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : statistics.percentage >= 75
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-red-50 text-red-700 border border-red-200"
                    }`}
                  >
                    {statistics.percentage >= 75 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {statistics.percentage}% Overall Attendance
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Attendance Table */}
          <div className="lg:w-2/3">
            <DataTable
              title="Attendance Records"
              titleIcon={
                <Calendar className="h-4 w-4 text-[var(--color-primary)]" />
              }
              headerBadge={`${filteredRecords.length} Records`}
              headerActions={
                <div className="flex flex-wrap items-center gap-2">
                  {availableSessions.length > 0 && (
                    <Select value={sessionFilter} onValueChange={setSessionFilter}>
                      <SelectTrigger className="w-28 h-8 text-xs bg-white border-gray-200">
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
                  )}

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-28 h-8 text-xs bg-white border-gray-200">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="present">Present</SelectItem>
                      <SelectItem value="half_day">Half Day</SelectItem>
                      <SelectItem value="leave">Leave</SelectItem>
                      <SelectItem value="absent">Absent</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={monthFilter} onValueChange={setMonthFilter}>
                    <SelectTrigger className="w-28 h-8 text-xs bg-white border-gray-200">
                      <SelectValue placeholder="All Months" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Months</SelectItem>
                      {availableMonths.map((month) => (
                        <SelectItem key={month} value={String(month)}>
                          {moment().month(month - 1).format("MMM")}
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
                      <RotateCcw className="h-3 w-3" />
                      Clear
                    </Button>
                  )}
                </div>
              }
              columns={[
                {
                  key: "date",
                  label: "Date",
                  render: (record) => (
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-900">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      {moment(record.date).format("ddd, DD MMM YYYY")}
                    </div>
                  ),
                },
                {
                  key: "session",
                  label: "Session",
                  headerClassName: "hidden sm:table-cell",
                  className: "hidden sm:table-cell text-xs font-mono text-gray-600",
                  render: (record) => record.session || "—",
                },
                {
                  key: "status",
                  label: "Status",
                  headerClassName: "text-center",
                  className: "text-center",
                  render: (record) => {
                    const meta = STATUS_BADGE[record.status] || {
                      label: record.status,
                      className: "bg-gray-100 text-gray-700 border-gray-200",
                      icon: Calendar,
                    };
                    const Icon = meta.icon;
                    return (
                      <Badge
                        variant="outline"
                        className={`text-xs px-2.5 py-0.5 ${meta.className}`}
                      >
                        <span className="flex items-center gap-1">
                          <Icon className="h-3 w-3" />
                          {meta.label}
                        </span>
                      </Badge>
                    );
                  },
                },
              ]}
              data={filteredRecords}
              isLoading={isLoading}
              itemsPerPage={12}
              emptyMessage={
                sessionFilter !== "all" ||
                statusFilter !== "all" ||
                monthFilter !== "all"
                  ? "No attendance records match your filters."
                  : "No attendance records available."
              }
              cardWrapper={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
