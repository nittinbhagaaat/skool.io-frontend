import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Calendar,
  Search,
  RefreshCw,
  Bell,
  Clock,
  User,
  ArrowUpDown,
  Filter,
  Eye,
} from "lucide-react";
import StudentNoticeDetailsModal from "../../components/student/notices/StudentNoticeDetailsModal";

// Dummy data
const DUMMY_NOTICES = [
  {
    _id: "1",
    title: "Parent-Teacher Meeting",
    message: "Parent-teacher meeting scheduled for all classes. Please ensure your parents attend the meeting on the scheduled date and time.",
    audience: "all",
    postedBy: "Principal Admin",
    date: "2025-10-25T00:00:00",
    createdAt: "2025-10-20T10:30:00",
    updatedAt: "2025-10-20T10:30:00",
  },
  {
    _id: "2",
    title: "Annual Sports Day",
    message: "Annual sports day will be held on November 15th. All students are required to participate. Practice sessions will start from next week.",
    audience: "students",
    postedBy: "Sports Coordinator",
    date: "2025-11-15T00:00:00",
    createdAt: "2025-10-18T14:20:00",
    updatedAt: "2025-10-18T14:20:00",
  },
  {
    _id: "3",
    title: "Mid-Term Examination Schedule",
    message: "Mid-term examinations will commence from November 1st. Students are advised to prepare well and follow the timetable uploaded on the portal.",
    audience: "students",
    postedBy: "Academic Head",
    date: "2025-11-01T00:00:00",
    createdAt: "2025-10-15T09:00:00",
    updatedAt: "2025-10-15T09:00:00",
  },
  {
    _id: "4",
    title: "Library Books Return Reminder",
    message: "All students who have borrowed library books are requested to return them by October 30th. Late fees will be applicable after the due date.",
    audience: "students",
    postedBy: "Librarian",
    date: "2025-10-30T00:00:00",
    createdAt: "2025-10-22T11:15:00",
    updatedAt: "2025-10-22T11:15:00",
  },
  {
    _id: "5",
    title: "School Picnic Announcement",
    message: "School picnic for grades 5-8 is organized on December 5th. Permission slips and fees collection will start from next Monday.",
    audience: "all",
    postedBy: "Activity Coordinator",
    date: "2025-12-05T00:00:00",
    createdAt: "2025-10-21T16:45:00",
    updatedAt: "2025-10-21T16:45:00",
  },
  {
    _id: "6",
    title: "Science Exhibition",
    message: "Students interested in participating in the Science Exhibition should submit their project proposals by November 10th to the science department.",
    audience: "students",
    postedBy: "Science Head",
    date: "2025-11-10T00:00:00",
    createdAt: "2025-10-19T10:00:00",
    updatedAt: "2025-10-19T10:00:00",
  },
];

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getAudienceBadge = (audience) => {
  const audienceMap = {
    all: { text: "All", style: "bg-purple-100 text-purple-800" },
    students: { text: "Students", style: "bg-green-100 text-green-800" },
  };

  const config = audienceMap[audience?.toLowerCase()] || audienceMap.all;

  return (
    <Badge variant="secondary" className={config.style}>
      {config.text}
    </Badge>
  );
};

