/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Plus,
  Users,
  X,
  GraduationCap,
  UserCheck,
  Bell,
  Calendar,
  User,
  FileText,
} from "lucide-react";
import NoticeForm from "@/components/admin/notice/NoticeForm";
import DataTable from "@/components/common/DataTable";
import {
  createNewNotice,
  deleteNoticeById,
  getNotices,
  updateNoticeById,
} from "@/services/notice.service";
import NoticeStats from "@/components/admin/notice/NoticeStats";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminNoticesHeader from "@/components/admin/academics/AdminNoticesHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";
import Modal from "@/components/common/Modal";

export default function AdminNotices() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [audienceFilter, setAudienceFilter] = useState("all");
  const [viewingNotice, setViewingNotice] = useState(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("academics");

  // API functions
  const getAllNotices = async () => {
    try {
      let notices = await getNotices();
      if (notices) {
        return notices;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const createNotice = async (noticeData) => {
    try {
      let notice = await createNewNotice(noticeData);
      if (notice) {
        fetchNotices();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const updateNotice = async (id, noticeData) => {
    try {
      let updatedNotice = await updateNoticeById(id, noticeData);
      if (updatedNotice) {
        fetchNotices();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteNotice = async (notice) => {
    try {
      let isDel = await deleteNoticeById(notice);
      if (isDel) {
        fetchNotices();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const data = await getAllNotices();
      setNotices(data || []);
    } catch (error) {
      console.error("Error fetching notices:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter notices based on selected audience
  const filteredNotices = useMemo(() => {
    if (audienceFilter === "all") {
      return notices;
    }
    return notices.filter((notice) => notice.audience === audienceFilter);
  }, [notices, audienceFilter]);

  // Statistics for different audiences
  const statistics = useMemo(() => {
    return {
      all: notices.length,
      teacher: notices.filter((n) => n.audience === "teacher").length,
      student: notices.filter((n) => n.audience === "student").length,
    };
  }, [notices]);

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleCreateNotice = () => {
    setEditingNotice(null);
    setIsFormModalOpen(true);
  };

  const handleEditNotice = (notice) => {
    setEditingNotice(notice);
    setIsFormModalOpen(true);
  };

  const handleViewNotice = (notice) => {
    setViewingNotice(notice);
    setIsViewDialogOpen(true);
  };

  const handleDeleteNotice = async (noticeId) => {
    try {
      await deleteNotice(noticeId);
      fetchNotices();
    } catch (error) {
      console.error("Error deleting notice:", error);
    }
  };

  const handleFormSuccess = () => {
    fetchNotices();
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    setEditingNotice(null);
  };

  const getFilterIcon = (filter) => {
    switch (filter) {
      case "teacher":
        return <GraduationCap className="h-4 w-4" />;
      case "student":
        return <UserCheck className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const getFilterLabel = (filter) => {
    switch (filter) {
      case "teacher":
        return "Teachers";
      case "student":
        return "Students";
      case "all":
        return "All Notices";
      default:
        return "All Notices";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminNoticesHeader
          statistics={statistics.all}
          elements={[
            <Select value={audienceFilter} onValueChange={setAudienceFilter}>
              <SelectTrigger className="w-48 border-gray-300 focus:border-red-400">
                <SelectValue placeholder="Filter by audience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>All Notices ({statistics.all || 0})</span>
                  </div>
                </SelectItem>
                <SelectItem value="teacher">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    <span>Teachers ({statistics.teacher || 0})</span>
                  </div>
                </SelectItem>
                <SelectItem value="student">
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-4 w-4" />
                    <span>Students ({statistics.student || 0})</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>,
            canAdd && (
              <Button
                key="create-notice-btn"
                onClick={handleCreateNotice}
                style={{ backgroundColor: primaryColor }}
                className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
              >
                <Plus className="h-4 w-4 stroke-[3]" /> Create Notice
              </Button>
            ),
          ].filter(Boolean)}
        />

        {/* Statistics Cards */}
        <NoticeStats
          audienceFilter={audienceFilter}
          setAudienceFilter={setAudienceFilter}
          statistics={statistics}
        />

        {/* Active Filter Display */}
        {audienceFilter !== "all" && (
          <Card className="border border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 flex-1">
                  <div className="p-2 bg-white rounded-lg border border-red-200">
                    {getFilterIcon(audienceFilter)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Active Filter
                    </p>
                    <p className="text-xs text-gray-600">
                      Showing {getFilterLabel(audienceFilter)} only
                    </p>
                  </div>
                </div>
                <Badge variant="secondary" className="px-3 py-1">
                  {filteredNotices.length} notices
                </Badge>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setAudienceFilter("all")}
                  className="h-8 w-8 p-0 text-red-700 hover:text-red-800 hover:bg-red-100 rounded-full"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Notices Table */}
        <DataTable
          title={
            audienceFilter === "all"
              ? "All Notices"
              : `${getFilterLabel(audienceFilter)} Notices`
          }
          titleIcon={<Bell className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredNotices.length} Total`}
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {index + 1}
                </span>
              ),
            },
            {
              key: "title",
              label: "Title",
              render: (notice) => (
                <div>
                  <div className="font-bold text-sm text-gray-900 line-clamp-1">{notice.title}</div>
                  <div className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                    {notice.description || notice.message}
                  </div>
                </div>
              ),
            },
            {
              key: "audience",
              label: "Audience",
              render: (notice) => (
                <Badge
                  className={`${
                    notice.audience === "teacher"
                      ? "bg-blue-100 text-blue-800 border-blue-200 text-xs"
                      : notice.audience === "student"
                        ? "bg-green-100 text-green-800 border-green-200 text-xs"
                        : "bg-red-100 text-red-800 border-red-200 text-xs"
                  }`}
                >
                  {notice.audience === "teacher"
                    ? "Teachers"
                    : notice.audience === "student"
                      ? "Students"
                      : "All"}
                </Badge>
              ),
            },
            {
              key: "createdBy",
              label: "Created By",
              className: "text-xs text-gray-600 font-medium",
              render: (notice) => notice.createdBy?.name || "Admin",
            },
            {
              key: "createdAt",
              label: "Date Posted",
              className: "text-xs text-gray-500 font-medium",
              render: (notice) => formatDate(notice.createdAt),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right space-x-1",
              render: (notice) => (
                <div className="flex justify-end gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleViewNotice(notice)}
                    className="h-8 text-xs border-gray-200 text-gray-700 hover:bg-gray-50"
                  >
                    View
                  </Button>
                  {canEdit && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditNotice(notice)}
                      className="h-8 text-xs border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      Edit
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeleteNotice(notice._id)}
                      className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                    >
                      Delete
                    </Button>
                  )}
                </div>
              ),
            },
          ]}
          data={filteredNotices}
          itemsPerPage={10}
          emptyMessage="No notices available for the selected filter."
          emptyIcon={<Bell className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* NOTICE FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={editingNotice ? "Edit Notice" : "Add New Notice"}
          maxWidth="max-w-2xl"
        >
          <NoticeForm
            notice={editingNotice}
            onClose={handleCloseModal}
            onSuccess={handleFormSuccess}
            createNotice={createNotice}
            updateNotice={updateNotice}
          />
        </Modal>

        {/* View Notice Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <Bell className="h-6 w-6 text-red-700" />
                Notice Details
              </DialogTitle>
              <DialogDescription className="sr-only">
                View complete notice information
              </DialogDescription>
            </DialogHeader>

            {viewingNotice && (
              <div className="space-y-6">
                {/* Title */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Title
                  </label>
                  <p className="text-lg font-semibold text-gray-900">
                    {viewingNotice.title}
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Description
                  </label>
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {viewingNotice.description || viewingNotice.message}
                    </p>
                  </div>
                </div>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Audience */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Audience
                    </label>
                    <Badge
                      className={`${
                        viewingNotice.audience === "teacher"
                          ? "bg-blue-100 text-blue-700 border-blue-200"
                          : viewingNotice.audience === "student"
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-red-100 text-red-700 border-red-200"
                      }`}
                    >
                      {viewingNotice.audience === "teacher" ? (
                        <GraduationCap className="h-3 w-3 mr-1" />
                      ) : viewingNotice.audience === "teacher" ? (
                        <UserCheck className="h-3 w-3 mr-1" />
                      ) : (
                        <Users className="h-3 w-3 mr-1" />
                      )}
                      {viewingNotice.audience === "teacher"
                        ? "Teachers"
                        : viewingNotice.audience === "student"
                          ? "Students"
                          : "All"}
                    </Badge>
                  </div>

                  {/* Date */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date Posted
                    </label>
                    <p className="text-sm text-gray-900">
                      {formatDate(viewingNotice.createdAt)}
                    </p>
                  </div>

                  {/* Created By */}
                  {viewingNotice.createdBy && (
                    <div className="space-y-2 col-span-2">
                      <label className="text-sm font-medium text-gray-600 flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Created By
                      </label>
                      <p className="text-sm text-gray-900">
                        {viewingNotice.createdBy.name || "Admin"}
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <Button
                    variant="outline"
                    onClick={() => setIsViewDialogOpen(false)}
                  >
                    Close
                  </Button>
                  {canEdit && (
                    <Button
                      className="bg-red-700 hover:bg-red-800"
                      onClick={() => {
                        setIsViewDialogOpen(false);
                        handleEditNotice(viewingNotice);
                      }}
                    >
                      Edit Notice
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
