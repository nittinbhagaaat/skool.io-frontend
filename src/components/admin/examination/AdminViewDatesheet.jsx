/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  FileText,
  Printer,
  Calendar,
  Users,
  Eye,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { getAllExaminations } from "@/services/examination.service";
import { getAllClasses } from "@/services/class.service";
import { getDatesheetByExamAndClass } from "@/services/datesheet.service";
import { useReactToPrint } from "react-to-print";
import { SCHOOL_PATH } from "@/utils/constants";
import { useNavigate } from "react-router-dom";
import { Separator } from "@/components/ui/separator";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function AdminViewDatesheet() {
  const [loading, setLoading] = useState(true);
  const [fetchingDatesheet, setFetchingDatesheet] = useState(false);

  // Data lists
  const [examinations, setExaminations] = useState([]);
  const [classes, setClasses] = useState([]);
  const [datesheet, setDatesheet] = useState([]);
  const [schoolData, setSchoolData] = useState({});

  // Selections
  const [selectedExam, setSelectedExam] = useState("");
  const [selectedClass, setSelectedClass] = useState("");

  // Print ref
  const printRef = useRef(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedExam && selectedClass) {
      fetchDatesheet();
    } else {
      setDatesheet([]);
    }
  }, [selectedExam, selectedClass]);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const [examsData, classesData] = await Promise.all([
        getAllExaminations(),
        getAllClasses(),
      ]);

      setExaminations(examsData || []);
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDatesheet = async () => {
    setFetchingDatesheet(true);
    try {
      const { datesheets, schoolData } = await getDatesheetByExamAndClass(
        selectedExam,
        selectedClass
      );

      if (datesheets && datesheets.length > 0) {
        const sortedData = datesheets.sort(
          (a, b) => new Date(a.date) - new Date(b.date)
        );
        setDatesheet(sortedData);
        setSchoolData(schoolData);
      } else {
        setDatesheet([]);
        toast.info("No datesheet found for selected exam and class");
      }
    } catch (error) {
      console.error("Error fetching datesheet:", error);
      toast.error("Failed to load datesheet");
      setDatesheet([]);
    } finally {
      setFetchingDatesheet(false);
    }
  };

  const getExamName = () => {
    const exam = examinations.find((e) => e._id === selectedExam);
    return exam?.name || "";
  };

  const getClassName = () => {
    const cls = classes.find((c) => c._id === selectedClass);
    return cls?.className || "";
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `Datesheet-${getExamName()}-${getClassName()}`,
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "";
    return new Date(`2000-01-01T${time}`).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  const navigate = useNavigate();

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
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
                  View Datesheet
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Select examination and class to view datesheet
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Examination Select */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <FileText className="h-4 w-4 text-red-700" />
                  Select Examination
                </Label>
                <Select
                  value={selectedExam}
                  onValueChange={setSelectedExam}
                  disabled={fetchingDatesheet}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Choose an examination" />
                  </SelectTrigger>
                  <SelectContent>
                    {examinations.length > 0 ? (
                      examinations.map((exam) => (
                        <SelectItem key={exam._id} value={exam._id}>
                          {exam.name}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-muted-foreground">
                        No examinations available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* Class Select */}
              <div className="space-y-2">
                <Label className="text-sm font-medium flex items-center gap-2">
                  <Users className="h-4 w-4 text-red-700" />
                  Select Class
                </Label>
                <Select
                  value={selectedClass}
                  onValueChange={setSelectedClass}
                  disabled={fetchingDatesheet}
                >
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Choose a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-muted-foreground">
                        No classes available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {selectedExam && selectedClass ? (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3 justify-between">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold hidden sm:inline-block">
                    Showing datesheet for:
                  </span>{" "}
                  {getExamName()} - {getClassName()}
                </p>
                {datesheet.length > 0 && (
                  <Button
                    onClick={handlePrint}
                    className="bg-red-700 hover:bg-red-800"
                    size="sm"
                  >
                    <Printer className="h-4 w-4" />
                    Print{" "}
                    <span className="hidden sm:inline-block">Datesheet</span>
                  </Button>
                )}
              </div>
            ) : (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
                <p className="text-sm text-red-900">
                  <span className="font-semibold">Important:</span> Please
                  select examination and class to view datesheet
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Datesheet Card */}
        {selectedExam && selectedClass && (
          <Card className="shadow-sm p-0 overflow-hidden pb-6">
            <CardContent className={"p-0"}>
              {fetchingDatesheet ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-red-700 mx-auto"></div>
                  <p className="text-gray-600 mt-4">Loading datesheet...</p>
                </div>
              ) : datesheet.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 font-medium">
                    No datesheet found
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    Create datesheet entries for this examination and class
                  </p>
                </div>
              ) : (
                <div ref={printRef} className="print-container bg-white">
                  {/* Print Header */}
                  <div className="print-only text-center border-b-2 bg-red-700 border-gray-300 pt-4 pb-4 max-sm:px-4 sm:px-10">
                    <div className="flex items-center flex-col md:flex-row justify-between">
                      <div>
                        <img
                          src={`${SCHOOL_PATH}/${schoolData?.schoolLogo}`}
                          alt="School Logo"
                          height={130}
                          width={130}
                          className="rounded-full border border-red-50"
                        />
                      </div>
                      <div className="flex flex-col justify-center items-end">
                        <p className="font-semibold text-center text-3xl text-white">
                          {schoolData?.schoolName}
                        </p>
                        <p className="text-lg hidden md:block text-center text-gray-200">
                          {schoolData?.schoolContact}
                        </p>
                      </div>
                    </div>
                    <Separator className={"mt-4"} />
                    <div className="flex items-center justify-between mt-2">
                      <h1 className="text-xl font-bold text-white mb-2">
                        Examination Datesheet
                      </h1>
                      <div>
                        <p className="text-md text-gray-100 text-end">
                          <span className="font-semibold">{getExamName()}</span>
                        </p>
                        <p className="text-md text-gray-200 text-end">
                          <span className="font-semibold">
                            {getClassName()}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-x-auto px-5">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead className="font-bold text-md text-gray-700 py-5">
                            #
                          </TableHead>
                          <TableHead className="font-bold text-md text-gray-700 py-5">
                            Date
                          </TableHead>
                          <TableHead className="font-bold text-md text-gray-700 py-5">
                            Subject
                          </TableHead>
                          <TableHead className="font-bold text-md text-gray-700 py-5">
                            Time
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {datesheet.map((entry, index) => (
                          <TableRow key={entry._id} className="border-b">
                            <TableCell className="font-medium py-5">
                              {index + 1}
                            </TableCell>
                            <TableCell className="font-medium py-5">
                              {formatDate(entry.date)}
                            </TableCell>
                            <TableCell className="font-medium py-5">
                              {typeof entry.subject === "object"
                                ? entry.subject.subjectName
                                : entry.subject}
                            </TableCell>
                            <TableCell>
                              {formatTime(entry.startTime)} -{" "}
                              {formatTime(entry.endTime)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* No Selection Message */}
        {!selectedExam && !selectedClass && (
          <Card className="shadow-sm">
            <CardContent className="p-12">
              <div className="text-center">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium text-lg">
                  Select Examination and Class
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Choose both examination and class to view the datesheet
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
