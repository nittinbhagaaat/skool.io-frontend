import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import moment from "moment";
import { toast } from "sonner";
import {
  BarChart3,
  Calendar,
  CheckCircle,
  Clock,
  Download,
  Filter,
  RotateCcw,
  Search,
  Users,
  XCircle,
} from "lucide-react";

import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { getAttendanceByClassAndDate } from "@/services/attendance.service";
import { getAttendeeClasses } from "@/services/class.service";
import { formatClassLabel } from "@/utils/formatClassLabel";

const STATUS_BADGE_MAP = {
  present: {
    label: "Present",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  absent: {
    label: "Absent",
    className: "bg-red-50 text-red-700 border-red-200",
  },
  leave: {
    label: "On Leave",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  half_day: {
    label: "Half Day",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
};

export default function TeacherSeeAttendance() {
  const [searchParams, setSearchParams] = useSearchParams();
  const maxDate = moment().format("YYYY-MM-DD");
  const initialClass = searchParams.get("class") || "";
  const initialDate = searchParams.get("date") || maxDate;
  const initialSearched = searchParams.get("searched") === "1";

  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(initialClass);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [hasSearched, setHasSearched] = useState(
    initialSearched && !!initialClass && !!initialDate
  );
  const [filterStatus, setFilterStatus] = useQueryParam("status", "all");
  const [searchTerm, setSearchTerm] = useQueryParam("q", "");
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const data = await getAttendeeClasses();
      const classList = data || [];
      setClasses(classList);
      if (!selectedClass && classList.length === 1) {
        setSelectedClass(classList[0]._id);
      }
    } catch (error) {
      console.error("Error fetching classes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
    if (initialSearched && initialClass && initialDate) {
      fetchAttendanceRecords(initialClass, initialDate, true);
    }
  }, []);

  const fetchAttendanceRecords = async (
    clsOverride = selectedClass,
    dateOverride = selectedDate,
    quiet = false
  ) => {
    if (!clsOverride || !dateOverride) {
      if (!quiet) toast.error("Please select both class and date");
      return;
    }

    updateUrlSearchParams(setSearchParams, {
      class: clsOverride,
      date: dateOverride,
      searched: "1",
    });

    setLoading(true);
    try {
      const res = await getAttendanceByClassAndDate(clsOverride, dateOverride);
      const records = res?.data || [];
      const leaveList = res?.approvedLeaves || [];

      setAttendanceRecords(records);
      setApprovedLeaves(leaveList);
      setHasSearched(true);

      if (!quiet) {
        if (records.length === 0) {
          toast.info("No attendance records found for this date");
        } else {
          toast.success(`Found ${records.length} attendance records`);
        }
      }
    } catch (error) {
      console.error("Error fetching attendance:", error);
      setAttendanceRecords([]);
      setApprovedLeaves([]);
    } finally {
      setLoading(false);
    }
  };

  const handleClassChange = (value) => {
    setSelectedClass(value);
    setHasSearched(false);
    setAttendanceRecords([]);
    setApprovedLeaves([]);
    updateUrlSearchParams(setSearchParams, {
      class: value,
      date: selectedDate,
      searched: "",
    });
  };

  const handleDateChange = (value) => {
    const nextDate = value || maxDate;
    setSelectedDate(nextDate);
    setHasSearched(false);
    setAttendanceRecords([]);
    setApprovedLeaves([]);
    updateUrlSearchParams(setSearchParams, {
      class: selectedClass,
      date: nextDate,
      searched: "",
    });
  };

  const stats = useMemo(() => {
    const total = attendanceRecords.length;
    const present = attendanceRecords.filter((r) => r.status === "present").length;
    const halfDay = attendanceRecords.filter((r) => r.status === "half_day").length;
    const leave = attendanceRecords.filter((r) => r.status === "leave").length;
    const absent = attendanceRecords.filter((r) => r.status === "absent").length;
    const rate =
      total > 0 ? (((present + halfDay * 0.5) / total) * 100).toFixed(1) : "0.0";
    return { total, present, halfDay, leave, absent, rate };
  }, [attendanceRecords]);

  const filteredRecords = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return attendanceRecords.filter((rec) => {
      if (filterStatus !== "all" && rec.status !== filterStatus) return false;
      if (q) {
        const hay = `${rec.student?.name || ""} ${rec.student?.username || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [attendanceRecords, filterStatus, searchTerm]);

  const selectedClassObj = classes.find((c) => c._id === selectedClass);

  const exportCsv = () => {
    if (attendanceRecords.length === 0) {
      toast.info("No attendance records to export");
      return;
    }

    const headers = ["#", "Student Name", "Username", "Status", "Date"];
    const rows = filteredRecords.map((record, index) => [
      index + 1,
      `"${record.student?.name || "N/A"}"`,
      `"${record.student?.username || "N/A"}"`,
      record.status,
      moment(record.date).format("YYYY-MM-DD"),
    ]);

    const csvContent = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    const labelSlug = (formatClassLabel(selectedClassObj) || "class").replace(/\s+/g, "_");
    link.download = `attendance_${labelSlug}_${selectedDate}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success("Attendance exported to CSV");
  };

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
      label: "Student Name",
      render: (row) => (
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            {row.student?.name || "Unknown Student"}
          </p>
          <p className="text-xs text-gray-500">{row.student?.username || "—"}</p>
        </div>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (row) => {
        const meta = STATUS_BADGE_MAP[row.status] || {
          label: row.status,
          className: "bg-gray-100 text-gray-700 border-gray-200",
        };
        return (
          <Badge variant="outline" className={meta.className}>
            {meta.label}
          </Badge>
        );
      },
    },
    {
      key: "updatedAt",
      label: "Recorded At",
      render: (row) => (
        <span className="text-xs text-gray-600">
          {moment(row.updatedAt || row.date).format("DD MMM YYYY, hh:mm A")}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        <CommonHeader
          title="View Attendance"
          description="Inspect class attendance logs by date, filter statuses, and export reports."
          elements={[
            attendanceRecords.length > 0 ? (
              <Button
                key="export-csv"
                variant="outline"
                size="sm"
                onClick={exportCsv}
              >
                <Download className="h-4 w-4" />
                Export CSV
              </Button>
            ) : (
              <div
                key="current-date"
                className="flex items-center gap-1.5 text-xs font-medium text-gray-600 bg-gray-50 px-2.5 py-1.5 rounded-md border border-gray-200"
              >
                <Calendar className="h-3.5 w-3.5 text-red-700" />
                <span>{moment(selectedDate).format("DD MMM YYYY")}</span>
              </div>
            ),
          ]}
        />

        <Card className="shadow-sm p-0 overflow-hidden border-gray-200">
          <CardHeader className="border-b border-gray-100 bg-gray-50 py-3.5 px-5">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Filter className="h-4 w-4 text-red-700" />
              Class, Date & Status Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-4">
                <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Select Class <span className="text-[var(--color-primary)]">*</span>
                </Label>
                <Select value={selectedClass} onValueChange={handleClassChange}>
                  <SelectTrigger className="border-gray-300 w-full">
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
                  Select Date <span className="text-[var(--color-primary)]">*</span>
                </Label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  max={maxDate}
                  className="border-gray-300"
                />
              </div>

              <div className="md:col-span-3">
                <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Search Student
                </Label>
                <div className="relative">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Name or username..."
                    className="pl-9 border-gray-300"
                    disabled={!hasSearched}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <Button
                  type="button"
                  variant="primary"
                  onClick={() => fetchAttendanceRecords(selectedClass, selectedDate)}
                  disabled={loading || !selectedClass || !selectedDate}
                  className="w-full"
                >
                  <Search className="h-4 w-4" />
                  {loading ? "Loading..." : "Search"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {attendanceRecords.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <p className="text-xs text-gray-500">Total Students</p>
                <p className="text-xl font-bold text-gray-900 mt-1 flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-gray-500" />
                  {stats.total}
                </p>
              </CardContent>
            </Card>
            <Card className="border-emerald-200 bg-emerald-50/40 shadow-sm">
              <CardContent className="p-4">
                <p className="text-xs text-emerald-700">Present</p>
                <p className="text-xl font-bold text-emerald-800 mt-1 flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4" />
                  {stats.present}
                </p>
              </CardContent>
            </Card>
            <Card className="border-amber-200 bg-amber-50/40 shadow-sm">
              <CardContent className="p-4">
                <p className="text-xs text-amber-700">Half Day</p>
                <p className="text-xl font-bold text-amber-800 mt-1 flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {stats.halfDay}
                </p>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50/40 shadow-sm">
              <CardContent className="p-4">
                <p className="text-xs text-blue-700">On Leave</p>
                <p className="text-xl font-bold text-blue-800 mt-1">{stats.leave}</p>
              </CardContent>
            </Card>
            <Card className="border-red-200 bg-red-50/40 shadow-sm">
              <CardContent className="p-4">
                <p className="text-xs text-red-700">Absent</p>
                <p className="text-xl font-bold text-red-800 mt-1 flex items-center gap-1.5">
                  <XCircle className="h-4 w-4" />
                  {stats.absent}
                </p>
              </CardContent>
            </Card>
            <Card className="border-gray-200 shadow-sm">
              <CardContent className="p-4">
                <p className="text-xs text-gray-500">Attendance Rate</p>
                <p className="text-xl font-bold text-gray-900 mt-1 flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4 text-red-700" />
                  {stats.rate}%
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {approvedLeaves.length > 0 && (
          <Card className="border-blue-200 bg-blue-50/50 shadow-sm">
            <CardContent className="p-4 text-sm text-blue-900">
              <span className="font-semibold">
                {approvedLeaves.length} approved leave(s)
              </span>{" "}
              for this class on {moment(selectedDate).format("DD MMM YYYY")}:{" "}
              {approvedLeaves
                .map((l) => l.applicantStudent?.name)
                .filter(Boolean)
                .join(", ")}
            </CardContent>
          </Card>
        )}

        {hasSearched ? (
          <DataTable
            title="Attendance Register"
            titleIcon={<Users className="h-4 w-4 text-[var(--color-primary)]" />}
            headerBadge={`${filteredRecords.length} Records`}
            headerActions={
              <div className="flex flex-wrap items-center gap-2">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-32 h-8 text-xs bg-white border-gray-200">
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="present">Present</SelectItem>
                    <SelectItem value="half_day">Half Day</SelectItem>
                    <SelectItem value="leave">On Leave</SelectItem>
                    <SelectItem value="absent">Absent</SelectItem>
                  </SelectContent>
                </Select>
                {(filterStatus !== "all" || searchTerm) && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      updateUrlSearchParams(setSearchParams, {
                        status: "",
                        q: "",
                      });
                    }}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                )}
              </div>
            }
            columns={columns}
            data={filteredRecords}
            isLoading={loading}
            emptyMessage="No attendance records found for the selected class and date"
          />
        ) : (
          <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
            <CardContent className="py-10 text-center space-y-2">
              <Users className="h-10 w-10 text-gray-300 mx-auto" />
              <h3 className="text-base font-semibold text-gray-900">
                Select Class and Date
              </h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">
                Choose a class and date above and click <strong>Search</strong>{" "}
                to view attendance records and statistics.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
