import { useState } from "react";
import { IndianRupee } from "lucide-react";
import { toast } from "sonner";
import { downloadAccountsReport } from "@/services/report.service";
import ReportPageLayout from "@/components/admin/reports/ReportPageLayout";

export default function AdminAccountsReport() {
  const [downloading, setDownloading] = useState(false);

  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      await downloadAccountsReport();
      toast.success("Accounts report downloaded successfully!");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ReportPageLayout
      title="Accounts Reports"
      subtitle="Download a complete financial workbook covering income, expenses, fees, payroll, and net profit/loss."
      icon={IndianRupee}
      onDownload={handleDownloadReport}
      downloading={downloading}
      downloadLabel="Download Accounts Report"
      includes={[
        "Charts and financial summary analytics",
        "Income & revenue ledger entries",
        "Expense & expenditure entries",
        "Student fee collections & dues",
        "Staff payroll disbursements",
        "Payment modes & transaction dates",
        "Net balance (Profit / Loss) summary",
      ]}
      notice="Ideal for monthly auditing, ledger reconciliation, and institutional accounting reviews."
    />
  );
}
