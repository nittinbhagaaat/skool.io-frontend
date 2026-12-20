import { useState, useEffect } from "react";
import { CalendarCheck, Users, UserCheck, AlertCircle } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  downloadClassAttendanceReport,
  downloadStudentAttendanceReport,
} from "@/services/report.service";
import { getAllClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";
import { formatClassLabel } from "@/utils/formatClassLabel";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function AdminAttendancesReport() {
  const [downloading, setDownloading] = useState(false);
  const [reportType, setReportType] = useQueryParam("type", "class");
  const [selectedClass, setSelectedClass] = useQueryParam("class", "");
  const [selectedStudent, setSelectedStudent] = useQueryParam("student", "");
  const [startDate, setStartDate] = useQueryParam("startDate", "");
  const [endDate, setEndDate] = useQueryParam("endDate", "");

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [loadingStudents, setLoadingStudents] = useState(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoadingClasses(true);
        const response = await getAllClasses();
        setClasses(response || []);
      } finally {
        setLoadingClasses(false);
      }
    };
    fetchClasses();
  }, []);

  useEffect(() => {
    if (selectedClass && reportType === "student") {
      const fetchStudents = async () => {
        try {
          setLoadingStudents(true);
          const response = await getStudentsByClass(selectedClass);
          setStudents(response || []);
        } catch (error) {
          console.error("Error fetching students:", error);
        } finally {
          setLoadingStudents(false);
        }
      };
      fetchStudents();
    } else {
      setStudents([]);
    }
  }, [selectedClass, reportType]);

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
    } finally {
      setDownloading(false);
    }
  };

  const isDisabled =
    !selectedClass || (reportType === "student" && !selectedStudent);

  return (
    <ReportPageLayout
      title="Attendance Reports"
      subtitle="Export class-level or individual student attendance logs, percentages, and dashboard charts."
      icon={CalendarCheck}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadDisabled={isDisabled}
      downloadLabel={
        reportType === "class"
          ? "Download Class Report"
          : "Download Student Report"
      }
      includes={[
        "Dashboard summary with attendance charts",
        "Present / Absent / Half-day / Leave breakdowns",
        "Attendance percentage calculations",
        "Date-wise attendance audit logs",
        "Optional custom start & end date filtering",
      ]}
    >
      {/* Report Type Selector */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-gray-700">
          Report Scope
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setReportType("class");
              setSelectedStudent("");
            }}
            className={`flex items-center gap-3 p-3.5 rounded-lg border text-left transition-all ${
              reportType === "class"
                ? "border-[var(--color-primary)] bg-red-50/70"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <Users className="h-5 w-5 text-[var(--color-primary)] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Class Attendance Report
              </p>
              <p className="text-xs text-gray-500">
                All students in the selected class
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setReportType("student")}
            className={`flex items-center gap-3 p-3.5 rounded-lg border text-left transition-all ${
              reportType === "student"
                ? "border-[var(--color-primary)] bg-red-50/70"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <UserCheck className="h-5 w-5 text-[var(--color-primary)] shrink-0" />
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Student Attendance Report
              </p>
              <p className="text-xs text-gray-500">
                Detailed records for one student
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Class & Optional Student Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-700">
            Class <span className="text-red-600">*</span>
          </Label>
          <Select
            value={selectedClass}
            disabled={loadingClasses}
            onValueChange={(val) => {
              setSelectedClass(val);
              setSelectedStudent("");
            }}
          >
            <SelectTrigger className="h-10">
              <SelectValue
                placeholder={loadingClasses ? "Loading classes..." : "Select class"}
              />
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

        {reportType === "student" && (
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold text-gray-700">
              Student <span className="text-red-600">*</span>
            </Label>
            <Select
              value={selectedStudent}
              disabled={!selectedClass || loadingStudents}
              onValueChange={setSelectedStudent}
            >
              <SelectTrigger className="h-10">
                <SelectValue
                  placeholder={
                    loadingStudents
                      ? "Loading students..."
                      : !selectedClass
                      ? "Select class first"
                      : "Select student"
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {students.map((stu) => (
                  <SelectItem key={stu._id} value={stu._id}>
                    {stu.name} ({stu.admissionNumber || stu.username})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {/* Optional Date Range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-700">
            Start Date (Optional)
          </Label>
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="h-10"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-700">
            End Date (Optional)
          </Label>
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="h-10"
          />
        </div>
      </div>

      {isDisabled && (
        <div className="flex items-center gap-2 p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>
            {!selectedClass
              ? "Please select a class to generate the attendance report."
              : "Please select a student to generate their individual attendance report."}
          </span>
        </div>
      )}
    </ReportPageLayout>
  );
}
