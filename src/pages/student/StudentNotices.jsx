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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { toast } from "sonner";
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
      toast.error("Failed to fetch notices");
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

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Audience Filter */}
            <Select value={audienceFilter} onValueChange={setAudienceFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Audiences" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <div className="flex items-center gap-2">
                    <Filter className="h-4 w-4" />
                    All Audiences
                  </div>
                </SelectItem>
                <SelectItem value="student">Students Only</SelectItem>
                <SelectItem value="all">Everyone</SelectItem>
              </SelectContent>
            </Select>

            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, message, or author..."
                  className="pl-10 focus:border-red-400"
                />
              </div>
            </div>

            {/* Results Badge */}
            <Badge variant="secondary" className="px-3 py-2">
              {filteredNotices.length} notice(s)
            </Badge>
          </div>
        </div>

        {/* Notices Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {filteredNotices.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Notice
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Audience
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Posted By
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Notice Date
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Posted On
                    </TableHead>
                    <TableHead className="text-right py-4 px-6 font-semibold text-gray-700 text-sm">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {filteredNotices.map((notice) => (
                    <TableRow
                      key={notice._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Notice Title & Message */}
                      <TableCell className="py-4 px-6">
                        <div className="space-y-1 max-w-md">
                          <div className="font-semibold text-gray-900">
                            {notice.title || "Untitled Notice"}
                          </div>
                          <div className="text-sm text-gray-500 line-clamp-2">
                            {notice.message || "No description"}
                          </div>
                        </div>
                      </TableCell>

                      {/* Audience */}
                      <TableCell className="py-4 px-6">
                        {getAudienceBadge(notice.audience)}
                      </TableCell>

                      {/* Posted By */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {notice.postedBy || "Admin"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Notice Date */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {formatDate(notice.date)}
                          </span>
                        </div>
                      </TableCell>

                      {/* Posted On (Created At) */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-600">
                            {formatDateTime(notice.createdAt)}
                          </span>
                        </div>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <StudentNoticeDetailsModal notice={notice} />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Notices Found
              </h3>
              <p className="text-gray-600">
                {searchQuery || audienceFilter !== "all"
                  ? "No notices match your search criteria."
                  : "There are no notices available at the moment."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentNotices;
