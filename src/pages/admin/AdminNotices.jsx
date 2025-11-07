/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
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
  ArrowLeft,
  GraduationCap,
  UserCheck,
  Bell,
  Calendar,
  User,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import NoticeForm from "@/components/admin/notice/NoticeForm";
import NoticeCard from "@/components/admin/notice/NoticeCard";
import {
  createNewNotice,
  deleteNoticeById,
  getNotices,
  updateNoticeById,
} from "@/services/notice.service";
import NoNotices from "@/components/admin/notice/NoNotices";
import NoticeStats from "@/components/admin/notice/NoticeStats";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function AdminNotices() {
  const navigate = useNavigate();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingNotice, setEditingNotice] = useState(null);
  const [audienceFilter, setAudienceFilter] = useState("all");
  const [viewingNotice, setViewingNotice] = useState(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);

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
      toast.error("Failed to fetch notices");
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
    setIsSheetOpen(true);
  };

  const handleEditNotice = (notice) => {
    setEditingNotice(notice);
    setIsSheetOpen(true);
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

  const handleCloseSheet = () => {
    setIsSheetOpen(false);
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm border border-gray-200 p-0">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="bg-red-700 rounded-md hover:bg-red-800 text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-gray-900">
                      Notice Board
                    </h1>
                    <Badge className="bg-red-100 text-red-700 border-red-200">
                      <Bell className="w-3 h-3 mr-1" />
                      {statistics.all}
                    </Badge>
                  </div>
                  <p className="text-sm hidden sm:block text-gray-600 mt-1">
                    Manage and broadcast notices to teachers and students
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                {/* Audience Filter */}
                <Select
                  value={audienceFilter}
                  onValueChange={setAudienceFilter}
                >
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
                </Select>

                {/* Create Notice Button */}
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <Button
                      className="bg-red-700 hover:bg-red-800 text-white flex-1"
                      onClick={handleCreateNotice}
                    >
                      <Plus className="h-4 w-4" />
                      Create Notice
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="right"
                    className="!w-full md:!w-[500px] !max-w-none p-0 border-gray-200 [&>button.absolute]:hidden"
                  >
                    <NoticeForm
                      notice={editingNotice}
                      onClose={handleCloseSheet}
                      onSuccess={handleFormSuccess}
                      createNotice={createNotice}
                      updateNotice={updateNotice}
                    />
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </CardContent>
        </Card>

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

        {/* Notices Grid */}
        {filteredNotices.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {audienceFilter === "all"
                  ? "All Notices"
                  : `${getFilterLabel(audienceFilter)} Notices`}
              </h2>
              <Badge variant="outline" className="text-gray-600">
                {filteredNotices.length} total
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredNotices.map((notice) => (
                <NoticeCard
                  key={notice._id}
                  notice={notice}
                  onEdit={handleEditNotice}
                  onDelete={handleDeleteNotice}
                  onView={handleViewNotice}
                />
              ))}
            </div>
          </div>
        ) : (
          <NoNotices
            handleCreateNotice={handleCreateNotice}
            audienceFilter={audienceFilter}
            getFilterLabel={getFilterLabel}
            setAudienceFilter={setAudienceFilter}
          />
        )}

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
                  <Button
                    className="bg-red-700 hover:bg-red-800"
                    onClick={() => {
                      setIsViewDialogOpen(false);
                      handleEditNotice(viewingNotice);
                    }}
                  >
                    Edit Notice
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
