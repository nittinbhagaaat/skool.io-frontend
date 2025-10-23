/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Calendar,
  FileText,
  Eye,
  Download,
  BookOpen,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { getStudentExaminations } from "../../services/examination.service";
import { DATESHEET_PATH } from "../../utils/constants";

export default function StudentExaminations() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [examinations, setExaminations] = useState([]);
  const [selectedDatesheet, setSelectedDatesheet] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchExaminations = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getStudentExaminations();
      console.log("Examinations Response:", response);

      // Handle different response structures
      const exams = Array.isArray(response)
        ? response
        : response?.data || response?.examinations || [];

      setExaminations(exams);
    } catch (error) {
      console.error("Error fetching examinations:", error);
      setError("Failed to load examinations");
      toast.error("Failed to load examinations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExaminations();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getExamStatus = (startDate, endDate) => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) {
      return {
        status: "upcoming",
        text: "Upcoming",
        color: "bg-blue-100 text-blue-800",
      };
    } else if (now >= start && now <= end) {
      return {
        status: "ongoing",
        text: "Ongoing",
        color: "bg-yellow-100 text-yellow-800",
      };
    } else {
      return {
        status: "completed",
        text: "Completed",
        color: "bg-green-100 text-green-800",
      };
    }
  };

  const handleViewDatesheet = (datesheetUrl) => {
    if (!datesheetUrl) {
      toast.error("Datesheet not available");
      return;
    }
    setSelectedDatesheet(datesheetUrl);
    setIsModalOpen(true);
  };

  const handleDownloadDatesheet = (datesheetUrl, examName) => {
    if (!datesheetUrl) {
      toast.error("Datesheet not available");
      return;
    }
    // Open in new tab for download
    const fullUrl = `${DATESHEET_PATH}/${datesheetUrl}`;
    window.open(fullUrl, "_blank");
    toast.success("Opening datesheet...");
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="h-16 w-16 animate-spin text-red-700 mx-auto" />
          <h2 className="text-xl font-semibold text-gray-900">
            Loading Examinations...
          </h2>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-700 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Unable to Load Examinations
            </h2>
            <p className="text-sm text-gray-600 mb-4">{error}</p>
            <Button
              onClick={fetchExaminations}
              className="bg-red-700 hover:bg-red-800"
            >
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-red-700 rounded-lg h-10 w-10 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Examinations
                  </h1>
                  <p className="text-sm text-gray-600">
                    View your examinations
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchExaminations}
                className="border-gray-300"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Examinations Table */}
        <Card className="shadow-sm p-0 pb-6 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
            <CardTitle className="text-lg flex items-center justify-between">
              <span>All Examinations</span>
              <Badge variant="secondary">{examinations.length} exams</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {examinations.length === 0 ? (
              <div className="p-12 text-center">
                <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Examinations Found
                </h3>
                <p className="text-gray-600">
                  There are no examinations scheduled at the moment
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Exam Name</TableHead>
                      <TableHead className="font-semibold">
                        Start Date
                      </TableHead>
                      <TableHead className="font-semibold">End Date</TableHead>
                      <TableHead className="font-semibold text-center">
                        Status
                      </TableHead>
                      <TableHead className="font-semibold text-center">
                        Active
                      </TableHead>
                      <TableHead className="font-semibold text-center">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {examinations.map((exam) => {
                      const examStatus = getExamStatus(
                        exam.startDate,
                        exam.endDate
                      );

                      return (
                        <TableRow
                          key={exam._id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          {/* Exam Name */}
                          <TableCell className="font-medium">
                            {exam.name}
                          </TableCell>

                          {/* Start Date */}
                          <TableCell>
                            <div className="flex items-center gap-2 text-sm">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              {formatDate(exam.startDate)}
                            </div>
                          </TableCell>

                          {/* End Date */}
                          <TableCell>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-gray-400" />
                              {formatDate(exam.endDate)}
                            </div>
                          </TableCell>

                          {/* Status Badge */}
                          <TableCell className="text-center">
                            <Badge className={examStatus.color}>
                              {examStatus.text}
                            </Badge>
                          </TableCell>

                          {/* Active Status */}
                          <TableCell className="text-center">
                            {exam.status ? (
                              <div className="flex items-center justify-center gap-1">
                                <CheckCircle className="h-4 w-4 text-green-600" />
                                <span className="text-green-600 text-sm font-medium">
                                  Active
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-center gap-1">
                                <AlertCircle className="h-4 w-4 text-gray-400" />
                                <span className="text-gray-600 text-sm">
                                  Inactive
                                </span>
                              </div>
                            )}
                          </TableCell>

                          {/* Actions */}
                          <TableCell className="text-center">
                            <div className="flex items-center justify-center gap-2">
                              <Button
                                onClick={() =>
                                  handleViewDatesheet(exam.datesheetUrl)
                                }
                                className="bg-red-700 hover:bg-red-800"
                                size="sm"
                                disabled={!exam.datesheetUrl}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>
                              <Button
                                onClick={() =>
                                  handleDownloadDatesheet(
                                    exam?.datesheetUrl,
                                    exam?.name
                                  )
                                }
                                variant="outline"
                                size="sm"
                                disabled={!exam.datesheetUrl}
                                className="border-gray-300"
                              >
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Datesheet Viewer Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] p-0">
          <DialogHeader className="px-6 py-4 border-b border-gray-200">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-700" />
              Examination Datesheet
            </DialogTitle>
          </DialogHeader>
          <div className="p-6 overflow-auto max-h-[calc(90vh-80px)]">
            {selectedDatesheet ? (
              selectedDatesheet.endsWith(".pdf") ? (
                <iframe
                  src={`${DATESHEET_PATH}/${selectedDatesheet}`}
                  className="w-full h-[600px] border border-gray-200 rounded-lg"
                  title="Datesheet PDF"
                />
              ) : (
                <img
                  src={`${DATESHEET_PATH}/${selectedDatesheet}`}
                  alt="Datesheet"
                  className="w-full h-auto rounded-lg border border-gray-200"
                />
              )
            ) : (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No datesheet available</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
