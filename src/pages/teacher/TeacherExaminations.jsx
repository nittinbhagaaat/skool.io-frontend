import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  Clock,
  Eye,
  Search,
  RefreshCw,
  FileText,
  BookOpen,
} from "lucide-react";
import { toast } from "sonner";
import { getTeacherExaminations } from "../../services/examination.service";

const fetchAllExaminations = async () => {
  try {
    const examinations = await getTeacherExaminations();
    return examinations || [];
  } catch (error) {
    console.error("Error fetching examinations", error);
    return [];
  }
};

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function TeacherExaminations() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [examinations, setExaminations] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetchAllExaminations();
      console.log(res);
      setExaminations(res);
    } catch {
      toast.error("Failed to fetch examinations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter examinations based on search query
  const filteredExaminations = examinations.filter((exam) => {
    const query = searchQuery.toLowerCase();
    const examName = exam.name ? exam.name.toLowerCase() : "";
    const subject = exam.subject?.name ? exam.subject.name.toLowerCase() : "";
    const className = exam.class?.className
      ? exam.class.className.toLowerCase()
      : "";
    const date = exam.date ? formatDate(exam.date).toLowerCase() : "";

    return (
      examName.includes(query) ||
      subject.includes(query) ||
      className.includes(query) ||
      date.includes(query)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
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
                  View upcoming and active examinations
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchData}
                className="border-gray-300"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
        {/* Search and Stats Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Active Examinations
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {filteredExaminations.length} of {examinations.length}{" "}
                examination(s)
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              type="text"
              placeholder="Search by exam name, subject, class, or date..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Examinations Table */}
        <div className="bg-white rounded-lg overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className={"bg-red-100 hover:bg-red-100"}>
                  <TableHead className={"p-4"}>Exam Name</TableHead>
                  <TableHead className={"p-4"}>From</TableHead>
                  <TableHead className={"p-4"}>To</TableHead>
                  <TableHead className={"p-4"}>Status</TableHead>
                  <TableHead className={"p-4"}>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExaminations.length > 0 ? (
                  filteredExaminations.map((exam) => (
                    <TableRow key={exam._id}>
                      <TableCell>
                        <div className="flex items-center gap-2 p-4">
                          <FileText className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900">
                            {exam.name || "N/A"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          {formatDate(exam.startDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-gray-400" />
                          {formatDate(exam.endDate)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800"
                        >
                          Active
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            navigate(`/teacher/examinations/${exam._id}`)
                          }
                          className="text-red-700 hover:text-red-800 hover:bg-red-50"
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center py-8">
                      {searchQuery ? (
                        <p className="text-gray-500">
                          No examinations found matching "{searchQuery}"
                        </p>
                      ) : (
                        <div className="flex flex-col items-center gap-2">
                          <FileText className="h-12 w-12 text-gray-300" />
                          <p className="text-gray-500">
                            No active examinations available
                          </p>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
