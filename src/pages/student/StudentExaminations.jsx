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
  ArrowLeft,
} from "lucide-react";
import { getStudentExaminations } from "../../services/examination.service";
import LoadingComponent from "@/components/common/LoadingComponent";

const fetchAllExaminations = async () => {
  try {
    const examinations = await getStudentExaminations();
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

export default function StudentExaminations() {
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

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Examinations
                  </h1>
                  <p className="text-xs text-gray-500">
                    View your examination schedules and datesheets
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant={"outline"} onClick={fetchData}>
                  <RefreshCw className="h-4 w-4" /> Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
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
                className="pl-9 h-9 text-xs bg-white border-gray-200"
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
                  onClick={() => navigate(`/student/examinations/${exam._id}`)}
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
              ? "No examinations match your search criteria"
              : "No examinations available"
          }
          emptyIcon={<Calendar className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
