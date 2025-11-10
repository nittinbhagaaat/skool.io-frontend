import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Download,
  FileText,
  IndianRupee,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { downloadFeesReport } from "@/services/report.service";

export default function AdminFeesReport() {
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);

  // Handle download report
  const handleDownloadReport = async () => {
    try {
      setDownloading(true);
      
      // Call the download service
      await downloadFeesReport();
      
      toast.success("Fees report downloaded successfully!");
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
                    Fees Collection Reports
                  </h1>
                  <p className="text-xs text-gray-500">
                    Download comprehensive fee payment and collection reports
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
                About Fees Reports
              </h3>
              <p className="text-sm text-blue-700">
                Generate detailed Excel reports containing complete fee collection
                data including monthly payments, outstanding amounts, payment modes,
                and transaction history for all students.
              </p>
            </div>
          </div>

          {/* Download Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Download Fees Report
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Click the button below to generate and download a comprehensive
                report of all fee collections and transactions.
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
                    Download Fees Report
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 mt-3">
                The report will be downloaded as an Excel file with detailed
                payment information and summaries.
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
                Student details & admission info
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Class & section information
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Monthly fee breakdown
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Payment status (Paid/Pending/Overdue)
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Payment mode & dates
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Transaction IDs
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Due amounts & balances
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Academic session details
              </div>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">
              Report Benefits:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <div className="flex items-start gap-3">
                  <IndianRupee className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-purple-900 mb-1">
                      Financial Tracking
                    </h5>
                    <p className="text-sm text-purple-800">
                      Track total collections, pending amounts, and identify
                      defaulters easily.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <FileText className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-green-900 mb-1">
                      Easy Auditing
                    </h5>
                    <p className="text-sm text-green-800">
                      Perfect for auditing, reconciliation, and maintaining
                      transparent financial records.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
