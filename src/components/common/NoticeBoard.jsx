import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  Bell,
  Clock,
  LayoutGrid,
  List,
  Pin,
  RefreshCw,
  RotateCcw,
  Search,
  User,
  Users,
} from "lucide-react";

import NoticeCard from "@/components/admin/notice/NoticeCard";
import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import LoadingComponent from "@/components/common/LoadingComponent";
import NoticeDetailsModal from "@/components/common/NoticeDetailsModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  updateUrlSearchParams,
  useQueryParam,
} from "@/hooks/useSearchQueryState";
import {
  formatNoticeDateTime,
  getAudienceMeta,
  getCategoryMeta,
  getPriorityMeta,
  NOTICE_CATEGORIES,
  NOTICE_PRIORITIES,
  sortNoticesPinnedFirst,
} from "@/utils/noticeMeta";

export default function NoticeBoard({
  fetchNoticesFn,
  roleAudienceKey,
  roleAudienceLabel,
  description,
  DetailsModalComponent = null,
}) {
  const [, setSearchParams] = useSearchParams();
  const [audienceFilter, setAudienceFilter] = useQueryParam("audience", "all");
  const [categoryFilter, setCategoryFilter] = useQueryParam("category", "all");
  const [priorityFilter, setPriorityFilter] = useQueryParam("priority", "all");
  const [searchQuery, setSearchQuery] = useQueryParam("q", "");
  const [viewMode, setViewMode] = useQueryParam("view", "table");

  const [loading, setLoading] = useState(true);
  const [notices, setNotices] = useState([]);
  const [selectedNotice, setSelectedNotice] = useState(null);

  const loadNotices = async () => {
    setLoading(true);
    try {
      const data = await fetchNoticesFn();
      setNotices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching notices:", error);
      setNotices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotices();
  }, []);

  const stats = useMemo(
    () => ({
      total: notices.length,
      pinned: notices.filter((n) => n.isPinned).length,
      roleOnly: notices.filter((n) => n.audience === roleAudienceKey).length,
      priority: notices.filter((n) =>
        ["important", "urgent"].includes(n.priority)
      ).length,
    }),
    [notices, roleAudienceKey]
  );

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = notices.filter((notice) => {
      if (audienceFilter === "everyone") {
        if (notice.audience !== "all") return false;
      } else if (audienceFilter !== "all" && notice.audience !== audienceFilter) {
        return false;
      }

      if (categoryFilter !== "all" && (notice.category || "general") !== categoryFilter) {
        return false;
      }

      if (priorityFilter !== "all" && (notice.priority || "normal") !== priorityFilter) {
        return false;
      }

      if (q) {
        const hay = `${notice.title || ""} ${notice.message || ""} ${
          notice.postedBy || ""
        }`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return sortNoticesPinnedFirst(list);
  }, [notices, audienceFilter, categoryFilter, priorityFilter, searchQuery]);

  const hasActiveFilters =
    audienceFilter !== "all" ||
    categoryFilter !== "all" ||
    priorityFilter !== "all" ||
    Boolean(searchQuery.trim());

  const clearFilters = () => {
    updateUrlSearchParams(setSearchParams, {
      audience: "",
      category: "",
      priority: "",
      q: "",
    });
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <CommonHeader
          title="Notices"
          description={description}
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={loadNotices}
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>,
          ]}
        />

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <Bell className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">All Visible</p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">
                  {stats.total}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Pin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">Pinned</p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">
                  {stats.pinned}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">
                  {roleAudienceLabel}
                </p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">
                  {stats.roleOnly}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 text-red-700 flex items-center justify-center shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Important / Urgent
                </p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">
                  {stats.priority}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filter Bar */}
        <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-4 relative">
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, message, or author..."
                  className="pl-9 h-9 text-xs border-gray-300"
                />
              </div>

              <div className="md:col-span-2">
                <Select value={audienceFilter} onValueChange={setAudienceFilter}>
                  <SelectTrigger className="w-full h-9 text-xs border-gray-300">
                    <SelectValue placeholder="All Audiences" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Visible</SelectItem>
                    <SelectItem value={roleAudienceKey}>
                      {roleAudienceLabel}
                    </SelectItem>
                    <SelectItem value="everyone">Everyone</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full h-9 text-xs border-gray-300">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {NOTICE_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-full h-9 text-xs border-gray-300">
                    <SelectValue placeholder="All Priorities" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    {NOTICE_PRIORITIES.map((pri) => (
                      <SelectItem key={pri.value} value={pri.value}>
                        {pri.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2 flex items-center justify-end gap-1.5">
                {hasActiveFilters && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear
                  </Button>
                )}
                <Button
                  type="button"
                  variant={viewMode === "table" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("table")}
                  aria-label="Table view"
                >
                  <List className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant={viewMode === "cards" ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("cards")}
                  aria-label="Card view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {viewMode === "cards" ? (
          filteredNotices.length === 0 ? (
            <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
              <CardContent className="py-12 text-center space-y-2">
                <Bell className="h-10 w-10 text-gray-300 mx-auto" />
                <p className="text-sm font-medium text-gray-700">
                  {hasActiveFilters
                    ? "No notices match your filters."
                    : "There are no notices available right now."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNotices.map((notice) => (
                <NoticeCard
                  key={notice._id}
                  notice={notice}
                  onView={setSelectedNotice}
                />
              ))}
            </div>
          )
        ) : (
          <DataTable
            title="Announcements"
            titleIcon={<Bell className="h-4 w-4 text-[var(--color-primary)]" />}
            headerBadge={`${filteredNotices.length} Notices`}
            columns={[
              {
                key: "notice",
                label: "Notice",
                render: (notice) => {
                  const category = getCategoryMeta(notice.category);
                  const priority = getPriorityMeta(notice.priority);
                  return (
                    <div className="space-y-1 max-w-md">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {notice.isPinned && (
                          <Pin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        )}
                        <span className="font-semibold text-sm text-gray-900">
                          {notice.title || "Untitled Notice"}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] ${category.badgeClass}`}
                        >
                          {category.label}
                        </Badge>
                        {notice.priority && notice.priority !== "normal" && (
                          <Badge
                            variant="outline"
                            className={`text-[10px] ${priority.badgeClass}`}
                          >
                            {priority.label}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-2">
                        {notice.message || "No description"}
                      </p>
                    </div>
                  );
                },
              },
              {
                key: "audience",
                label: "Audience",
                render: (notice) => {
                  const aud = getAudienceMeta(notice.audience);
                  return (
                    <Badge variant="outline" className={`text-xs ${aud.badgeClass}`}>
                      {aud.label}
                    </Badge>
                  );
                },
              },
              {
                key: "postedBy",
                label: "Posted By",
                render: (notice) => (
                  <div className="flex items-center gap-1.5 text-xs text-gray-700 font-medium">
                    <User className="h-3.5 w-3.5 text-gray-400" />
                    <span>{notice.postedBy || "School Admin"}</span>
                  </div>
                ),
              },
              {
                key: "createdAt",
                label: "Posted On",
                render: (notice) => (
                  <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                    <Clock className="h-3.5 w-3.5 text-gray-400" />
                    <span>{formatNoticeDateTime(notice.createdAt)}</span>
                  </div>
                ),
              },
              {
                key: "actions",
                label: "Actions",
                headerClassName: "text-right",
                className: "text-right",
                render: (notice) =>
                  DetailsModalComponent ? (
                    <DetailsModalComponent notice={notice} />
                  ) : (
                    <NoticeDetailsModal
                      notice={notice}
                      showTrigger
                      triggerLabel="View Details"
                      triggerVariant="primary"
                    />
                  ),
              },
            ]}
            data={filteredNotices}
            isLoading={loading}
            emptyMessage={
              hasActiveFilters
                ? "No notices match your search criteria."
                : "There are no notices available at the moment."
            }
            emptyIcon={<Bell className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            itemsPerPage={10}
            cardWrapper={true}
          />
        )}

        <NoticeDetailsModal
          notice={selectedNotice}
          isOpen={Boolean(selectedNotice)}
          onClose={() => setSelectedNotice(null)}
        />
      </div>
    </div>
  );
}