export default function StudentNotices() {
  const [loading, setLoading] = useState(false);
  const [notices] = useState(DUMMY_NOTICES);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [filterAudience, setFilterAudience] = useState("all");

  const fetchData = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 500);
  };

  // Filter and sort notices
  const processedNotices = notices
    .filter((notice) => {
      // Search filter
      const query = searchQuery.toLowerCase();
      const title = notice.title ? notice.title.toLowerCase() : "";
      const message = notice.message ? notice.message.toLowerCase() : "";

      const matchesSearch = title.includes(query) || message.includes(query);

      // Audience filter
      const matchesAudience =
        filterAudience === "all" ||
        notice.audience?.toLowerCase() === filterAudience.toLowerCase();

      return matchesSearch && matchesAudience;
    })
    .sort((a, b) => {
      // Sort logic
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "title-asc":
          return (a.title || "").localeCompare(b.title || "");
        case "title-desc":
          return (b.title || "").localeCompare(a.title || "");
        default:
          return 0;
      }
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
                <Bell className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Notices</h1>
                <p className="text-sm text-gray-600">
                  View all school announcements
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
        {/* Search and Filters Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">All Notices</h2>
            <p className="text-sm text-gray-600 mt-1">
              {processedNotices.length} of {notices.length} notice(s)
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-4 flex sm:items-center flex-col sm:flex-row gap-4">
            <div className="flex-2 items-center">
              <label className="text-xs font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                Search
              </label>
              <Input
                type="text"
                placeholder="Search by title, description"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className=""
              />
            </div>

            {/* Sort and Filter Controls */}
            <div className="flex gap-2 items-center">
              {/* Sort By */}
              <div>
                <label className="text-xs font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  Sort By
                </label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="title-asc">Title (A to Z)</SelectItem>
                    <SelectItem value="title-desc">Title (Z to A)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Filter by Audience */}
              <div>
                <label className="text-xs font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <Filter className="h-3.5 w-3.5" />
                  Filter by Audience
                </label>
                <Select
                  value={filterAudience}
                  onValueChange={setFilterAudience}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by audience..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Audiences</SelectItem>
                    <SelectItem value="students">Students Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {(filterAudience !== "all" || sortBy !== "newest") && (
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
              <span className="text-xs font-medium text-gray-600">
                Active filters:
              </span>
              {filterAudience !== "all" && (
                <Badge
                  variant="secondary"
                  className="bg-gray-100 text-gray-700"
                >
                  Audience: {filterAudience}
                  <button
                    onClick={() => setFilterAudience("all")}
                    className="ml-2 hover:text-red-700"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {sortBy !== "newest" && (
                <Badge
                  variant="secondary"
                  className="bg-gray-100 text-gray-700"
                >
                  Sort:{" "}
                  {sortBy === "newest"
                    ? "Newest"
                    : sortBy === "oldest"
                    ? "Oldest"
                    : sortBy === "title-asc"
                    ? "A-Z"
                    : "Z-A"}
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSortBy("newest");
                  setFilterAudience("all");
                }}
                className="ml-auto text-xs text-red-700 hover:text-red-800"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>

        {/* Notices Grid */}
        {processedNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processedNotices.map((notice) => (
              <Card
                key={notice._id}
                className="shadow-sm hover:shadow-md transition-shadow"
              >
                <CardHeader className="border-b border-gray-100">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                      {notice.title || "Untitled Notice"}
                    </h3>
                    {notice.audience && (
                      <div className="flex items-center gap-2">
                        {getAudienceBadge(notice.audience)}
                      </div>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="">
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {notice.message || "No description available"}
                  </p>

                  <div className="space-y-2">
                    {/* Date */}
                    {notice.date && (
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>Notice Date: {formatDate(notice.date)}</span>
                      </div>
                    )}

                    {/* Posted By */}
                    {notice.postedBy && (
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <User className="h-3.5 w-3.5" />
                        <span>Posted by: {notice.postedBy}</span>
                      </div>
                    )}

                    {/* Created At */}
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Posted: {formatDateTime(notice.createdAt)}</span>
                    </div>
                  </div>

                  {/* View Details Modal */}
                  <StudentNoticeDetailsModal notice={notice} />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-12">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                <Bell className="h-8 w-8 text-gray-400" />
              </div>
              {searchQuery || filterAudience !== "all" ? (
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    No notices found
                  </h3>
                  <p className="text-sm text-gray-500">
                    Try adjusting your search or filters
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    No notices yet
                  </h3>
                  <p className="text-sm text-gray-500">
                    There are no notices available at the moment
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
