import { useState } from "react";
import { Wallet } from "lucide-react";
import { toast } from "sonner";
import { downloadPayrollsReport } from "@/services/report.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";

export default function AdminPayrollsReport() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      await downloadPayrollsReport();
      toast.success("Payroll report downloaded successfully!");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ReportPageLayout
      title="Payroll Reports"
      subtitle="Generate staff salary disbursement records, net payable totals, and monthly payment histories."
      icon={Wallet}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadLabel="Download Payroll Report"
      includes={[
        "Teacher / staff profile details",
        "Employee ID & designation",
        "Basic salary & net payable amount",
        "Payment status (Paid / Pending / Overdue)",
        "Disbursement mode & transaction dates",
        "Month & academic year summary",
      ]}
      notice="Confidential: This workbook contains staff salary details. Handle securely and restrict file sharing to authorized personnel."
    />
  );
}
