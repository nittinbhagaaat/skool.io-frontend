import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Download,
  FileText,
  Wallet,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { downloadPayrollsReport } from "@/services/report.service";

export default function AdminPayrollsReport() {
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);

  // Handle download report
  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      
      // Call the download service
      await downloadPayrollsReport();
      
      toast.success("Payroll report downloaded successfully!");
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
                    Payroll Reports
                  </h1>
                  <p className="text-xs text-gray-500">
                    Download comprehensive staff salary and payroll reports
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
                About Payroll Reports
              </h3>
              <p className="text-sm text-blue-700">
                Generate detailed Excel reports containing complete payroll
                information including teacher salaries, allowances, deductions,
                net pay, payment status, and transaction history.
              </p>
            </div>
          </div>

          {/* Download Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Download Payroll Report
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Click the button below to generate and download a comprehensive
                report of all staff salaries and payroll transactions.
              </p>

              {/* Download Button */}
              <Button
                onClick={handleDownloadReport}
                disabled={downloading}
                className="w-full sm:w-auto bg-red-700 hover:bg-red-800 text-white px-8 py-3 h-auto"
              >
                {downloading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Generating Report...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5 mr-2" />
                    Download Payroll Report
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 mt-3">
                The report will be downloaded as an Excel file with complete
                salary breakdown and payment details.
              </p>
            </div>
          </div>

          {/* Report Features */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Report Includes:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Teacher/Staff details
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Employee ID & department
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Basic salary & allowances
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Deductions breakdown
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Net payable amount
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Payment status & dates
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Payment mode & transaction ID
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Month & year information
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Report Benefits:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <Wallet className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-blue-900 mb-1">
                      Complete Payroll Overview
                    </h5>
                    <p className="text-sm text-blue-800">
                      Track total payroll expenses, individual salaries, and
                      maintain accurate salary records.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-green-900 mb-1">
                      Compliance & Auditing
                    </h5>
                    <p className="text-sm text-green-800">
                      Perfect for tax compliance, auditing, and maintaining
                      transparent payroll records.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Warning Notice */}
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">!</span>
              </div>
              <div>
                <h5 className="font-semibold text-amber-900 mb-1">
                  Confidential Information
                </h5>
                <p className="text-sm text-amber-800">
                  This report contains sensitive salary information. Please
                  handle with care and ensure proper access controls.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
