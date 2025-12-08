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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  Eye,
  Filter,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import { getAttendanceByClassAndDate } from "@/services/attendance.service";
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function TeacherSeeAttendance() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all"); // all, present, absent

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
      const records = await getAttendanceByClassAndDate(
        selectedClass,
        selectedDate
      );

      if (records.length === 0) {
        toast.info("No attendance records found for this date");
      } else {
        toast.success(`Found ${records.length} attendance records`);
      }

      setAttendanceRecords(records);
    } catch (error) {
      console.error("Error fetching attendance records:", error);
      setAttendanceRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Calculate statistics
  const statistics = {
    total: attendanceRecords.length,
    present: attendanceRecords.filter((r) => r.status === "present").length,
    absent: attendanceRecords.filter((r) => r.status === "absent").length,
    presentPercentage:
      attendanceRecords.length > 0
        ? (
            (attendanceRecords.filter((r) => r.status === "present").length /
              attendanceRecords.length) *
            100
          ).toFixed(1)
        : 0,
  };

  // Filter records based on status
  const filteredRecords =
    filterStatus === "all"
      ? attendanceRecords
      : attendanceRecords.filter((r) => r.status === filterStatus);

  // Get today's date in YYYY-MM-DD format
  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  // Get max date (today)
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

  // Export to CSV
  const exportToCSV = () => {
    if (attendanceRecords.length === 0) {
      toast.error("No data to export");
      return;
    }
    
    const headers = ["Student Name", "Username", "Status"];
    const rows = attendanceRecords.map((record) => [
      record.student?.name || "N/A",
      record.student?.username || "N/A",
      record.status === "present" ? "Present" : "Absent",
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">

        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    View Attendance
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    View attendance records by class and date
                  </p>
                </div>
              </div>
              <div className="flex items-center mt-2 justify-start md:justify-between gap-2 text-xs text-gray-600">
                <Calendar className="h-4 w-4" />
                {currentDate}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
            <CardTitle className="text-lg flex items-center gap-2">
              <Filter className="h-5 w-5 text-red-700" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Class Selection */}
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

              {/* Date Selection */}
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

              {/* Search Button */}
              <div className="flex items-end">
                <Button
                  onClick={fetchAttendanceRecords}
                  className="w-full bg-red-700 hover:bg-red-800"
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Total Students */}
            <Card className="shadow-sm border-t-4 border-t-blue-500">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Total Students
                    </p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {statistics.total}
                    </p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Present */}
            <Card className="shadow-sm border-t-4 border-t-green-500">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Present</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">
                      {statistics.present}
                    </p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-full">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Absent */}
            <Card className="shadow-sm border-t-4 border-t-red-500">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Absent</p>
                    <p className="text-3xl font-bold text-red-600 mt-1">
                      {statistics.absent}
                    </p>
                  </div>
                  <div className="bg-red-100 p-3 rounded-full">
                    <XCircle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Attendance Percentage */}
            <Card className="shadow-sm border-t-4 border-t-purple-500">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Attendance %
                    </p>
                    <p className="text-3xl font-bold text-purple-600 mt-1">
                      {statistics.presentPercentage}%
                    </p>
                  </div>
                  <div className="bg-purple-100 p-3 rounded-full">
                    <BarChart3 className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Attendance Table */}
        {selectedClass && selectedDate && (
          <Card className="shadow-sm p-0 overflow-hidden">
            <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-700" />
                  Attendance Records
                  {attendanceRecords.length > 0 && (
                    <Badge variant="secondary" className="ml-2">
                      {filteredRecords.length} of {attendanceRecords.length}
                    </Badge>
                  )}
                </CardTitle>

                {attendanceRecords.length > 0 && (
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Status Filter */}
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="present">Present Only</SelectItem>
                        <SelectItem value="absent">Absent Only</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Export Button */}
                    <Button
                      onClick={exportToCSV}
                      variant="outline"
                      size="sm"
                      className="border-gray-300"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export CSV
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              {loading ? (
                <div className="py-12">
                  <LoadingComponent />
                </div>
              ) : filteredRecords.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="font-semibold w-[50px]">
                          #
                        </TableHead>
                        <TableHead className="font-semibold">
                          Student Name
                        </TableHead>
                        <TableHead className="font-semibold sm:table-cell hidden">
                          Username
                        </TableHead>
                        <TableHead className="font-semibold text-center">
                          Status
                        </TableHead>
                        <TableHead className="font-semibold text-center sm:table-cell hidden">
                          Time Marked
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredRecords.map((record, index) => (
                        <TableRow
                          key={record._id}
                          className="hover:bg-gray-50"
                        >
                          <TableCell className="font-medium text-gray-500">
                            {index + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                                {record.student?.name?.charAt(0)?.toUpperCase() ||
                                  "?"}
                              </div>
                              {record.student?.name || "N/A"}
                            </div>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell text-gray-600">
                            {record.student?.username || "N/A"}
                          </TableCell>
                          <TableCell className="text-center">
                            {record.status === "present" ? (
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Present
                              </Badge>
                            ) : (
                              <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                                <XCircle className="h-3 w-3 mr-1" />
                                Absent
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-center hidden sm:table-cell text-gray-600 text-sm">
                            {new Date(record.date).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : attendanceRecords.length > 0 && filteredRecords.length === 0 ? (
                <div className="text-center py-12">
                  <Filter className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 text-lg font-medium">
                    No records match the filter
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Try changing the status filter
                  </p>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 text-lg font-medium">
                    No attendance records found
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Select a class and date to view attendance
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
