import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Download,
  FileText,
  CalendarCheck,
  Loader2,
  Users,
  UserCheck,
} from "lucide-react";
import { toast } from "sonner";
import {
  downloadClassAttendanceReport,
  downloadStudentAttendanceReport,
} from "@/services/report.service";
import { getAllClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";

export default function AdminAttendancesReport() {
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);
  const [reportType, setReportType] = useState("class");
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass && reportType === "student") {
      fetchStudents(selectedClass);
    }
  }, [selectedClass, reportType]);

  const fetchClasses = async () => {
    try {
      setLoadingClasses(true);
      const response = await getAllClasses();
      setClasses(response || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
      toast.error("Failed to load classes");
    } finally {
      setLoadingClasses(false);
    }
  };

  const fetchStudents = async (classId) => {
    try {
      setLoadingStudents(true);
      const response = await getStudentsByClass(classId);
      setStudents(response || []);
    } catch (error) {
      console.error("Error fetching students:", error);
      toast.error("Failed to load students");
    } finally {
      setLoadingStudents(false);
    }
  };

  const handleDownloadReport = async () => {
    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (reportType === "student" && !selectedStudent) {
      toast.error("Please select a student");
      return;
    }

    try {
      setDownloading(true);

      if (reportType === "class") {
        await downloadClassAttendanceReport(selectedClass, startDate, endDate);
        toast.success("Class attendance report downloaded successfully!");
      } else {
        await downloadStudentAttendanceReport(
          selectedStudent,
          startDate,
          endDate
        );
        toast.success("Student attendance report downloaded successfully!");
      }
    } catch (error) {
      console.error("Error downloading report:", error);
      toast.error(
        error.response?.data?.message || "Failed to download report"
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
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
                  <h1 className="text-2xl font-bold text-gray-900">
                    Attendance Reports
                  </h1>
                  <p className="text-xs text-gray-500">
                    Download comprehensive attendance records with charts and statistics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {/* Info Banner */}
          <div className="mb-8 flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <FileText className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">
                About Attendance Reports
              </h3>
              <p className="text-sm text-blue-700">
                Generate detailed Excel reports with attendance records, analytics charts, 
                and comprehensive statistics for classes or individual students.
              </p>
            </div>
          </div>

          {/* Report Type Selection */}
          <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
            <label className="block text-sm font-semibold text-gray-900 mb-3">
              📊 Select Report Type
            </label>
            <div className="flex flex-col sm:flex-row gap-4">
              <label className="flex-1 flex items-center p-4 cursor-pointer group border-2 rounded-lg transition-all hover:border-red-700 hover:bg-red-50"
                style={{
                  borderColor: reportType === "class" ? "#b91c1c" : "#e5e7eb",
                  backgroundColor: reportType === "class" ? "#fef2f2" : "white",
                }}
              >
                <input
                  type="radio"
                  name="reportType"
                  value="class"
                  checked={reportType === "class"}
                  onChange={(e) => {
                    setReportType(e.target.value);
                    setSelectedStudent("");
                    setStudents([]);
                  }}
                  className="mr-3 h-4 w-4 text-red-700 focus:ring-red-700"
                />
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-red-700" />
                  <div>
                    <span className="font-medium text-gray-900 block">
                      Class Attendance Report
                    </span>
                    <span className="text-xs text-gray-600">
                      All students with statistics & charts
                    </span>
                  </div>
                </div>
              </label>

              <label className="flex-1 flex items-center p-4 cursor-pointer group border-2 rounded-lg transition-all hover:border-red-700 hover:bg-red-50"
                style={{
                  borderColor: reportType === "student" ? "#b91c1c" : "#e5e7eb",
                  backgroundColor: reportType === "student" ? "#fef2f2" : "white",
                }}
              >
                <input
                  type="radio"
                  name="reportType"
                  value="student"
                  checked={reportType === "student"}
                  onChange={(e) => {
                    setReportType(e.target.value);
                  }}
                  className="mr-3 h-4 w-4 text-red-700 focus:ring-red-700"
                />
                <div className="flex items-center gap-3">
                  <UserCheck className="h-6 w-6 text-red-700" />
                  <div>
                    <span className="font-medium text-gray-900 block">
                      Student Attendance Report
                    </span>
                    <span className="text-xs text-gray-600">
                      Individual student detailed records
                    </span>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Selection Section */}
          <div className="space-y-4 mb-6">
            {/* Class Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Class <span className="text-red-600">*</span>
              </label>
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSelectedStudent("");
                  setStudents([]);
                }}
                disabled={loadingClasses}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-red-700 disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">-- Select Class --</option>
                {classes.map((cls) => (
                  <option key={cls._id} value={cls._id}>
                    {cls.className}
                  </option>
                ))}
              </select>
            </div>

            {/* Student Selection (Only for Student Report) */}
            {reportType === "student" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Student <span className="text-red-600">*</span>
                </label>
                <select
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  disabled={!selectedClass || loadingStudents}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-red-700 disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">
                    {loadingStudents
                      ? "Loading students..."
                      : !selectedClass
                      ? "Please select a class first"
                      : "-- Select Student --"}
                  </option>
                  {students.map((student) => (
                    <option key={student._id} value={student._id}>
                      {student.name} ({student.admissionNumber})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Date Range (Optional) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date (Optional)
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-red-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date (Optional)
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-700 focus:border-red-700"
                />
              </div>
            </div>
          </div>

          {/* Download Button */}
          <Button
            onClick={handleDownloadReport}
            disabled={
              downloading ||
              !selectedClass ||
              (reportType === "student" && !selectedStudent)
            }
            className="w-full bg-red-700 hover:bg-red-800 text-white px-8 py-4 h-auto text-base font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {downloading ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Generating Report...
              </>
            ) : (
              <>
                <Download className="h-5 w-5 mr-2" />
                Download {reportType === "class" ? "Class" : "Student"} Report
              </>
            )}
          </Button>

          <p className="text-xs text-gray-500 mt-3 text-center">
            The report will be downloaded as an Excel file with Dashboard and Data sheets
          </p>

          {/* Report Features */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Report Includes:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Professional Dashboard with charts
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Attendance statistics & analytics
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Present/Absent/Leave breakdowns
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Attendance percentage calculations
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Date-wise attendance records
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Color-coded status indicators
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Report Benefits:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <CalendarCheck className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-green-900 mb-1">
                      Track Student Presence
                    </h5>
                    <p className="text-sm text-green-800">
                      Monitor attendance patterns with visual charts and identify 
                      irregular attendance trends easily.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-1">
                      Compliance & Records
                    </h5>
                    <p className="text-sm text-blue-800">
                      Maintain accurate attendance records with professional 
                      formatting for regulatory compliance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info Notice */}
          <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-start gap-3">
              <CalendarCheck className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold text-purple-900 mb-1">
                  Comprehensive Tracking
                </h5>
                <p className="text-sm text-purple-800">
                  Reports include visual charts, summary cards, and detailed 
                  statistics to help you analyze attendance patterns effectively.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
