/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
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
  CheckCheckIcon,
  CrossIcon,
  X,
  ArrowLeft,
  Clock,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import { markAttendance, getAttendanceByClassAndDate, checkAttendance } from "@/services/attendance.service";
import { useNavigate } from "react-router-dom";
import moment from "moment";

export default function TeacherMarkAttendance() {
  const [classes, setClasses] = useState([]);
  const [attendanceTaken, setAttendanceTaken] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [approvedLeaves, setApprovedLeaves] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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

  const findStudentLeave = (studentId, leaveList) => {
    if (!studentId || !leaveList || !leaveList.length) return null;
    const targetId = String(studentId._id || studentId);
    return leaveList.find((l) => {
      if (!l.applicantStudent) return false;
      const applicantId = String(l.applicantStudent._id || l.applicantStudent);
      return applicantId === targetId;
    });
  };

  const checkAttendanceAndFetchStudents = async (classId) => {
    setLoading(true);
    try {
      const isAttendanceTaken = await checkAttendance(classId);
      setAttendanceTaken(isAttendanceTaken);

      const fetchedStudents = await getStudentsByClass(classId);
      setStudents(fetchedStudents || []);

      let leaveList = [];
      let existingAttendance = [];
      const todayStr = moment().format("YYYY-MM-DD");
      try {
        const attendanceRes = await getAttendanceByClassAndDate(
          classId,
          todayStr
        );
        leaveList = attendanceRes?.approvedLeaves || [];
        existingAttendance = attendanceRes?.data || [];
      } catch (e) {
        console.error("Error fetching approved leaves or existing attendance:", e);
      }
      setApprovedLeaves(leaveList);

      const initialAttendance = (fetchedStudents || []).map((student) => {
        const sId = String(student._id || student);
        const existingRecord = existingAttendance.find(
          (rec) => String(rec.student?._id || rec.student) === sId
        );
        const hasLeave = findStudentLeave(student._id, leaveList);

        let defaultStatus = "present";
        if (existingRecord) {
          defaultStatus = existingRecord.status;
        } else if (hasLeave) {
          defaultStatus = hasLeave.leaveCategory === "half_day" ? "half_day" : "leave";
        }

        return {
          student: student._id,
          status: defaultStatus,
          date: todayStr,
          class: classId,
        };
      });

      setAttendanceData(initialAttendance);
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
      setAttendanceData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (!selectedClass) {
      setStudents([]);
      setAttendanceData([]);
      return;
    }
    checkAttendanceAndFetchStudents(selectedClass);
  }, [selectedClass]);

  const handleStatusChange = (studentId, status) => {
    setAttendanceData((prev) =>
      prev.map((item) =>
        item.student === studentId
          ? { ...item, status, date: new Date(), class: selectedClass }
          : item
      )
    );
  };

  const handleSubmit = async () => {
    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (attendanceData.length === 0) {
      toast.error("No students to mark attendance");
      return;
    }

    setSubmitting(true);
    try {
      const promises = attendanceData.map((record) => markAttendance(record));
      await Promise.all(promises);
      toast.success("Attendance saved successfully");
      setAttendanceTaken(true);
    } catch (error) {
      console.error("Error marking attendance:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const getStudentStatus = (studentId) => {
    const record = attendanceData.find((item) => item.student === studentId);
    return record?.status || "present";
  };

  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const navigate = useNavigate();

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
                    Attendance
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Mark student attendance & view active student leaves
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

        {!classes || classes?.length === 0 ? (
          <div className="flex items-center gap-2 py-3 bg-red-50 border border-red-500 rounded-xl px-5">
            <CrossIcon className="h-4 w-4 text-red-700" />
            You are attendee of 0 classes
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 py-3 bg-green-50 border border-green-500 rounded-xl px-5 text-sm font-semibold text-green-900">
              <CheckCheckIcon className="h-4 w-4 text-green-600" />
              You are attendee of {classes?.length} class(es)
            </div>
            <Card className="shadow-sm p-0 pb-4">
              <CardContent className="pt-6">
                <div className="max-w-md">
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">
                    Select Class <span className="text-red-700">*</span>
                  </Label>
                  <Select
                    value={selectedClass}
                    onValueChange={setSelectedClass}
                  >
                    <SelectTrigger className="border-gray-300">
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
              </CardContent>
            </Card>
          </>
        )}

        {/* Attendance Taken Notice */}
        {selectedClass && attendanceTaken && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-2 text-blue-900 text-sm font-semibold">
              <CheckCircle className="h-4 w-4 text-blue-600" />
              Attendance has already been marked for this class today.
            </div>
            <Button
              onClick={() => navigate("/teacher/attendance/edit-attendance")}
              variant="outline"
              size="sm"
              className="text-xs border-blue-300 text-blue-800 hover:bg-blue-100 font-semibold"
            >
              Go to Edit Attendance
            </Button>
          </div>
        )}

        {/* Students Table - Only visible if attendance has NOT been taken today */}
        {selectedClass && !attendanceTaken && (
          <DataTable
            title="Students List & Attendance"
            titleIcon={<Users className="h-4 w-4 text-red-700" />}
            headerBadge={`${students.length} Students`}
            headerActions={
              students.length > 0 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={submitting}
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
                      Submit Attendance
                    </>
                  )}
                </Button>
              ) : null
            }
            columns={[
              {
                key: "studentName",
                label: "Student Name",
                render: (student) => {
                  const studentLeave = findStudentLeave(student._id, approvedLeaves);
                  return (
                    <div className="space-y-1 py-1">
                      <p className="font-bold text-sm text-gray-900">{student.name}</p>
                      {studentLeave ? (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                          <Calendar className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                          <span>
                            {studentLeave.leaveCategory === "half_day"
                              ? `Approved Half-Day (${studentLeave.halfDayTiming?.from || "AM"} - ${studentLeave.halfDayTiming?.to || "PM"})`
                              : `On Approved Leave ("${studentLeave.subject}")`}
                          </span>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400">No active leave</p>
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
                render: (student) => student.username || "N/A",
              },
              {
                key: "class",
                label: "Class",
                headerClassName: "hidden sm:table-cell",
                className: "hidden sm:table-cell text-xs text-gray-700 font-medium",
                render: (student) => student.studentClass?.className || "N/A",
              },
              {
                key: "attendanceStatus",
                label: "Attendance Status",
                headerClassName: "text-center",
                className: "text-center",
                render: (student) => {
                  const status = getStudentStatus(student._id);
                  return (
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {/* Present */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer transition-all text-xs ${
                          status === "present"
                            ? "bg-emerald-50 border-emerald-500 text-emerald-800 font-bold shadow-xs"
                            : "border-gray-200 text-gray-600 hover:border-emerald-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${student._id}`}
                          value="present"
                          checked={status === "present"}
                          onChange={() => handleStatusChange(student._id, "present")}
                          className="hidden"
                        />
                        <CheckCircle
                          className={`h-3.5 w-3.5 ${
                            status === "present" ? "text-emerald-600" : "text-gray-400"
                          }`}
                        />
                        <span>Present</span>
                      </label>

                      {/* Absent */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer transition-all text-xs ${
                          status === "absent"
                            ? "bg-red-50 border-red-500 text-red-800 font-bold shadow-xs"
                            : "border-gray-200 text-gray-600 hover:border-red-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${student._id}`}
                          value="absent"
                          checked={status === "absent"}
                          onChange={() => handleStatusChange(student._id, "absent")}
                          className="hidden"
                        />
                        <X
                          className={`h-3.5 w-3.5 ${
                            status === "absent" ? "text-red-600" : "text-gray-400"
                          }`}
                        />
                        <span>Absent</span>
                      </label>

                      {/* On Leave */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer transition-all text-xs ${
                          status === "leave"
                            ? "bg-amber-100 border-amber-500 text-amber-900 font-bold shadow-xs"
                            : "border-gray-200 text-gray-600 hover:border-amber-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${student._id}`}
                          value="leave"
                          checked={status === "leave"}
                          onChange={() => handleStatusChange(student._id, "leave")}
                          className="hidden"
                        />
                        <Calendar
                          className={`h-3.5 w-3.5 ${
                            status === "leave" ? "text-amber-700" : "text-gray-400"
                          }`}
                        />
                        <span>On Leave</span>
                      </label>

                      {/* Half Day */}
                      <label
                        className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border cursor-pointer transition-all text-xs ${
                          status === "half_day"
                            ? "bg-purple-100 border-purple-500 text-purple-900 font-bold shadow-xs"
                            : "border-gray-200 text-gray-600 hover:border-purple-300"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`attendance-${student._id}`}
                          value="half_day"
                          checked={status === "half_day"}
                          onChange={() => handleStatusChange(student._id, "half_day")}
                          className="hidden"
                        />
                        <Clock
                          className={`h-3.5 w-3.5 ${
                            status === "half_day" ? "text-purple-700" : "text-gray-400"
                          }`}
                        />
                        <span>Half Day</span>
                      </label>
                    </div>
                  );
                },
              },
            ]}
            data={students}
            isLoading={loading}
            emptyMessage="No students found in this class."
            emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            itemsPerPage={15}
            cardWrapper={true}
          />
        )}
      </div>
    </div>
  );
}
