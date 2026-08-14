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
import DataTable from "@/components/common/DataTable";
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
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import {
  getAttendanceByClassAndDate,
  bulkUpdateAttendance,
} from "@/services/attendance.service";
import { useNavigate } from "react-router-dom";

export default function TeacherEditAttendance() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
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
      const res = await getAttendanceByClassAndDate(
        selectedClass,
        selectedDate
      );

      const records = res?.data || res || [];
      const leaveList = res?.approvedLeaves || [];

      if (records.length === 0) {
        toast.info("No attendance records found for this date");
      }

      setApprovedLeaves(leaveList);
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

  const handleStatusChange = (attendanceId, newStatus) => {
    setAttendanceRecords((prev) =>
      prev.map((record) =>
        record._id === attendanceId ? { ...record, status: newStatus } : record
      )
    );

    const hasModifications = attendanceRecords.some((record, index) => {
      if (record._id === attendanceId) {
        return newStatus !== originalRecords[index].status;
      }
      return record.status !== originalRecords[index].status;
    });

    setHasChanges(hasModifications);
  };

  const handleSubmit = async () => {
    if (!hasChanges) {
      toast.info("No changes to save");
      return;
    }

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
      await fetchAttendanceRecords();
      toast.success(`${changedRecords.length} attendance record(s) updated`);
    } catch (error) {
      console.error("Error updating attendance:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setAttendanceRecords(JSON.parse(JSON.stringify(originalRecords)));
    setHasChanges(false);
    toast.info("Changes reset");
  };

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
                    Edit Attendance
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Modify existing attendance records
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
        <Card className="shadow-sm p-0 pb-4">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 justify-between items-end gap-6">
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
          <div className="space-y-4">
            <DataTable
              title="Attendance Records"
              titleIcon={<Users className="h-4 w-4 text-red-700" />}
              headerBadge={`${attendanceRecords.length} Students`}
              headerActions={
                attendanceRecords.length > 0 ? (
                  <div className="flex items-center gap-2">
                    <Button
                      onClick={handleReset}
                      variant="outline"
                      size="sm"
                      disabled={!hasChanges || submitting}
                      className="h-8 text-xs border-gray-200"
                    >
                      Reset
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={!hasChanges || submitting}
                      size="sm"
                      className="bg-red-700 hover:bg-red-800 text-xs h-8 font-semibold"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-3.5 w-3.5 mr-1" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>
                ) : null
              }
              columns={[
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
                        <span className="font-bold text-sm text-gray-900">
                          {record.student?.name || "N/A"}
                        </span>
                        {studentLeave && (
                          <div className="block">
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
                  key: "updateStatus",
                  label: "Attendance Status",
                  headerClassName: "text-center",
                  className: "text-center",
                  render: (record) => (
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {/* Present */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer transition-all text-xs ${
                          record.status === "present"
                            ? "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold"
                            : "border-gray-200 text-gray-600 hover:border-emerald-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${record._id}`}
                          value="present"
                          checked={record.status === "present"}
                          onChange={() => handleStatusChange(record._id, "present")}
                          className="hidden"
                        />
                        <CheckCircle
                          className={`h-3.5 w-3.5 ${
                            record.status === "present" ? "text-emerald-600" : "text-gray-400"
                          }`}
                        />
                        <span>Present</span>
                      </label>

                      {/* Absent */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer transition-all text-xs ${
                          record.status === "absent"
                            ? "bg-red-50 border-red-500 text-red-800 font-bold"
                            : "border-gray-200 text-gray-600 hover:border-red-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${record._id}`}
                          value="absent"
                          checked={record.status === "absent"}
                          onChange={() => handleStatusChange(record._id, "absent")}
                          className="hidden"
                        />
                        <X
                          className={`h-3.5 w-3.5 ${
                            record.status === "absent" ? "text-red-600" : "text-gray-400"
                          }`}
                        />
                        <span>Absent</span>
                      </label>

                      {/* On Leave */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer transition-all text-xs ${
                          record.status === "leave"
                            ? "bg-amber-50 border-amber-500 text-amber-900 font-bold"
                            : "border-gray-200 text-gray-600 hover:border-amber-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${record._id}`}
                          value="leave"
                          checked={record.status === "leave"}
                          onChange={() => handleStatusChange(record._id, "leave")}
                          className="hidden"
                        />
                        <Calendar
                          className={`h-3.5 w-3.5 ${
                            record.status === "leave" ? "text-amber-600" : "text-gray-400"
                          }`}
                        />
                        <span>On Leave</span>
                      </label>

                      {/* Half Day */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border cursor-pointer transition-all text-xs ${
                          record.status === "half_day"
                            ? "bg-purple-50 border-purple-500 text-purple-900 font-bold"
                            : "border-gray-200 text-gray-600 hover:border-purple-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${record._id}`}
                          value="half_day"
                          checked={record.status === "half_day"}
                          onChange={() => handleStatusChange(record._id, "half_day")}
                          className="hidden"
                        />
                        <Clock
                          className={`h-3.5 w-3.5 ${
                            record.status === "half_day" ? "text-purple-600" : "text-gray-400"
                          }`}
                        />
                        <span>Half Day</span>
                      </label>
                    </div>
                  ),
                },
              ]}
              data={attendanceRecords}
              isLoading={loading}
              emptyMessage="No attendance records found for this date. Please select a different class or date."
              emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
              itemsPerPage={15}
              cardWrapper={true}
            />
          </div>
        )}
      </div>
    </div>
  );
}
