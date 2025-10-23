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
  UserCheck,
  Users,
  Save,
  Calendar,
  CheckCheckIcon,
  CrossIcon,
  X,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import { markAttendance } from "@/services/attendance.service";
import { checkAttendance } from "../../../services/attendance.service";
import { useNavigate } from "react-router-dom";

export default function TeacherMarkAttendance() {
  const [classes, setClasses] = useState([]);
  const [attendanceTaken, setAttendanceTaken] = useState(false);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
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
      toast.error("Failed to fetch classes");
    } finally {
      setLoading(false);
    }
  };

  // const checkAttendanceData = async (classId) => {
  //   try {
  //     setLoading(true);
  //     const isAttendanceTaken = await checkAttendance(classId);
  //     setAttendanceTaken(isAttendanceTaken);
  //     console.log(attendanceTaken);
  //   } catch (error) {
  //     console.error("Error Checking attendance:", error);
  //     toast.error("Failed to check attendance");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // const fetchStudents = async () => {
  //   try {
  //     setLoading(true);
  //     const data = await getStudentsByClass(selectedClass);
  //     setStudents(data || []);

  //     // Initialize attendance data with "present" as default
  //     const initialAttendance = (data || []).map((student) => ({
  //       student: student._id,
  //       status: "present",
  //       date: new Date().toISOString(),
  //       class: selectedClass,
  //     }));
  //     setAttendanceData(initialAttendance);
  //   } catch (error) {
  //     console.error("Error fetching students:", error);
  //     toast.error("Failed to fetch students");
  //     setStudents([]);
  //     setAttendanceData([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const checkAttendanceAndFetchStudents = async (classId) => {
    setLoading(true);
    try {
      const isAttendanceTaken = await checkAttendance(classId);
      console.log("ATTENDANCE TAKEN: ", isAttendanceTaken);
      if (!isAttendanceTaken) {
        const fetchedStudents = await getStudentsByClass(classId);
        console.log("STUDENTS: ", fetchedStudents);
        setStudents(fetchedStudents);
        const initialAttendance = (fetchedStudents || []).map((student) => ({
          student: student._id,
          status: "present",
          date: new Date().toISOString(),
          class: selectedClass,
        }));
        setAttendanceTaken(isAttendanceTaken);
        setAttendanceData(initialAttendance);
      } else {
        setAttendanceTaken(true);
      }
    } catch (error) {
      console.error("Error fetching students:", error);
      toast.error("Failed to fetch students");
      setStudents([]);
      setAttendanceData([]);
      console.log(error);
      console.error("Error Checking attendance:", error);
      toast.error("Failed to check attendance");
    } finally {
      setLoading(false);
    }
  };

  // Fetch all classes
  useEffect(() => {
    fetchClasses();
  }, []);

  // Fetch students when class changes
  useEffect(() => {
    if (!selectedClass) {
      setStudents([]);
      setAttendanceData([]);
      return;
    }
    checkAttendanceAndFetchStudents(selectedClass);
  }, [selectedClass]);

  // Handle attendance status change
  const handleStatusChange = (studentId, status) => {
    setAttendanceData((prev) =>
      prev.map((item) =>
        item.student === studentId
          ? { ...item, status, date: new Date(), class: selectedClass }
          : item
      )
    );
  };

  // Submit attendance
  const handleSubmit = async () => {
    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (attendanceData.length === 0) {
      toast.error("No students to mark attendance");
      return;
    }
    console.log(attendanceData);

    setSubmitting(true);
    try {
      // Create an array of promises for each attendance record
      const promises = attendanceData.map((record) => markAttendance(record));

      // Execute all promises
      await Promise.all(promises);

      toast.success("Attendance marked successfully!");

      // Reset form
      setSelectedClass("");
      setStudents([]);
      setAttendanceData([]);
    } catch (error) {
      console.error("Error marking attendance:", error);
      toast.error("Failed to mark attendance");
    } finally {
      setSubmitting(false);
    }
  };

  // Get current status for a student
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 pt-6 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="bg-red-700 rounded-lg h-10 w-10 flex items-center justify-center"
                  onClick={() => navigate(-1)}
                >
                  <ArrowLeft className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    Attendance
                  </CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    Mark student attendance
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs text-gray-600">
                <Calendar className="h-4 w-4" />
                {currentDate}
              </div>
            </div>
          </CardHeader>
        </Card>

        {!classes || classes?.length === 0 ? (
          <div className="flex items-center gap-2 py-3 bg-red-50 border border-red-500 rounded-xl px-5">
            <CrossIcon className="h-4 w-4" />
            You are attendee of 0 classes
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 py-3 bg-green-50 border border-green-500 rounded-xl px-5">
              <CheckCheckIcon className="h-4 w-4" />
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
              <p className="px-6">
                <b className="text-red-700 underline">IMPORTANT:</b>{" "}
                <i className="text-gray-600">
                  Attendance for a class can be marked only once per day and
                  cannot be altered later to maintain integrity and avoid bias.
                  Please verify all entries before confirming.
                </i>
              </p>
            </Card>
          </>
        )}

        {/* Students Table */}
        {selectedClass && (
          <Card className="shadow-sm p-0 pb-6 overflow-hidden">
            <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-700" />
                  Students ({students.length})
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-700"></div>
                  <span className="ml-3 text-gray-600">
                    Loading students...
                  </span>
                </div>
              ) : students.length > 0 && !attendanceTaken ? (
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
                          <TableHead className="font-semibold sm:table-cell hidden">
                            Class
                          </TableHead>
                          <TableHead className="font-semibold text-center">
                            Attendance Status
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {students.map((student) => (
                          <TableRow
                            key={student._id}
                            className="hover:bg-gray-50"
                          >
                            <TableCell className="font-medium">
                              {student.name}
                            </TableCell>
                            <TableCell className={"hidden sm:table-cell"}>
                              {student.username || "N/A"}
                            </TableCell>
                            <TableCell className={"hidden sm:table-cell"}>
                              {student.studentClass?.className || "N/A"}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center justify-center gap-3">
                                {/* Present Radio Button */}
                                <label
                                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all ${
                                    getStudentStatus(student._id) === "present"
                                      ? "bg-green-50 border-green-500 text-green-700"
                                      : "border-gray-300 text-gray-600 hover:border-green-300"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`attendance-${student._id}`}
                                    value="present"
                                    checked={
                                      getStudentStatus(student._id) ===
                                      "present"
                                    }
                                    onChange={() =>
                                      handleStatusChange(student._id, "present")
                                    }
                                    className="hidden"
                                  />
                                  <CheckCircle
                                    className={`h-4 w-4 ${
                                      getStudentStatus(student._id) ===
                                      "present"
                                        ? "text-green-600"
                                        : "text-gray-400"
                                    }`}
                                  />
                                  <span className="font-medium text-sm">
                                    P
                                    <span className="hidden sm:inline">
                                      resent
                                    </span>
                                  </span>
                                </label>

                                {/* Absent Radio Button */}
                                <label
                                  className={`flex items-center gap-2 px-4 py-2 rounded-lg border-2 cursor-pointer transition-all ${
                                    getStudentStatus(student._id) === "absent"
                                      ? "bg-red-50 border-red-500 text-red-700"
                                      : "border-gray-300 text-gray-600 hover:border-red-300"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name={`attendance-${student._id}`}
                                    value="absent"
                                    checked={
                                      getStudentStatus(student._id) === "absent"
                                    }
                                    onChange={() =>
                                      handleStatusChange(student._id, "absent")
                                    }
                                    className="hidden"
                                  />
                                  <X
                                    className={`h-4 w-4 ${
                                      getStudentStatus(student._id) === "absent"
                                        ? "border-red-600 text-red-600"
                                        : "border-gray-400"
                                    }`}
                                  />
                                  <span className="font-medium text-sm">
                                    A
                                    <span className="hidden sm:inline">
                                      bsent
                                    </span>
                                  </span>
                                </label>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Submit Button */}
                  <div className="mt-6 flex justify-end">
                    <Button
                      onClick={handleSubmit}
                      disabled={submitting || students.length === 0}
                      className="bg-red-700 hover:bg-red-800"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Submit Attendance
                        </>
                      )}
                    </Button>
                  </div>
                </>
              ) : attendanceTaken ? (
                <div className="text-center py-8 text-gray-500 bg-red-50 border border-red-700 rounded-xl">
                  Attendance already taken today for this class
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No student found in this class
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
