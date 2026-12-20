import { useState } from "react";
import { IndianRupee } from "lucide-react";
import { toast } from "sonner";
import { downloadFeesReport } from "@/services/report.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";

export default function AdminFeesReport() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      await downloadFeesReport();
      toast.success("Fees report downloaded successfully!");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ReportPageLayout
      title="Fees Reports"
      subtitle="Export monthly fee breakdowns, paid vs pending status, payment modes, and due balances."
      icon={IndianRupee}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadLabel="Download Fees Report"
      includes={[
        "Student details & admission numbers",
        "Class & section information",
        "Monthly fee & discount breakdown",
        "Payment status (Paid / Pending / Overdue)",
        "Payment mode, dates & transaction IDs",
        "Paid amounts & remaining dues",
        "Academic session records",
      ]}
      notice="Use this report to track fee collections, follow up on overdue balances, and reconcile student ledgers."
    />
  );
}
