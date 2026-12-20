import { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { GraduationCap, Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { downloadStudentReport } from "@/services/report.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";
import { formatClassLabel } from "@/utils/formatClassLabel";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function AdminStudentsReport() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useQueryParam("class", "");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        setLoading(true);
        const classesData = await getAllClasses();
        setClasses(classesData || []);
      } catch (error) {
        console.error("Error fetching classes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  const handleDownloadReport = async () => {
    if (!selectedClass) {
      toast.error("Please select a class first");
      return;
    }

    try {
      setDownloading(true);
      await downloadStudentReport(selectedClass);
      toast.success("Report downloaded successfully!");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ReportPageLayout
      title="Student Reports"
      subtitle="Generate class-wise student roster, academic, fee, and guardian Excel reports."
      icon={GraduationCap}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadDisabled={!selectedClass}
      downloadLabel="Download Student Report"
      includes={[
        "Student personal & enrollment details",
        "Contact details & residential address",
        "Guardian name, relation & phone",
        "Fee structure & payment status",
        "Admission metadata & session",
        "Assigned transport route information",
      ]}
    >
      <div className="space-y-2">
        <Label className="text-xs font-semibold text-gray-700">
          Select Target Class <span className="text-red-600">*</span>
        </Label>
        {loading ? (
          <div className="flex items-center gap-2 py-3 text-xs text-gray-500">
            <Loader2 className="h-4 w-4 animate-spin text-[var(--color-primary)]" />
            Loading classes...
          </div>
        ) : (
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-full max-w-md h-10">
              <SelectValue placeholder="Select a class (Required)" />
            </SelectTrigger>
            <SelectContent>
              {classes.length > 0 ? (
                classes.map((cls) => (
                  <SelectItem key={cls._id} value={cls._id}>
                    {formatClassLabel(cls)} ({cls.studentsCount || 0} students)
                  </SelectItem>
                ))
              ) : (
                <SelectItem value="no-classes" disabled>
                  No classes available
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        )}
      </div>

      {!selectedClass && (
        <div className="flex items-center gap-2 p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
          <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>Please select a class to enable report generation.</span>
        </div>
      )}
    </ReportPageLayout>
  );
}
