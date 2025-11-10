import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Download,
  FileText,
  GraduationCap,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { downloadStudentReport } from "@/services/report.service";

export default function AdminStudentsReport() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  // Fetch classes
  const fetchClasses = async () => {
    try {
      setLoading(true);
      const classesData = await getAllClasses();
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
      toast.error("Failed to fetch classes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  // Handle download report
  const handleDownloadReport = async () => {
    if (!selectedClass) {
      toast.error("Please select a class first");
      return;
    }

    try {
      setDownloading(true);
      
      // Call the download service
      await downloadStudentReport(selectedClass);
      
      toast.success("Report downloaded successfully!");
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
                    Student Reports
                  </h1>
                  <p className="text-xs text-gray-500">
                    Download comprehensive student reports by class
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
                About Student Reports
              </h3>
              <p className="text-sm text-blue-700">
                Generate detailed Excel reports containing student information,
                attendance records, fee details, and academic performance for
                the selected class.
              </p>
            </div>
          </div>

          {/* Class Selection Section */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Select Class
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Choose a class to generate and download its student report
              </p>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-red-700" />
                </div>
              ) : (
                <Select
                  value={selectedClass}
                  onValueChange={setSelectedClass}
                >
                  <SelectTrigger
                    className={`w-full max-w-md h-12 ${
                      !selectedClass
                        ? "border-red-400 focus:border-red-500"
                        : "focus:border-red-400"
                    }`}
                  >
                    <SelectValue placeholder="Select a class (Required)" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-4 w-4 text-gray-500" />
                            <span className="font-medium">
                              {cls.className}
                            </span>
                            <span className="text-xs text-gray-500">
                              ({cls.students?.length || 0} students)
                            </span>
                          </div>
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

            {/* Warning if no class selected */}
            {!selectedClass && (
              <div className="flex items-center gap-2 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
                <p className="text-sm text-amber-800">
                  <strong>Please select a class</strong> to enable the download
                  button
                </p>
              </div>
            )}

            {/* Download Button */}
            <div className="pt-4 border-t border-gray-200">
              <Button
                onClick={handleDownloadReport}
                disabled={!selectedClass || downloading}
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
                    Download Student Report
                  </>
                )}
              </Button>

              {selectedClass && (
                <p className="text-xs text-gray-500 mt-3">
                  The report will be downloaded as an Excel file containing all
                  student information for the selected class.
                </p>
              )}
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
                Student personal information
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Contact details
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Guardian information
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Fee structure & status
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Admission details
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-red-700 rounded-full" />
                Transport information
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
