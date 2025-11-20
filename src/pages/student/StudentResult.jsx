import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  FileText,
  Printer,
  Award,
  TrendingUp,
  BookOpen,
  Trophy,
} from "lucide-react";
import { toast } from "sonner";
import { getStudentExaminations } from "@/services/examination.service";
import { getAllSessions } from "@/services/session.service";
import { getMyResult } from "@/services/result.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function StudentResult() {
  const [exams, setExams] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [selectedExam, setSelectedExam] = useState("");
  const [selectedSession, setSelectedSession] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchingResult, setFetchingResult] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchInitialData() {
      setLoading(true);
      try {
        const [examsData, sessionsData] = await Promise.all([
          getStudentExaminations(),
          getAllSessions(),
        ]);
        setExams(examsData || []);
        setSessions(sessionsData || []);
      } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    fetchInitialData();
  }, []);

  // Fetch results when both exam and session are selected
  useEffect(() => {
    setResults([]);
    if (!selectedExam || !selectedSession) return;

    setFetchingResult(true);
    getMyResult({ examId: selectedExam, session: selectedSession })
      .then((data) => {
        setResults(Array.isArray(data) ? data : []);
      })
      .catch((error) => {
        console.error("Error fetching results:", error);
        setResults([]);
        toast.error("No results found for selected exam and session");
      })
      .finally(() => setFetchingResult(false));
  }, [selectedExam, selectedSession]);

  // Calculate statistics
  const statistics = useMemo(() => {
    if (results.length === 0) return null;

    const totalMax = results.reduce((sum, r) => sum + (Number(r.maxMarks) || 0), 0);
    const totalObtained = results.reduce(
      (sum, r) => sum + (Number(r.obtainedMarks) || 0),
      0
    );
    const percentage = totalMax > 0 ? (totalObtained / totalMax) * 100 : 0;

    const passed = results.filter(
      (r) => r.obtainedMarks >= r.minMarks
    ).length;
    const failed = results.length - passed;

    return {
      totalMax,
      totalObtained,
      percentage: percentage.toFixed(2),
      passed,
      failed,
      totalSubjects: results.length,
    };
  }, [results]);

  // Get grade badge
  const getGradeBadge = (grade) => {
    const gradeConfig = {
      A: "bg-green-100 text-green-800",
      B: "bg-blue-100 text-blue-800",
      C: "bg-yellow-100 text-yellow-800",
      D: "bg-orange-100 text-orange-800",
      F: "bg-red-100 text-red-800",
    };

    const color =
      gradeConfig[grade?.toUpperCase()] || "bg-gray-100 text-gray-800";

    return (
      <Badge variant="secondary" className={`${color} font-bold`}>
        {grade || "N/A"}
      </Badge>
    );
  };

  // Handle print
  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-6">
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
                    My Results
                  </h1>
                  <p className="text-xs text-gray-500">
                    View your examination results
                  </p>
                </div>
              </div>
              {results.length > 0 && (
                <Button
                  onClick={handlePrint}
                  className="bg-red-700 hover:bg-red-800"
                >
                  <Printer className="h-4 w-4" />
                  Print Result
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Selection Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Exam Select */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-red-700" />
                Select Examination
              </Label>
              <Select
                value={selectedExam}
                onValueChange={setSelectedExam}
                disabled={fetchingResult}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Choose examination" />
                </SelectTrigger>
                <SelectContent>
                  {exams.map((exam) => (
                    <SelectItem key={exam._id} value={exam._id}>
                      {exam.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Session Select */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center gap-2">
                <Award className="h-4 w-4 text-red-700" />
                Select Session
              </Label>
              <Select
                value={selectedSession}
                onValueChange={setSelectedSession}
                disabled={fetchingResult}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Choose session" />
                </SelectTrigger>
                <SelectContent>
                  {sessions.map((session) => (
                    <SelectItem key={session._id} value={session.session}>
                      {session.session}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Info Message */}
          {selectedExam && selectedSession ? (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-900">
                <span className="font-semibold">Viewing results for:</span>{" "}
                {exams.find((e) => e._id === selectedExam)?.name} -{" "}
                {selectedSession}
              </p>
            </div>
          ) : (
            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-amber-900">
                <span className="font-semibold">Note:</span> Please select both
                examination and session to view results
              </p>
            </div>
          )}
        </div>

        {/* Statistics Cards */}
        {statistics && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Marks</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {statistics.totalObtained}/{statistics.totalMax}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FileText className="h-6 w-6 text-blue-700" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Percentage</p>
                    <p className="text-2xl font-bold text-purple-700">
                      {statistics.percentage}%
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-purple-700" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Results Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {fetchingResult ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-700 mx-auto"></div>
              <p className="text-gray-600 mt-4">Loading results...</p>
            </div>
          ) : results.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Subject
                    </TableHead>
                    <TableHead className="text-center py-4 px-6 font-semibold text-gray-700 text-sm">
                      Min Marks
                    </TableHead>
                    <TableHead className="text-center py-4 px-6 font-semibold text-gray-700 text-sm">
                      Max Marks
                    </TableHead>
                    <TableHead className="text-center py-4 px-6 font-semibold text-gray-700 text-sm">
                      Obtained Marks
                    </TableHead>
                    <TableHead className="text-center py-4 px-6 font-semibold text-gray-700 text-sm">
                      Grade
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {results.map((entry, idx) => (
                    <TableRow
                      key={entry._id || idx}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900">
                            {entry.subjectName ||
                              entry.subject?.subjectName ||
                              "N/A"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 px-6 text-center">
                        <span className="text-sm text-gray-600">
                          {entry.minMarks || 0}
                        </span>
                      </TableCell>
                      <TableCell className="py-4 px-6 text-center">
                        <span className="text-sm font-semibold text-gray-900">
                          {entry.maxMarks || 0}
                        </span>
                      </TableCell>
                      <TableCell className="py-4 px-6 text-center">
                        <span className="text-lg font-bold text-blue-700">
                          {entry.obtainedMarks || 0}
                        </span>
                      </TableCell>
                      <TableCell className="py-4 px-6 text-center">
                        {getGradeBadge(entry.grade)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : selectedExam && selectedSession ? (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Results Found
              </h3>
              <p className="text-gray-600">
                Results for this examination and session are not available yet.
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <Award className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Select Examination & Session
              </h3>
              <p className="text-gray-600">
                Choose both examination and session to view your results
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
