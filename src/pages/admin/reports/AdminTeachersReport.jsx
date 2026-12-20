import { useState } from "react";
import { Users } from "lucide-react";
import { toast } from "sonner";
import { downloadTeacherReport } from "@/services/report.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";

export default function AdminTeachersReport() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      await downloadTeacherReport();
      toast.success("Teachers report downloaded successfully!");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ReportPageLayout
      title="Teacher Reports"
      subtitle="Export comprehensive faculty details including qualifications, subjects, salary, and status."
      icon={Users}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadLabel="Download Teacher Report"
      includes={[
        "Teacher personal & username details",
        "Contact details (email & phone)",
        "Date of birth & blood group",
        "Qualification & teaching experience",
        "Assigned subjects count",
        "Salary grade & employment status",
        "Address & joining date",
      ]}
      notice="Includes all active and inactive teachers registered in your school system."
    />
  );
}
