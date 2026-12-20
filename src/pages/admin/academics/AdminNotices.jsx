import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Bell,
  Calendar,
  Edit,
  Eye,
  LayoutGrid,
  List,
  Pin,
  Plus,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react";

import AdminNoticesHeader from "@/components/admin/academics/AdminNoticesHeader";
import NoticeCard from "@/components/admin/notice/NoticeCard";
import NoticeForm from "@/components/admin/notice/NoticeForm";
import NoticeStats from "@/components/admin/notice/NoticeStats";
import DataTable from "@/components/common/DataTable";
import LoadingComponent from "@/components/common/LoadingComponent";
import Modal from "@/components/common/Modal";
import NoticeDetailsModal from "@/components/common/NoticeDetailsModal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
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
import { usePermissions } from "@/hooks/usePermissions";
import {
  updateUrlSearchParams,
  useQueryParam,
} from "@/hooks/useSearchQueryState";
import {
  createNewNotice,
  deleteNoticeById,
  getNotices,
  updateNoticeById,
} from "@/services/notice.service";
import {
  formatNoticeDate,
  getAudienceMeta,
  getCategoryMeta,
  getPriorityMeta,
  isNoticeExpired,
  NOTICE_CATEGORIES,
  NOTICE_PRIORITIES,
  sortNoticesPinnedFirst,
} from "@/utils/noticeMeta";

