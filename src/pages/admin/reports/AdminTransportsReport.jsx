import { useState } from "react";
import { Bus } from "lucide-react";
import { toast } from "sonner";
import { downloadTransportsReport } from "@/services/report.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";

export default function AdminTransportsReport() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      await downloadTransportsReport();
      toast.success("Transport report downloaded successfully!");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ReportPageLayout
      title="Transport Reports"
      subtitle="Export transport routes, fleet vehicles, driver contacts, route fees, and student allocations."
      icon={Bus}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadLabel="Download Transport Report"
      includes={[
        "Route name & coverage areas",
        "Assigned vehicle details",
        "Driver name & contact details",
        "Monthly transport fee schedule",
        "Student allocation counts per route",
        "Active transport operational status",
      ]}
    />
  );
}
