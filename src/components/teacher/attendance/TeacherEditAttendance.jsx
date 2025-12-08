/* eslint-disable react-hooks/exhaustive-deps */
// pages/teacher/attendance/TeacherEditAttendance.jsx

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
import {
  CheckCircle,
  Users,
  Save,
  Calendar,
  ArrowLeft,
  Search,
  X,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import {
  getAttendanceByClassAndDate,
  bulkUpdateAttendance,
} from "@/services/attendance.service";
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function TeacherEditAttendance() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [originalRecords, setOriginalRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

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
      }

      setAttendanceRecords(records);
      setOriginalRecords(JSON.parse(JSON.stringify(records)));
      setHasChanges(false);
    } catch (error) {
      console.error("Error fetching attendance records:", error);
      setAttendanceRecords([]);
      setOriginalRecords([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass && selectedDate) {
      fetchAttendanceRecords();
    } else {
      setAttendanceRecords([]);
      setOriginalRecords([]);
    }
  }, [selectedClass, selectedDate]);

  // Handle status change
  const handleStatusChange = (attendanceId, newStatus) => {
    setAttendanceRecords((prev) =>
      prev.map((record) =>
        record._id === attendanceId ? { ...record, status: newStatus } : record
      )
    );

    // Check if there are changes
    const hasModifications = attendanceRecords.some((record, index) => {
      if (record._id === attendanceId) {
        return newStatus !== originalRecords[index].status;
      }
      return record.status !== originalRecords[index].status;
    });

    setHasChanges(hasModifications);
  };

  // Submit updated attendance
  const handleSubmit = async () => {
    if (!hasChanges) {
      toast.info("No changes to save");
      return;
    }

    // Get only changed records
    const changedRecords = attendanceRecords
      .filter((record, index) => {
        return record.status !== originalRecords[index].status;
      })
      .map((record) => ({
        attendanceId: record._id,
        status: record.status,
      }));

    if (changedRecords.length === 0) {
      toast.info("No changes detected");
      return;
    }

    setSubmitting(true);
    try {
      await bulkUpdateAttendance(changedRecords);

      // Refresh the records
      await fetchAttendanceRecords();
      toast.success(`${changedRecords.length} attendance record(s) updated`);
    } catch (error) {
      console.error("Error updating attendance:", error);
    } finally {
      setSubmitting(false);
    }
  };

  // Reset changes
  const handleReset = () => {
    setAttendanceRecords(JSON.parse(JSON.stringify(originalRecords)));
    setHasChanges(false);
    toast.info("Changes reset");
  };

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
                  <h1 className="text-xl font-bold text-gray-900">
                    Edit Attendance
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Modify existing attendance records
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
        <Card className="shadow-sm p-0 pb-4">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 justify-between items-end gap-6">
              {/* Class Selection */}
              <div>
                <Label className="text-sm font-medium text-gray-700 mb-2 block">
                  Select Class <span className="text-red-700">*</span>
                </Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="border-gray-300 w-full">
                    <SelectValue placeholder="Choose a class" />
                  </SelectTrigger>
                  <SelectContent className={"w-full"}>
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
              {selectedClass && selectedDate && (
                  <Button
                    onClick={fetchAttendanceRecords}
                    className="bg-red-700 hover:bg-red-800"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                        Loading...
                      </>
                    ) : (
                      <>
                        <Search className="h-4 w-4" />
                        Fetch Attendance
                      </>
                    )}
                  </Button>
              )}
            </div>
          </CardContent>

          {hasChanges && (
            <div className="mx-6 mb-4 p-3 bg-yellow-50 border border-yellow-300 rounded-lg flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-yellow-800 font-medium">
                You have unsaved changes
              </span>
            </div>
          )}
        </Card>

        {/* Attendance Table */}
        {selectedClass && selectedDate && (
          <Card className="shadow-sm p-0 pb-6 overflow-hidden">
            <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-700" />
                  Attendance Records ({attendanceRecords.length})
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              {loading ? (
                <LoadingComponent />
              ) : attendanceRecords.length > 0 ? (
                <>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead className="font-semibold">
                            Student Name
                          </TableHead>
                          <TableHead className="font-semibold sm:table-cell hidden">
                            Username
                          </TableHead>
                          <TableHead className="font-semibold text-center">
                            Current Status
                          </TableHead>
                          <TableHead className="font-semibold text-center">
                            Update Status
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {attendanceRecords.map((record) => (
                          <TableRow
                            key={record._id}
                            className="hover:bg-gray-50"
                          >
                            <TableCell className="font-medium">
                              {record.student?.name || "N/A"}
                            </TableCell>
                            <TableCell className="hidden sm:table-cell">
                              {record.student?.username || "N/A"}
                            </TableCell>
                            <TableCell className="text-center">
                              <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                  record.status === "present"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {record.status === "present"
                                  ? "Present"
                                  : "Absent"}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-3">
                                {/* Present Button */}
                                <label
                                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all ${
                                    record.status === "present"
                                      ? "bg-green-50 border-green-500 text-green-700"
                                      : "border-gray-300 text-gray-600 hover:border-green-300"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`attendance-${record._id}`}
                                    value="present"
                                    checked={record.status === "present"}
                                    onChange={() =>
                                      handleStatusChange(record._id, "present")
                                    }
                                    className="hidden"
                                  />
                                  <CheckCircle
                                    className={`h-4 w-4 ${
                                      record.status === "present"
                                        ? "text-green-600"
                                        : "text-gray-400"
                                    }`}
                                  />
                                  <span className="font-medium hidden md:inline-block text-sm">
                                    Present
                                  </span>
                                </label>

                                {/* Absent Button */}
                                <label
                                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all ${
                                    record.status === "absent"
                                      ? "bg-red-50 border-red-500 text-red-700"
                                      : "border-gray-300 text-gray-600 hover:border-red-300"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`attendance-${record._id}`}
                                    value="absent"
                                    checked={record.status === "absent"}
                                    onChange={() =>
                                      handleStatusChange(record._id, "absent")
                                    }
                                    className="hidden"
                                  />
                                  <X
                                    className={`h-4 w-4 ${
                                      record.status === "absent"
                                        ? "text-red-600"
                                        : "text-gray-400"
                                    }`}
                                  />
                                  <span className="font-medium hidden md:inline-block text-sm">
                                    Absent
                                  </span>
                                </label>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex justify-end gap-3">
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      disabled={!hasChanges || submitting}
                    >
                      Reset Changes
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={!hasChanges || submitting}
                      className="bg-red-700 hover:bg-red-800"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Updating...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 text-lg font-medium">
                    No attendance records found
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Please select a different class or date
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
