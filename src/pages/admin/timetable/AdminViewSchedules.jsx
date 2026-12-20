import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  BookOpen,
  Calendar,
  Edit,
  Hotel,
  PartyPopper,
  Plus,
  Repeat,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  deleteScheduleById,
  getAllSchedules,
  updateScheduleById,
} from "@/services/schedule.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminViewScheduleHeader from "@/components/admin/timetable/schedules/AdminViewScheduleHeader";
import { useQueryParam } from "@/hooks/useSearchQueryState";

const SCHEDULE_TYPES = [
  {
    value: "holiday",
    label: "Holiday",
    icon: Hotel,
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    value: "event",
    label: "Event",
    icon: PartyPopper,
    badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
  },
  {
    value: "meeting",
    label: "Meeting",
    icon: Users,
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
  },
  {
    value: "exam",
    label: "Exam",
    icon: BookOpen,
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
];

function toInputDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().split("T")[0];
}

function formatDate(dateString) {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function AdminViewSchedules() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [schedules, setSchedules] = useState([]);

  const [searchQuery, setSearchQuery] = useQueryParam("q", "");
  const [typeFilter, setTypeFilter] = useQueryParam("type", "all");

  // Edit modal state
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    type: "event",
    date: "",
    validFrom: "",
    validTill: "",
    startTime: "",
    endTime: "",
    allDay: false,
    isRecurring: false,
  });

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingSchedule, setDeletingSchedule] = useState(null);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    setLoading(true);
    try {
      const data = await getAllSchedules();
      setSchedules(data || []);
    } catch (error) {
      console.error("Error fetching schedules:", error);
      toast.error("Failed to fetch schedules");
    } finally {
      setLoading(false);
    }
  };

  const filteredSchedules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return schedules.filter((schedule) => {
      const matchesType =
        typeFilter === "all" || schedule.type === typeFilter;
      const matchesQuery =
        !query ||
        schedule.title?.toLowerCase().includes(query) ||
        schedule.description?.toLowerCase().includes(query);
      return matchesType && matchesQuery;
    });
  }, [schedules, searchQuery, typeFilter]);

  const handleEditClick = (schedule) => {
    setEditingSchedule(schedule);
    setEditForm({
      title: schedule.title || "",
      description: schedule.description || "",
      type: schedule.type || "event",
      date: toInputDate(schedule.date),
      validFrom: toInputDate(schedule.validFrom),
      validTill: toInputDate(schedule.validTill),
      startTime: schedule.startTime || "",
      endTime: schedule.endTime || "",
      allDay: Boolean(schedule.allDay),
      isRecurring: Boolean(schedule.isRecurring),
    });
    setIsEditOpen(true);
  };

  const handleEditChange = (field, value) => {
    if (field === "type" && value === "holiday") {
      setEditForm((prev) => ({
        ...prev,
        [field]: value,
        allDay: true,
        startTime: "",
        endTime: "",
      }));
      return;
    }

    if (field === "allDay" && value === true) {
      setEditForm((prev) => ({
        ...prev,
        [field]: value,
        startTime: "",
        endTime: "",
      }));
      return;
    }

    setEditForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEditSubmit = async () => {
    if (!editForm.title || !editForm.type) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!editForm.isRecurring && !editForm.date) {
      toast.error("Please select a schedule date");
      return;
    }

    if (editForm.isRecurring && !editForm.validFrom) {
      toast.error("Please provide Valid From date for recurring schedule");
      return;
    }

    if (
      editForm.validFrom &&
      editForm.validTill &&
      new Date(editForm.validFrom) > new Date(editForm.validTill)
    ) {
      toast.error("Valid from date must be before valid till date");
      return;
    }

    if (!editForm.allDay) {
      if (!editForm.startTime || !editForm.endTime) {
        toast.error("Please provide start and end times for non-all-day events");
        return;
      }
      if (editForm.endTime <= editForm.startTime) {
        toast.error("End time must be after start time");
        return;
      }
    }

    setSubmitting(true);
    try {
      const updatedData = {
        title: editForm.title,
        description: editForm.description,
        type: editForm.type,
        allDay: editForm.allDay,
      };

      if (editForm.isRecurring) {
        updatedData.validFrom = editForm.validFrom;
        if (editForm.validTill) updatedData.validTill = editForm.validTill;
      } else {
        updatedData.date = editForm.date;
      }

      if (!editForm.allDay) {
        updatedData.startTime = editForm.startTime;
        updatedData.endTime = editForm.endTime;
      }

      const result = await updateScheduleById(editingSchedule._id, updatedData);
      if (result) {
        setIsEditOpen(false);
        setEditingSchedule(null);
        fetchSchedules();
      }
    } catch (error) {
      console.error("Error updating schedule:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteClick = (schedule) => {
    setDeletingSchedule(schedule);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingSchedule) return;
    try {
      const result = await deleteScheduleById(deletingSchedule._id);
      if (result) {
        setIsDeleteOpen(false);
        setDeletingSchedule(null);
        fetchSchedules();
      }
    } catch (error) {
      console.error("Error deleting schedule:", error);
    }
  };

  const getTypeInfo = (type) => {
    return SCHEDULE_TYPES.find((t) => t.value === type) || SCHEDULE_TYPES[1];
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminViewScheduleHeader
          elements={[
            <Button
              key="calendar"
              variant="outline"
              onClick={() => navigate("/school/timetable/calendar")}
              className="gap-2"
            >
              <Calendar className="h-4 w-4" />
              Calendar
            </Button>,
            <Button
              key="add"
              variant="primary"
              onClick={() => navigate("/school/timetable/schedules")}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Schedule
            </Button>,
          ]}
        />

        {/* Filter Bar */}
        <Card className="shadow-sm border border-[var(--color-border)] p-0">
          <CardContent className="p-4 space-y-3">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  type="text"
                  placeholder="Search schedules by title or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-10 bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant={typeFilter === "all" ? "primary" : "outline"}
                  onClick={() => setTypeFilter("all")}
                  className="h-8 text-xs"
                >
                  All ({schedules.length})
                </Button>
                {SCHEDULE_TYPES.map((type) => {
                  const Icon = type.icon;
                  const count = schedules.filter(
                    (s) => s.type === type.value
                  ).length;
                  return (
                    <Button
                      key={type.value}
                      type="button"
                      size="sm"
                      variant={typeFilter === type.value ? "primary" : "outline"}
                      onClick={() => setTypeFilter(type.value)}
                      className="h-8 text-xs gap-1"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {type.label} ({count})
                    </Button>
                  );
                })}
                {(searchQuery || typeFilter !== "all") && (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setSearchQuery("");
                      setTypeFilter("all");
                    }}
                    className="h-8 text-xs gap-1"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Schedules Table */}
        <DataTable
          title="All Schedules"
          titleIcon={<Calendar className="h-4 w-4 text-[var(--color-primary)]" />}
          headerBadge={`${filteredSchedules.length} Schedules`}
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
              label: "Title & Notes",
              render: (schedule) => (
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm text-gray-900">
                      {schedule.title}
                    </span>
                    {schedule.isRecurring && (
                      <Badge
                        variant="outline"
                        className="text-[11px] bg-gray-50 text-gray-700 gap-1"
                      >
                        <Repeat className="h-3 w-3" />
                        Recurring
                      </Badge>
                    )}
                  </div>
                  {schedule.description && (
                    <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">
                      {schedule.description}
                    </p>
                  )}
                </div>
              ),
            },
            {
              key: "type",
              label: "Type",
              render: (schedule) => {
                const typeInfo = getTypeInfo(schedule.type);
                const TypeIcon = typeInfo.icon;
                return (
                  <Badge
                    variant="outline"
                    className={`${typeInfo.badgeClass} text-xs px-2.5 py-0.5 font-medium`}
                  >
                    <TypeIcon className="h-3 w-3 mr-1" />
                    {typeInfo.label}
                  </Badge>
                );
              },
            },
            {
              key: "date",
              label: "Date / Range",
              className: "text-xs text-gray-700 font-medium",
              render: (schedule) =>
                schedule.isRecurring
                  ? `${formatDate(schedule.validFrom)} – ${formatDate(schedule.validTill)}`
                  : formatDate(schedule.date),
            },
            {
              key: "time",
              label: "Timing",
              className: "text-xs text-gray-600 font-medium",
              render: (schedule) =>
                schedule.allDay ? (
                  <Badge variant="outline" className="text-xs bg-gray-50">
                    All Day
                  </Badge>
                ) : schedule.startTime && schedule.endTime ? (
                  `${schedule.startTime} – ${schedule.endTime}`
                ) : (
                  "N/A"
                ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (schedule) => (
                <div className="flex justify-end gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEditClick(schedule)}
                    className="h-8 text-xs"
                  >
                    <Edit className="h-3.5 w-3.5 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleDeleteClick(schedule)}
                    className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5 mr-1" />
                    Delete
                  </Button>
                </div>
              ),
            },
          ]}
          data={filteredSchedules}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No schedules found matching your filters."
          emptyIcon={<Calendar className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* Unified Edit Modal */}
        <Modal
          isOpen={isEditOpen}
          onClose={() => !submitting && setIsEditOpen(false)}
          title="Edit Schedule"
          subtitle="Update schedule title, category, dates, or time slot"
          maxWidth="max-w-lg"
          footer={
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditOpen(false)}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={handleEditSubmit}
                disabled={submitting}
              >
                {submitting ? "Updating..." : "Update Schedule"}
              </Button>
            </>
          }
        >
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium">Type *</Label>
              <Select
                value={editForm.type}
                onValueChange={(value) => handleEditChange("type", value)}
                disabled={submitting}
              >
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SCHEDULE_TYPES.map((type) => {
                    const Icon = type.icon;
                    return (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          {type.label}
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="editAllDay"
                checked={editForm.allDay}
                onCheckedChange={(checked) => handleEditChange("allDay", checked)}
                disabled={submitting || editForm.type === "holiday"}
              />
              <Label htmlFor="editAllDay" className="text-sm cursor-pointer">
                All Day Event
              </Label>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Title *</Label>
              <Input
                type="text"
                value={editForm.title}
                onChange={(e) => handleEditChange("title", e.target.value)}
                disabled={submitting}
                className="h-10"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Description</Label>
              <Textarea
                value={editForm.description}
                onChange={(e) => handleEditChange("description", e.target.value)}
                disabled={submitting}
                rows={3}
              />
            </div>

            {editForm.isRecurring ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Valid From *</Label>
                  <Input
                    type="date"
                    value={editForm.validFrom}
                    onChange={(e) =>
                      handleEditChange("validFrom", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Valid Till</Label>
                  <Input
                    type="date"
                    value={editForm.validTill}
                    onChange={(e) =>
                      handleEditChange("validTill", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <Label className="text-sm font-medium">Date *</Label>
                <Input
                  type="date"
                  value={editForm.date}
                  onChange={(e) => handleEditChange("date", e.target.value)}
                  disabled={submitting}
                  className="h-10"
                />
              </div>
            )}

            {!editForm.allDay && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Start Time *</Label>
                  <Input
                    type="time"
                    value={editForm.startTime}
                    onChange={(e) =>
                      handleEditChange("startTime", e.target.value)
                    }
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium">End Time *</Label>
                  <Input
                    type="time"
                    value={editForm.endTime}
                    onChange={(e) => handleEditChange("endTime", e.target.value)}
                    disabled={submitting}
                    className="h-10"
                  />
                </div>
              </div>
            )}
          </div>
        </Modal>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Schedule?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-900">
                  {deletingSchedule?.title}
                </span>
                ? This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