export default function AdminNotices() {
  const [, setSearchParams] = useSearchParams();
  const [audienceFilter, setAudienceFilter] = useQueryParam("audience", "all");
  const [categoryFilter, setCategoryFilter] = useQueryParam("category", "all");
  const [priorityFilter, setPriorityFilter] = useQueryParam("priority", "all");
  const [searchQuery, setSearchQuery] = useQueryParam("q", "");
  const [viewMode, setViewMode] = useQueryParam("view", "table");

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [viewingNotice, setViewingNotice] = useState(null);

  const { canAdd, canEdit, canDelete } = usePermissions("academics");

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const data = await getNotices();
      setNotices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching notices:", error);
      setNotices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const createNotice = async (noticeData) => {
    const created = await createNewNotice(noticeData);
    if (created) {
      await fetchNotices();
    }
  };

  const updateNotice = async (id, noticeData) => {
    const updated = await updateNoticeById(id, noticeData);
    if (updated) {
      await fetchNotices();
    }
  };

  const handleTogglePin = async (notice) => {
    try {
      await updateNoticeById(notice._id, { isPinned: !notice.isPinned });
      await fetchNotices();
    } catch (error) {
      console.error("Failed to toggle pin:", error);
    }
  };

  const handleDeleteNotice = async (noticeId) => {
    try {
      const deleted = await deleteNoticeById(noticeId);
      if (deleted) {
        await fetchNotices();
      }
    } catch (error) {
      console.error("Error deleting notice:", error);
    }
  };

  const statistics = useMemo(
    () => ({
      all: notices.length,
      everyone: notices.filter((n) => n.audience === "all").length,
      teacher: notices.filter((n) => n.audience === "teacher").length,
      student: notices.filter((n) => n.audience === "student").length,
      pinned: notices.filter((n) => n.isPinned).length,
    }),
    [notices]
  );

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = notices.filter((notice) => {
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

    return sortNoticesPinnedFirst(filtered);
  }, [notices, audienceFilter, categoryFilter, priorityFilter, searchQuery]);

  const hasActiveFilters =
    audienceFilter !== "all" ||
    categoryFilter !== "all" ||
    priorityFilter !== "all" ||
    Boolean(searchQuery.trim());

  const clearAllFilters = () => {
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
        <AdminNoticesHeader
          elements={[
            canAdd && (
              <Button
                key="create-notice-btn"
                variant="primary"
                size="sm"
                onClick={() => {
                  setEditingNotice(null);
                  setIsFormModalOpen(true);
                }}
              >
                <Plus className="h-4 w-4" />
                Create Notice
              </Button>
            ),
          ].filter(Boolean)}
        />

        <NoticeStats
          audienceFilter={audienceFilter}
          setAudienceFilter={setAudienceFilter}
          statistics={statistics}
        />

        {/* Filter & Search Bar */}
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
                    <SelectItem value="all">All Audiences</SelectItem>
                    <SelectItem value="everyone">Everyone</SelectItem>
                    <SelectItem value="teacher">Teachers Only</SelectItem>
                    <SelectItem value="student">Students Only</SelectItem>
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
                    onClick={clearAllFilters}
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
                  No notices match your filters.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNotices.map((notice) => (
                <NoticeCard
                  key={notice._id}
                  notice={notice}
                  onView={setViewingNotice}
                  onEdit={(n) => {
                    setEditingNotice(n);
                    setIsFormModalOpen(true);
                  }}
                  onDelete={handleDeleteNotice}
                  onTogglePin={handleTogglePin}
                  canEdit={canEdit}
                  canDelete={canDelete}
                />
              ))}
            </div>
          )
        ) : (
          <DataTable
            title="School Notices"
            titleIcon={<Bell className="h-4 w-4 text-[var(--color-primary)]" />}
            headerBadge={`${filteredNotices.length} Notices`}
            columns={[
              {
                key: "title",
                label: "Notice",
                render: (notice) => {
                  const category = getCategoryMeta(notice.category);
                  const priority = getPriorityMeta(notice.priority);
                  const expired = isNoticeExpired(notice);
                  return (
                    <div className="space-y-1 max-w-md">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {notice.isPinned && (
                          <Pin className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                        )}
                        <span className="font-semibold text-sm text-gray-900">
                          {notice.title}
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
                        {expired && (
                          <Badge
                            variant="outline"
                            className="bg-gray-100 text-gray-600 border-gray-300 text-[10px]"
                          >
                            Expired
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1">
                        {notice.message || notice.description}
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
                key: "createdAt",
                label: "Posted",
                render: (notice) => (
                  <div className="text-xs text-gray-600 space-y-0.5">
                    <div className="inline-flex items-center gap-1 font-medium">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      {formatNoticeDate(notice.createdAt)}
                    </div>
                    {notice.expiresAt && (
                      <p className="text-[11px] text-gray-400">
                        Exp: {formatNoticeDate(notice.expiresAt)}
                      </p>
                    )}
                  </div>
                ),
              },
              {
                key: "actions",
                label: "Actions",
                headerClassName: "text-right",
                className: "text-right",
                render: (notice) => (
                  <div className="flex justify-end gap-1.5">
                    {canEdit && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleTogglePin(notice)}
                        aria-label={
                          notice.isPinned ? "Unpin notice" : "Pin notice"
                        }
                      >
                        <Pin
                          className={`h-3.5 w-3.5 ${
                            notice.isPinned ? "text-amber-600" : "text-gray-400"
                          }`}
                        />
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setViewingNotice(notice)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </Button>
                    {canEdit && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingNotice(notice);
                          setIsFormModalOpen(true);
                        }}
                      >
                        <Edit className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                    )}
                    {canDelete && (
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-200 text-red-600 hover:bg-red-50"
                            aria-label={`Delete ${notice.title}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Notice?</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete &quot;{notice.title}
                              &quot;? This action cannot be undone.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteNotice(notice._id)}
                              className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    )}
                  </div>
                ),
              },
            ]}
            data={filteredNotices}
            itemsPerPage={10}
            emptyMessage="No notices available for the selected filters."
            emptyIcon={<Bell className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            cardWrapper={true}
          />
        )}

        <Modal
          isOpen={isFormModalOpen}
          onClose={() => {
            setIsFormModalOpen(false);
            setEditingNotice(null);
          }}
          title={editingNotice ? "Edit Notice" : "Publish New Notice"}
          maxWidth="max-w-2xl"
        >
          <NoticeForm
            notice={editingNotice}
            onClose={() => {
              setIsFormModalOpen(false);
              setEditingNotice(null);
            }}
            onSuccess={() => {}}
            createNotice={createNotice}
            updateNotice={updateNotice}
          />
        </Modal>

        <NoticeDetailsModal
          notice={viewingNotice}
          isOpen={Boolean(viewingNotice)}
          onClose={() => setViewingNotice(null)}
          onEdit={
            canEdit
              ? (notice) => {
                  setEditingNotice(notice);
                  setIsFormModalOpen(true);
                }
              : null
          }
        />
      </div>
    </div>
  );
}
