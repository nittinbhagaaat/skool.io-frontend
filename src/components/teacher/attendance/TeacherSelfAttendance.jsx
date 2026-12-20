import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import moment from "moment";
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Info,
  RotateCcw,
  TrendingUp,
  UserCheck,
  UserX,
} from "lucide-react";

import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { getTeacherOwnAttendance } from "@/services/attendance.service";

const STATUS_BADGE = {
  present: {
    label: "Present",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  half_day: {
    label: "Half Day",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  leave: {
    label: "On Leave",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  absent: {
    label: "Absent",
    className: "bg-red-50 text-red-700 border-red-200",
  },
};

export default function TeacherSelfAttendance() {
  const navigate = useNavigate();
  const [, setSearchParams] = useSearchParams();
  const [statusFilter, setStatusFilter] = useQueryParam("status", "all");
  const [monthFilter, setMonthFilter] = useQueryParam("month", "all");

  const [loading, setLoading] = useState(true);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [rfidInfo, setRfidInfo] = useState({ assigned: false, cardId: null });
  const [stats, setStats] = useState({
    totalDays: 0,
    presentDays: 0,
    halfDays: 0,
    leaveDays: 0,
    absentDays: 0,
    leaveCount: 0,
  });

  const loadOwnAttendance = async () => {
    setLoading(true);
    try {
      const res = await getTeacherOwnAttendance();
      const payload = res?.data || res || {};
      setAttendanceRecords(
        Array.isArray(payload.attendance) ? payload.attendance : []
      );
      setApprovedLeaves(
        Array.isArray(payload.approvedLeaves) ? payload.approvedLeaves : []
      );
      setTodayAttendance(payload.todayAttendance || null);
      setRfidInfo({
        assigned: Boolean(payload.rfidAssigned),
        cardId: payload.rfidCardId || null,
      });
      setStats(
        payload.stats || {
          totalDays: 0,
          presentDays: 0,
          halfDays: 0,
          leaveDays: 0,
          absentDays: 0,
          leaveCount: 0,
        }
      );
    } catch (error) {
      console.error("Failed to fetch teacher attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOwnAttendance();
  }, []);

  const getLeaveForDate = (dateValue) => {
    const target = moment(dateValue).startOf("day");
    return approvedLeaves.find((leave) => {
      if (!leave?.startDate || !leave?.endDate) return false;
      const start = moment(leave.startDate).startOf("day");
      const end = moment(leave.endDate).endOf("day");
      return target.isSameOrAfter(start) && target.isSameOrBefore(end);
    });
  };

  const todayApprovedLeave = useMemo(
    () => getLeaveForDate(new Date()),
    [approvedLeaves]
  );

  const availableMonths = useMemo(() => {
    const set = new Set();
    attendanceRecords.forEach((rec) => {
      if (rec?.date) set.add(new Date(rec.date).getMonth() + 1);
    });
    return Array.from(set).sort((a, b) => a - b);
  }, [attendanceRecords]);

  const filteredRecords = useMemo(() => {
    return attendanceRecords
      .filter((rec) => {
        if (statusFilter !== "all" && rec.status !== statusFilter) return false;
        if (monthFilter !== "all") {
          const m = new Date(rec.date).getMonth() + 1;
          if (m !== parseInt(monthFilter, 10)) return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [attendanceRecords, statusFilter, monthFilter]);

  const attendanceRate = useMemo(() => {
    if (!stats.totalDays) return "0.0";
    const weighted = stats.presentDays + (stats.halfDays || 0) * 0.5;
    return ((weighted / stats.totalDays) * 100).toFixed(1);
  }, [stats]);

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <CommonHeader
          title="My Attendance"
          description="Track your daily RFID check-ins, check-outs, leave history, and attendance rate."
          elements={[
            <Button
              key="apply-leave"
              variant="primary"
              size="sm"
              onClick={() => navigate("/teacher/leave")}
            >
              <FileText className="h-4 w-4" />
              Leave Applications
            </Button>,
          ]}
        />

        {/* Today's RFID Status Card (Read-only — marked by RFID scanner or admin) */}
        <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
          <CardContent className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <Calendar className="h-4 w-4 text-[var(--color-primary)]" />
                <span className="text-sm font-semibold text-gray-900">
                  {moment().format("dddd, DD MMMM YYYY")}
                </span>
                <Badge
                  variant="outline"
                  className={
                    rfidInfo.assigned
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 text-xs"
                      : "bg-amber-50 text-amber-800 border-amber-200 text-xs"
                  }
                >
                  <CreditCard className="h-3 w-3 mr-1" />
                  {rfidInfo.assigned
                    ? `RFID Card: ${rfidInfo.cardId}`
                    : "No RFID Card Linked"}
                </Badge>
              </div>

              {todayAttendance ? (
                <div className="flex flex-wrap items-center gap-3 text-sm text-emerald-700 font-medium">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4" />
                    Today&apos;s status:{" "}
                    <strong className="uppercase">
                      {todayAttendance.status.replace("_", " ")}
                    </strong>
                  </span>
                  {todayAttendance.checkInTime && (
                    <span className="text-xs text-gray-600">
                      Check-in: {moment(todayAttendance.checkInTime).format("hh:mm A")}
                    </span>
                  )}
                  {todayAttendance.checkOutTime && (
                    <span className="text-xs text-gray-600">
                      Check-out: {moment(todayAttendance.checkOutTime).format("hh:mm A")}
                    </span>
                  )}
                </div>
              ) : todayApprovedLeave ? (
                <p className="text-sm text-blue-700 font-medium">
                  Approved leave covers today:{" "}
                  <span className="font-semibold">{todayApprovedLeave.subject}</span>
                </p>
              ) : (
                <p className="text-xs text-gray-600 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                  Attendance is recorded automatically when you scan your RFID
                  card at the school scanner.
                </p>
              )}
            </div>

            <div>
              {todayAttendance ? (
                <Badge
                  variant="outline"
                  className={
                    STATUS_BADGE[todayAttendance.status]?.className ||
                    "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }
                >
                  {todayAttendance.source === "rfid"
                    ? "Recorded via RFID"
                    : "Recorded by Admin"}{" "}
                  (
                  {STATUS_BADGE[todayAttendance.status]?.label ||
                    todayAttendance.status}
                  )
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="bg-gray-50 text-gray-700 border-gray-200"
                >
                  <Clock className="h-3 w-3 mr-1" />
                  Awaiting RFID Scan
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <Card className="border border-gray-200 shadow-xs bg-white">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">Total Days</p>
              <p className="text-xl font-bold text-gray-900 mt-1">
                {stats.totalDays}
              </p>
            </CardContent>
          </Card>
          <Card className="border-emerald-200 bg-emerald-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-emerald-700">Present</p>
              <p className="text-xl font-bold text-emerald-800 mt-1">
                {stats.presentDays}
              </p>
            </CardContent>
          </Card>
          <Card className="border-amber-200 bg-amber-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-amber-700">Half Day</p>
              <p className="text-xl font-bold text-amber-800 mt-1">
                {stats.halfDays || 0}
              </p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-blue-700">Leave Days</p>
              <p className="text-xl font-bold text-blue-800 mt-1">
                {stats.leaveDays || 0}
              </p>
            </CardContent>
          </Card>
          <Card className="border-red-200 bg-red-50/40 shadow-xs">
            <CardContent className="p-4">
              <p className="text-xs text-red-700">Absent</p>
              <p className="text-xl font-bold text-red-800 mt-1">
                {stats.absentDays}
              </p>
            </CardContent>
          </Card>
          <Card className="border border-gray-200 shadow-xs bg-white">
            <CardContent className="p-4">
              <p className="text-xs text-gray-500">Attendance Rate</p>
              <p className="text-xl font-bold text-gray-900 mt-1 flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4 text-[var(--color-primary)]" />
                {attendanceRate}%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Attendance Log Table */}
        <DataTable
          title="Attendance History"
          titleIcon={<Calendar className="h-4 w-4 text-[var(--color-primary)]" />}
          headerBadge={`${filteredRecords.length} Days`}
          headerActions={
            <div className="flex flex-wrap items-center gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32 h-8 text-xs bg-white border-gray-200">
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
                <SelectTrigger className="w-32 h-8 text-xs bg-white border-gray-200">
                  <SelectValue placeholder="All Months" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  {availableMonths.map((month) => (
                    <SelectItem key={month} value={String(month)}>
                      {moment().month(month - 1).format("MMMM")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {(statusFilter !== "all" || monthFilter !== "all") && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    updateUrlSearchParams(setSearchParams, {
                      status: "",
                      month: "",
                    });
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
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
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-900">
                      <Calendar className="h-3.5 w-3.5 text-gray-400" />
                      <span>{moment(record.date).format("ddd, DD MMM YYYY")}</span>
                    </div>
                    {leave && (
                      <p className="text-[11px] text-blue-700 font-medium truncate max-w-xs">
                        Approved Leave: {leave.subject}
                      </p>
                    )}
                  </div>
                );
              },
            },
            {
              key: "source",
              label: "Method",
              render: (record) => (
                <Badge
                  variant="outline"
                  className={
                    record.source === "rfid"
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 text-[11px]"
                      : "bg-gray-50 text-gray-700 border-gray-200 text-[11px]"
                  }
                >
                  {record.source === "rfid" ? "RFID Scan" : "Admin"}
                </Badge>
              ),
            },
            {
              key: "timings",
              label: "Check-In / Out",
              render: (record) => (
                <span className="text-xs text-gray-600">
                  {record.checkInTime
                    ? `${moment(record.checkInTime).format("hh:mm A")}${
                        record.checkOutTime
                          ? ` – ${moment(record.checkOutTime).format("hh:mm A")}`
                          : ""
                      }`
                    : "—"}
                </span>
              ),
            },
            {
              key: "status",
              label: "Status",
              headerClassName: "text-center",
              className: "text-center",
              render: (record) => {
                const badge = STATUS_BADGE[record.status] || {
                  label: record.status,
                  className: "bg-gray-100 text-gray-700 border-gray-200",
                };
                return (
                  <Badge variant="outline" className={badge.className}>
                    {record.status === "absent" ? (
                      <UserX className="h-3 w-3 mr-1" />
                    ) : record.status === "half_day" ? (
                      <Clock className="h-3 w-3 mr-1" />
                    ) : (
                      <UserCheck className="h-3 w-3 mr-1" />
                    )}
                    {badge.label}
                  </Badge>
                );
              },
            },
          ]}
          data={filteredRecords}
          isLoading={loading}
          itemsPerPage={12}
          emptyMessage="No attendance records found yet."
          cardWrapper={true}
        />

        {approvedLeaves.length > 0 && (
          <Card className="border border-gray-200 shadow-xs bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold text-gray-900">
                Approved Leave History ({approvedLeaves.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {approvedLeaves.slice(0, 6).map((leave) => (
                <div
                  key={leave._id}
                  className="p-3 rounded-lg border border-blue-100 bg-blue-50/40 text-xs space-y-1"
                >
                  <p className="font-semibold text-gray-900 truncate">
                    {leave.subject}
                  </p>
                  <p className="text-gray-600">
                    {moment(leave.startDate).format("DD MMM")} –{" "}
                    {moment(leave.endDate).format("DD MMM YYYY")}
                  </p>
                  <Badge
                    variant="outline"
                    className="bg-white text-blue-700 border-blue-200 text-[10px]"
                  >
                    {leave.leaveCategory === "half_day" ? "Half Day" : "Full Day"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
