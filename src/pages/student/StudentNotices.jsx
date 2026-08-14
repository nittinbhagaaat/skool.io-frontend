import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import {
  Calendar,
  Search,
  RefreshCw,
  Bell,
  Clock,
  User,
  ArrowLeft,
  Filter,
} from "lucide-react";
import { getStudentNotices } from "../../services/notice.service";
import StudentNoticeDetailsModal from "../../components/student/notices/StudentNoticeDetailsModal";
import LoadingComponent from "@/components/common/LoadingComponent";

const StudentNotices = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [notices, setNotices] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [audienceFilter, setAudienceFilter] = useState("all");

  // Fetch notices
  const fetchNotices = async () => {
    setLoading(true);
    try {
      const data = await getStudentNotices();
      setNotices(data || []);
    } catch (error) {
      console.error("Error fetching notices:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  // Filter notices
  const filteredNotices = useMemo(() => {
    let filtered = notices;


    // Filter by audience
    if (audienceFilter !== "all") {
      filtered = filtered.filter(
        (notice) => notice.audience?.toLowerCase() === audienceFilter.toLowerCase()
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (notice) =>
          notice?.title?.toLowerCase().includes(query) ||
          notice?.message?.toLowerCase().includes(query) ||
          notice?.postedBy?.toLowerCase().includes(query)
      );
    }

    // Sort by newest first
    return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [notices, audienceFilter, searchQuery]);

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Format date time
  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Get audience badge
  const getAudienceBadge = (audience) => {
    const audienceConfig = {
      all: { text: "All", color: "bg-purple-100 text-purple-800" },
      student: { text: "Students", color: "bg-green-100 text-green-800" },
      teacher: { text: "Teachers", color: "bg-blue-100 text-blue-800" },
    };

    const config = audienceConfig[audience?.toLowerCase()] || audienceConfig.all;

    return (
      <Badge variant="secondary" className={config.color}>
        {config.text}
      </Badge>
    );
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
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
                  <h1 className="text-2xl font-bold text-gray-900">Notices</h1>
                  <p className="text-xs text-gray-500">
                    View all school announcements
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={fetchNotices}
                className="hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Notices Table */}
        <DataTable
          title="All Notices"
          titleIcon={<Bell className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredNotices.length} Notices`}
          headerActions={
            <div className="flex items-center gap-2">
              <Select value={audienceFilter} onValueChange={setAudienceFilter}>
                <SelectTrigger className="w-32 h-8 text-xs bg-white border-gray-200">
                  <SelectValue placeholder="All Audiences" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">
                    <div className="flex items-center gap-1.5">
                      <Filter className="h-3 w-3" />
                      All Audiences
                    </div>
                  </SelectItem>
                  <SelectItem value="student">Students Only</SelectItem>
                  <SelectItem value="all">Everyone</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, message, author..."
                  className="pl-9 h-8 text-xs bg-white border-gray-200"
                />
              </div>
            </div>
          }
          columns={[
            {
              key: "notice",
              label: "Notice",
              render: (notice) => (
                <div className="space-y-0.5 max-w-md">
                  <div className="font-bold text-sm text-gray-900">{notice.title || "Untitled Notice"}</div>
                  <div className="text-xs text-gray-500 line-clamp-2">{notice.message || "No description"}</div>
                </div>
              ),
            },
            {
              key: "audience",
              label: "Audience",
              render: (notice) => getAudienceBadge(notice.audience),
            },
            {
              key: "postedBy",
              label: "Posted By",
              render: (notice) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-700 font-medium">
                  <User className="h-3.5 w-3.5 text-gray-400" />
                  <span>{notice.postedBy || "Admin"}</span>
                </div>
              ),
            },
            {
              key: "date",
              label: "Notice Date",
              render: (notice) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" />
                  <span>{formatDate(notice.date)}</span>
                </div>
              ),
            },
            {
              key: "createdAt",
              label: "Posted On",
              render: (notice) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <Clock className="h-3.5 w-3.5 text-gray-400" />
                  <span>{formatDateTime(notice.createdAt)}</span>
                </div>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (notice) => (
                <div className="flex items-center justify-end gap-2">
                  <StudentNoticeDetailsModal notice={notice} />
                </div>
              ),
            },
          ]}
          data={filteredNotices}
          isLoading={loading}
          emptyMessage={
            searchQuery || audienceFilter !== "all"
              ? "No notices match your search criteria."
              : "There are no notices available at the moment."
          }
          emptyIcon={<Bell className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />
      </div>
    </div>
  );
};

export default StudentNotices;
