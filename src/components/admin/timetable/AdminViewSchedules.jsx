import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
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
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
  Calendar,
  Edit,
  Trash2,
  ArrowLeft,
  PartyPopper,
  Hotel,
  Users,
  BookOpen,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  getAllSchedules,
  updateScheduleById,
  deleteScheduleById,
} from "@/services/schedule.service";
import { useNavigate } from "react-router-dom";

const SCHEDULE_TYPES = [
  { value: "holiday", label: "Holiday", icon: Hotel, color: "bg-orange-500" },
  { value: "event", label: "Event", icon: PartyPopper, color: "bg-purple-500" },
  { value: "meeting", label: "Meeting", icon: Users, color: "bg-blue-500" },
  { value: "exam", label: "Exam", icon: BookOpen, color: "bg-green-500" },
];

export default function AdminViewSchedules() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [schedules, setSchedules] = useState([]);
  const navigate = useNavigate();

  // Edit sheet state
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    type: "event",
    date: "",
    startTime: "",
    endTime: "",
    allDay: false,
  });

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingSchedule, setDeletingSchedule] = useState(null);

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    setLoading(true);
    setSchedules([]);

    try {
      const schedulesData = await getAllSchedules();
      setSchedules(schedulesData || []);
    } catch (error) {
      console.error("Error fetching schedules:", error);
      toast.error("Failed to load schedules");
      setSchedules([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (schedule) => {
    setEditingSchedule(schedule);
    setEditForm({
      title: schedule.title || "",
      description: schedule.description || "",
      type: schedule.type || "event",
      date: schedule.date || "",
      startTime: schedule.startTime || "",
      endTime: schedule.endTime || "",
      allDay: schedule.allDay || false,
    });
    setIsEditOpen(true);
  };

  const handleEditChange = (field, value) => {
    // If type changes to holiday, set allDay to true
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

    // If allDay is toggled, clear times if set to true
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
    if (!editForm.title || !editForm.type || !editForm.date) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!editForm.allDay && (!editForm.startTime || !editForm.endTime)) {
      toast.error("Please provide start and end times for non-all-day events");
      return;
    }

    setSubmitting(true);

    try {
      const updatedData = {
        title: editForm.title,
        description: editForm.description,
        type: editForm.type,
        date: editForm.date,
        allDay: editForm.allDay,
      };

      // Add times if not all-day
      if (!editForm.allDay) {
        updatedData.startTime = editForm.startTime;
        updatedData.endTime = editForm.endTime;
      }

      const result = await updateScheduleById(editingSchedule._id, updatedData);

      if (result) {
        toast.success("Schedule updated successfully!");
        setIsEditOpen(false);
        setEditingSchedule(null);
        fetchSchedules();
      } else {
        toast.error("Failed to update schedule");
      }
    } catch (error) {
      console.error("Error updating schedule:", error);
      toast.error("Failed to update schedule");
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
        toast.success("Schedule deleted successfully!");
        setIsDeleteOpen(false);
        setDeletingSchedule(null);
        fetchSchedules();
      } else {
        toast.error("Failed to delete schedule");
      }
    } catch (error) {
      console.error("Error deleting schedule:", error);
      toast.error("Failed to delete schedule");
    }
  };

  const getTypeInfo = (type) => {
    return SCHEDULE_TYPES.find((t) => t.value === type) || SCHEDULE_TYPES[1];
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-purple-700 mx-auto"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Manage Schedules
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    View, edit, and delete schedules
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Schedules Table */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            {schedules.length === 0 ? (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">No schedules found</p>
                <p className="text-sm text-gray-500 mt-1">
                  No schedules have been added yet.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">#</TableHead>
                      <TableHead className="font-semibold">Title</TableHead>
                      <TableHead className="font-semibold">Type</TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold">Time</TableHead>
                      <TableHead className="font-semibold">All Day</TableHead>
                      <TableHead className="font-semibold text-right">
                        Actions
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {schedules.map((schedule, index) => {
                      const typeInfo = getTypeInfo(schedule.type);
                      const TypeIcon = typeInfo.icon;

                      return (
                        <TableRow key={schedule._id}>
                          <TableCell className="font-medium">
                            {index + 1}
                          </TableCell>
                          <TableCell className="font-medium">
                            {schedule.title}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="secondary"
                              className={`${typeInfo.color} text-white`}
                            >
                              <TypeIcon className="h-3 w-3 mr-1" />
                              {typeInfo.label}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatDate(schedule.date)}</TableCell>
                          <TableCell>
                            {schedule.allDay
                              ? "All Day"
                              : schedule.startTime && schedule.endTime
                              ? `${schedule.startTime} - ${schedule.endTime}`
                              : "N/A"}
                          </TableCell>
                          <TableCell>
                            {schedule.allDay ? (
                              <Badge variant="outline" className="bg-blue-50">
                                Yes
                              </Badge>
                            ) : (
                              <Badge variant="outline">No</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEditClick(schedule)}
                                className="border-blue-600 text-blue-600 hover:bg-blue-50"
                              >
                                <Edit className="h-4 w-4 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleDeleteClick(schedule)}
                                className="border-red-600 text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Edit Sheet */}
        <Sheet open={isEditOpen} onOpenChange={setIsEditOpen}>
          <SheetContent className="w-full sm:max-w-xl overflow-y-auto p-0">
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-b border-gray-200 px-6 py-5">
              <SheetHeader>
                <SheetTitle className="text-2xl font-bold text-gray-900">
                  Edit Schedule
                </SheetTitle>
                <SheetDescription className="text-gray-600 mt-1">
                  Update the schedule details
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="px-6 py-6 space-y-5">
              {/* Type */}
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

              {/* All Day */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="editAllDay"
                  checked={editForm.allDay}
                  onCheckedChange={(checked) =>
                    handleEditChange("allDay", checked)
                  }
                  disabled={submitting || editForm.type === "holiday"}
                />
                <Label htmlFor="editAllDay" className="text-sm cursor-pointer">
                  All Day Event
                </Label>
              </div>

              {/* Title */}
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

              {/* Description */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">Description</Label>
                <Textarea
                  value={editForm.description}
                  onChange={(e) =>
                    handleEditChange("description", e.target.value)
                  }
                  disabled={submitting}
                  className="min-h-[80px]"
                />
              </div>

              {/* Date */}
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

              {/* Time Fields */}
              {!editForm.allDay && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4 text-purple-700" />
                      Start Time *
                    </Label>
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
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Clock className="h-4 w-4 text-purple-700" />
                      End Time *
                    </Label>
                    <Input
                      type="time"
                      value={editForm.endTime}
                      onChange={(e) =>
                        handleEditChange("endTime", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t">
                <Button
                  onClick={handleEditSubmit}
                  disabled={submitting}
                  className="flex-1 bg-purple-700 hover:bg-purple-800 h-11"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Updating...
                    </>
                  ) : (
                    "Update Schedule"
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setIsEditOpen(false)}
                  disabled={submitting}
                  className="h-11 px-6"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the schedule{" "}
                <span className="font-semibold">
                  "{deletingSchedule?.title}"
                </span>
                . This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Schedule
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
