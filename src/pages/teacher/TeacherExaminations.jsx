import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "@/components/common/DataTable";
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
  ArrowLeft,
} from "lucide-react";
import { getTeacherExaminations } from "../../services/examination.service";
import LoadingComponent from "@/components/common/LoadingComponent";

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
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                className="bg-red-700 hover:bg-red-800 cursor-pointer rounded-lg h-10 w-10 flex items-center justify-center"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft className="h-5 w-5 text-white" />
              </Button>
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
        {/* Examinations Table */}
        <DataTable
          title="Active Examinations"
          titleIcon={<Calendar className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredExaminations.length} Examinations`}
          headerActions={
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search exam, subject, date..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-8 text-xs bg-white border-gray-200"
              />
            </div>
          }
          columns={[
            {
              key: "name",
              label: "Exam Name",
              render: (exam) => (
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-gray-400" />
                  <span className="font-bold text-sm text-gray-900">{exam.name || "N/A"}</span>
                </div>
              ),
            },
            {
              key: "startDate",
              label: "From",
              render: (exam) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-700 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" />
                  {formatDate(exam.startDate)}
                </div>
              ),
            },
            {
              key: "endDate",
              label: "To",
              render: (exam) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-700 font-medium">
                  <Clock className="h-3.5 w-3.5 text-gray-400" />
                  {formatDate(exam.endDate)}
                </div>
              ),
            },
            {
              key: "status",
              label: "Status",
              render: () => (
                <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                  Active
                </Badge>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (exam) => (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/teacher/examinations/datesheets`)}
                  className="h-8 text-xs border-red-200 text-red-700 hover:text-red-800 hover:bg-red-50"
                >
                  <Eye className="h-3.5 w-3.5 mr-1" />
                  View Datesheets
                </Button>
              ),
            },
          ]}
          data={filteredExaminations}
          isLoading={loading}
          emptyMessage={
            searchQuery
              ? `No examinations found matching "${searchQuery}"`
              : "No active examinations available"
          }
          emptyIcon={<Calendar className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
