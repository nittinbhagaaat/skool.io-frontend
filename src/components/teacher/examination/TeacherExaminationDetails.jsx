import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  Download,
  Eye,
  ChevronLeft,
  FileText,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getExamination } from "@/services/examination.service";
import { toast } from "sonner";
import { DATESHEET_PATH } from "../../../utils/constants";

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "-";

export default function TeacherExaminationDetails() {
  const { examId } = useParams();
  const [examination, setExamination] = useState(null);
  const [selectedDatesheet, setSelectedDatesheet] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [pdfScale, setPdfScale] = useState(1);
  const navigate = useNavigate();

  // Handle view datesheet
  const handleViewDatesheet = (classData) => {
    if (!classData.datesheetUrl) {
      toast.error("No datesheet available, please upload");
      return;
    }
    console.log(`${DATESHEET_PATH}/${classData.datesheetUrl}`);

    setSelectedDatesheet({
      className: classData?.class?.className,
      fileName: classData.datesheetUrl,
      url: `${DATESHEET_PATH}/${classData.datesheetUrl}`,
    });
    setViewDialogOpen(true);
    setPdfScale(1); // Reset zoom
  };

  // Handle download datesheet
  const handleDownloadDatesheet = (classData) => {
    if (!classData.datesheetUrl) {
      toast.error("No datesheet available to download");
      return;
    }

    const link = document.createElement("a");
    link.href = `${DATESHEET_PATH}/${classData.datesheetUrl}`;
    link.download = classData.datesheetUrl;
    link.click();
    toast.success(`Downloading datesheet for ${classData?.class?.className}`);
  };

  // Check if file is PDF
  const isPDF = (fileName) => {
    return fileName?.toLowerCase().endsWith(".pdf");
  };

  useEffect(() => {
    if (!examId) {
      toast.error("No exam found");
      return;
    }
    const fetchData = async () => {
      try {
        const exam = await getExamination(examId);
        setExamination(exam || null);
      } catch {
        toast.error("Failed to fetch examination");
        setExamination(null);
      }
    };
    fetchData();
  }, [examId]);

  if (!examination) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-gray-600">
        No data found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafd] p-4 md:p-8">
      {/* HEADER BAR */}
      <div className="max-w-6xl mx-auto">
        <div className="rounded-xl bg-white p-6 flex items-center gap-4 mb-5 border shadow-sm">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="bg-red-700 text-white hover:bg-red-800 hover:text-white rounded-lg"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft />
          </Button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {examination.name}
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Examination Details &amp; Datesheets
            </p>
          </div>
        </div>

        {/* EXAM INFO ROW */}
        <div className="rounded-lg bg-[#fef3f2] border border-[#fca5a5] px-6 py-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-y-4 gap-x-12 items-start sm:items-center justify-between">
            <div>
              <span className="block text-xs text-gray-600 mb-1">
                Examination Name
              </span>
              <span className="font-bold text-gray-900">
                {examination.name}
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600 mb-1">
                Start Date
              </span>
              <span className="font-semibold">
                {formatDate(examination.startDate)}
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600 mb-1">End Date</span>
              <span className="font-semibold">
                {formatDate(examination.endDate)}
              </span>
            </div>
            <div>
              <span className="block text-xs text-gray-600 mb-1">Active</span>
              <Badge
                className="bg-green-100 text-green-800 border-none flex items-center"
                variant="secondary"
              >
                <CheckCircle2 className="h-4 w-4 mr-1" /> Active
              </Badge>
            </div>
          </div>
        </div>

        {/* CLASSES DATESHEET TABLE */}
        <div className="border rounded-xl bg-white p-6">
          <div className="mb-3 flex items-center gap-2">
            <FileText className="h-5 w-5 text-red-700" />
            <span className="font-semibold text-black text-base">
              Class-wise Datesheets
            </span>
          </div>
          <Table>
            <TableHeader>
              <TableRow style={{ background: "#f8fafc" }}>
                <TableHead>Class Name</TableHead>
                <TableHead>Datesheet Status</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {examination.classes && examination.classes.length > 0 ? (
                examination.classes.map((classObj, idx) => (
                  <TableRow key={classObj.class?._id ?? idx}>
                    <TableCell className="font-medium text-gray-900">
                      {classObj.class?.className}
                    </TableCell>
                    <TableCell>
                      {classObj?.datesheetUrl ? (
                        <Badge
                          className="bg-green-100 text-green-800 flex gap-1 items-center"
                          variant="secondary"
                        >
                          <CheckCircle2 className="h-4 w-4" /> Uploaded
                        </Badge>
                      ) : (
                        <Badge
                          variant="secondary"
                          className="bg-gray-100 text-gray-500"
                        >
                          Not Uploaded
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="flex gap-3 justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!classObj?.datesheetUrl}
                        onClick={() => handleViewDatesheet(classObj)}
                        className="flex gap-2 border-gray-300"
                      >
                        <Eye className="h-4 w-4" /> View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!classObj?.datesheetUrl}
                        onClick={() => handleDownloadDatesheet(classObj)}
                        className="flex gap-2 border-gray-300"
                      >
                        <Download className="h-4 w-4" /> Download
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="text-center text-gray-400 py-6"
                  >
                    No classes/datesheets found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* PDF Viewer Modal */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-5xl h-[90vh] p-0 overflow-hidden [&>button]:hidden">
          <DialogHeader className="px-6 py-4 border-b border-gray-200 bg-white">
            <div className="flex items-center justify-between">
              <DialogTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-red-700" />
                {selectedDatesheet?.className}
              </DialogTitle>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = selectedDatesheet?.url;
                    link.download = selectedDatesheet?.fileName;
                    link.click();
                    toast.success("Downloading datesheet...");
                  }}
                  className="border-gray-300"
                >
                  <Download className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setViewDialogOpen(false);
                  }}
                  className="border-gray-300"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-auto bg-gray-100 p-4">
            {selectedDatesheet && (
              <>
                {isPDF(selectedDatesheet.fileName) ? (
                  // PDF Viewer using iframe
                  <div className="w-full flex items-center justify-center">
                    <iframe
                      src={selectedDatesheet.url}
                      className="w-full h-full bg-white shadow-lg rounded"
                      title="Datesheet PDF Viewer"
                      style={{
                        minHeight: "600px",
                        height: "80vh", // gives a clear vertical height
                        transform: `scale(${pdfScale})`,
                        transformOrigin: "top center",
                      }}
                    />
                  </div>
                ) : (
                  // Image files
                  <div className="w-full flex items-center justify-center">
                    <img
                      src={selectedDatesheet.url}
                      alt="Datesheet"
                      className="max-w-full max-h-full object-contain shadow-lg rounded"
                      style={{
                        height: "80vh", // gives a clear vertical height
                        transform: `scale(${pdfScale})`,
                        transformOrigin: "center",
                      }}
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
