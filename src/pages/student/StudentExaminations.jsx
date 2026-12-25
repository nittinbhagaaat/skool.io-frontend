import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "@/components/common/DataTable";
import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  Clock,
  Download,
  Eye,
  Search,
  RefreshCw,
  FileText,
} from "lucide-react";
import {
  getStudentExaminations,
  getStudentAdmitCard,
} from "../../services/examination.service";
import AdmitCardPreviewModal from "@/components/student/examination/AdmitCardPreviewModal";
import LoadingComponent from "@/components/common/LoadingComponent";
import { useQueryParam } from "@/hooks/useSearchQueryState";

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
  const [searchQuery, setSearchQuery] = useQueryParam("search", "");
  const [admitCardData, setAdmitCardData] = useState(null);
  const [loadingAdmitCardId, setLoadingAdmitCardId] = useState(null);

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

  const handleOpenAdmitCard = async (examId) => {
    setLoadingAdmitCardId(examId);
    try {
      const data = await getStudentAdmitCard(examId);
      setAdmitCardData(data);
    } catch {
      // Toast handled in service
    } finally {
      setLoadingAdmitCardId(null);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <CommonHeader
          title="Examinations"
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={fetchData}
            >
              <RefreshCw className="h-4 w-4 mr-1.5" /> Refresh
            </Button>,
          ]}
        />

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
              key: "admitCard",
              label: "Admit Card",
              render: (exam) =>
                exam?.admitCard?.isPublished ? (
                  <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-xs">
                    Available
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-slate-500 border-slate-200 text-xs">
                    Not Published
                  </Badge>
                ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (exam) => (
                <div className="flex items-center justify-end gap-2">
                  {exam?.admitCard?.isPublished && (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleOpenAdmitCard(exam._id)}
                      disabled={loadingAdmitCardId === exam._id}
                      className="h-8 text-xs"
                    >
                      <Download className="h-3.5 w-3.5 mr-1" />
                      {loadingAdmitCardId === exam._id ? "Loading..." : "Admit Card"}
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/student/examinations/${exam._id}`)}
                    className="h-8 text-xs border-red-200 text-red-700 hover:text-red-800 hover:bg-red-50"
                  >
                    <Eye className="h-3.5 w-3.5 mr-1" />
                    View Datesheets
                  </Button>
                </div>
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

        <AdmitCardPreviewModal
          isOpen={Boolean(admitCardData)}
          onClose={() => setAdmitCardData(null)}
          admitCard={admitCardData}
        />
      </div>
    </div>
  );
}
