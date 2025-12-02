/* eslint-disable no-unused-vars */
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
  Calendar,
  Plus,
  Trash2,
  PartyPopper,
  Hotel,
  Users,
  BookOpen,
  Repeat,
  Clock,
  Eye,
  CalendarCheck,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { createSchedule } from "@/services/schedule.service";
import { useNavigate } from "react-router-dom";

const SCHEDULE_TYPES = [
  { value: "holiday", label: "Holiday", icon: Hotel },
  { value: "event", label: "Event", icon: PartyPopper },
  { value: "meeting", label: "Meeting", icon: Users },
  { value: "exam", label: "Exam", icon: BookOpen },
];

const FREQUENCIES = [
  { value: "DAILY", label: "Daily" },
  { value: "WEEKLY", label: "Weekly" },
  { value: "MONTHLY", label: "Monthly" },
  { value: "YEARLY", label: "Yearly" },
];

const DAYS_OF_WEEK = [
  { value: "MO", label: "Mon" },
  { value: "TU", label: "Tue" },
  { value: "WE", label: "Wed" },
  { value: "TH", label: "Thu" },
  { value: "FR", label: "Fri" },
  { value: "SA", label: "Sat" },
  { value: "SU", label: "Sun" },
];

const initialScheduleState = {
  title: "",
  description: "",
  type: "event",
  date: "",
  startTime: "",
  endTime: "",
  allDay: false,
  recurrence: {
    frequency: "WEEKLY",
    interval: 1,
    byweekday: [],
    count: "",
    until: "",
  },
};

const initialGlobalRecurrence = {
  frequency: "WEEKLY",
  interval: 1,
  byweekday: [],
  count: "",
  until: "",
};

export default function AdminSchedules() {
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [schedules, setSchedules] = useState([{ ...initialScheduleState }]);
  const [isRecurring, setIsRecurring] = useState(false);
  const [useSingleRule, setUseSingleRule] = useState(true);
  const [globalRecurrence, setGlobalRecurrence] = useState(
    initialGlobalRecurrence
  );
  const [validFrom, setValidFrom] = useState("");
  const [validTill, setValidTill] = useState("");
  const navigate = useNavigate();

  // Build RRULE string function
  const buildRRule = (recurrence) => {
    if (!recurrence) return "";

    const parts = [];
    parts.push(`FREQ=${recurrence.frequency}`);

    if (recurrence.interval > 1) {
      parts.push(`INTERVAL=${recurrence.interval}`);
    }

    if (recurrence.frequency === "WEEKLY" && recurrence.byweekday.length > 0) {
      parts.push(`BYDAY=${recurrence.byweekday.join(",")}`);
    }

    if (recurrence.count) {
      parts.push(`COUNT=${recurrence.count}`);
    } else if (recurrence.until) {
      const untilDate = new Date(recurrence.until);
      const formatted = untilDate.toISOString().split("T")[0].replace(/-/g, "");
      parts.push(`UNTIL=${formatted}`);
    }

    return parts.join(";");
  };

  const handleScheduleChange = (index, field, value) => {
    const updatedSchedules = [...schedules];

    if (field === "type" && value === "holiday") {
      updatedSchedules[index].allDay = true;
    }

    if (field === "allDay" && value === true) {
      updatedSchedules[index].startTime = "";
      updatedSchedules[index].endTime = "";
    }

    updatedSchedules[index][field] = value;
    setSchedules(updatedSchedules);
  };

  const handleScheduleRecurrenceChange = (index, field, value) => {
    const updatedSchedules = [...schedules];
    updatedSchedules[index].recurrence[field] = value;
    setSchedules(updatedSchedules);
  };

  const toggleScheduleWeekday = (index, day) => {
    const updatedSchedules = [...schedules];
    const current = updatedSchedules[index].recurrence.byweekday || [];
    const updated = current.includes(day)
      ? current.filter((d) => d !== day)
      : [...current, day];
    updatedSchedules[index].recurrence.byweekday = updated;
    setSchedules(updatedSchedules);
  };

  const handleGlobalRecurrenceChange = (field, value) => {
    setGlobalRecurrence((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const toggleGlobalWeekday = (day) => {
    setGlobalRecurrence((prev) => {
      const current = prev.byweekday || [];
      const updated = current.includes(day)
        ? current.filter((d) => d !== day)
        : [...current, day];
      return { ...prev, byweekday: updated };
    });
  };

  const handleAddSchedule = () => {
    setSchedules([...schedules, { ...initialScheduleState }]);
  };

  const handleRemoveSchedule = (index) => {
    if (schedules.length === 1) {
      toast.error("At least one schedule is required");
      return;
    }
    setSchedules(schedules.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const invalidSchedules = schedules.filter((schedule) => {
      if (!schedule.title || !schedule.type) return true;

      if (!isRecurring && !schedule.date) return true;

      if (
        !isRecurring &&
        !schedule.allDay &&
        (!schedule.startTime || !schedule.endTime)
      )
        return true;

      if (
        isRecurring &&
        !schedule.allDay &&
        (!schedule.startTime || !schedule.endTime)
      )
        return true;

      return false;
    });

    if (invalidSchedules.length > 0) {
      toast.error("Please fill all required fields for each schedule");
      return;
    }

    if (isRecurring) {
      if (!validFrom || !validTill) {
        toast.error(
          "Please select valid from and valid till dates for recurring schedules"
        );
        return;
      }

      if (new Date(validFrom) > new Date(validTill)) {
        toast.error("Valid from date must be before valid till date");
        return;
      }

      if (useSingleRule) {
        if (
          globalRecurrence.frequency === "WEEKLY" &&
          globalRecurrence.byweekday.length === 0
        ) {
          toast.error("Please select at least one day for weekly recurrence");
          return;
        }
        if (!globalRecurrence.count && !globalRecurrence.until) {
          toast.error("Please specify either count or end date for recurrence");
          return;
        }
      } else {
        for (const schedule of schedules) {
          if (
            schedule.recurrence.frequency === "WEEKLY" &&
            schedule.recurrence.byweekday.length === 0
          ) {
            toast.error(
              "Please select at least one day for weekly recurrence in all schedules"
            );
            return;
          }
          if (!schedule.recurrence.count && !schedule.recurrence.until) {
            toast.error(
              "Please specify either count or end date for recurrence in all schedules"
            );
            return;
          }
        }
      }
    }

    setSubmitting(true);

    try {
      const schedulePromises = schedules.map((schedule) => {
        const scheduleData = {
          title: schedule.title,
          description: schedule.description,
          type: schedule.type,
          allDay: schedule.allDay,
          isRecurring: isRecurring,
        };

        if (isRecurring) {
          scheduleData.validFrom = validFrom;
          scheduleData.validTill = validTill;

          if (!schedule.allDay) {
            scheduleData.startTime = schedule.startTime;
            scheduleData.endTime = schedule.endTime;
          }
        } else {
          scheduleData.date = schedule.date;

          if (!schedule.allDay) {
            scheduleData.startTime = schedule.startTime;
            scheduleData.endTime = schedule.endTime;
          }
        }

        if (isRecurring) {
          scheduleData.rrule = useSingleRule
            ? buildRRule(globalRecurrence)
            : buildRRule(schedule.recurrence);
        }

        return createSchedule(scheduleData);
      });

      const results = await Promise.all(schedulePromises);

      if (results.every((result) => result)) {
        toast.success(
          `${schedules.length} schedule${
            schedules.length > 1 ? "s" : ""
          } added successfully!`
        );
        handleReset();
      } else {
        toast.error("Some schedules failed to add");
      }
    } catch (error) {
      console.error("Error adding schedules:", error);
      toast.error("Failed to add schedules");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSchedules([{ ...initialScheduleState }]);
    setIsRecurring(false);
    setUseSingleRule(true);
    setGlobalRecurrence(initialGlobalRecurrence);
    setValidFrom("");
    setValidTill("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-between sm:flex-row gap-4">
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
                  <p className="text-sm text-gray-600 mt-1">Add schedules</p>
                </div>
              </div>
              <Button
                onClick={() => navigate("/school/timetable/view-schedules")}
                className="bg-red-700 hover:bg-red-800"
              >
                <Eye className="h-4 w-4" /> View Schedules
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Add Schedules Form */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Plus className="h-5 w-5 text-purple-700" />
                Add New Schedules
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Fill in the details to create one or more schedules
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Recurring Options - Moved to top */}
              <div className="border-2 border-blue-200 rounded-lg p-5 bg-blue-50">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="isRecurring"
                    checked={isRecurring}
                    onCheckedChange={setIsRecurring}
                  />
                  <Label
                    htmlFor="isRecurring"
                    className="text-sm font-medium cursor-pointer flex items-center gap-2"
                  >
                    <Repeat className="h-4 w-4" />
                    Recurring Schedules
                  </Label>
                </div>

                {isRecurring && (
                  <div className="mt-4 space-y-4">
                    {/* Validity Dates */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <CalendarCheck className="h-4 w-4 text-blue-700" />
                          Valid From *
                        </Label>
                        <Input
                          type="date"
                          value={validFrom}
                          onChange={(e) => setValidFrom(e.target.value)}
                          disabled={submitting}
                          className="h-10 bg-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-medium flex items-center gap-2">
                          <CalendarCheck className="h-4 w-4 text-blue-700" />
                          Valid Till *
                        </Label>
                        <Input
                          type="date"
                          value={validTill}
                          onChange={(e) => setValidTill(e.target.value)}
                          disabled={submitting}
                          className="h-10 bg-white"
                        />
                      </div>
                    </div>

                    {/* Single Rule Checkbox */}
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="useSingleRule"
                        checked={useSingleRule}
                        onCheckedChange={setUseSingleRule}
                      />
                      <Label
                        htmlFor="useSingleRule"
                        className="text-sm cursor-pointer text-gray-700"
                      >
                        Use same recurrence rule for all schedules
                      </Label>
                    </div>

                    {/* Global Recurrence Settings */}
                    {useSingleRule && (
                      <div className="border-2 border-orange-200 rounded-lg p-5 space-y-4 bg-orange-50/30">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          <Repeat className="h-4 w-4 text-orange-700" />
                          Recurrence Settings for All Schedules
                        </h3>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium">
                            Repeats *
                          </Label>
                          <Select
                            value={globalRecurrence.frequency}
                            onValueChange={(value) =>
                              handleGlobalRecurrenceChange("frequency", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {FREQUENCIES.map((freq) => (
                                <SelectItem key={freq.value} value={freq.value}>
                                  {freq.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-sm font-medium">
                            Interval
                          </Label>
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              min="1"
                              value={globalRecurrence.interval}
                              onChange={(e) =>
                                handleGlobalRecurrenceChange(
                                  "interval",
                                  e.target.value
                                )
                              }
                              className="w-20"
                            />
                            <span className="text-sm text-gray-600">
                              {globalRecurrence.frequency.toLowerCase()}
                              {globalRecurrence.interval > 1 ? "s" : ""}
                            </span>
                          </div>
                        </div>

                        {globalRecurrence.frequency === "WEEKLY" && (
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">
                              Repeat On *
                            </Label>
                            <div className="flex flex-wrap gap-2">
                              {DAYS_OF_WEEK.map((day) => (
                                <Button
                                  key={day.value}
                                  type="button"
                                  size="sm"
                                  variant={
                                    globalRecurrence.byweekday.includes(
                                      day.value
                                    )
                                      ? "default"
                                      : "outline"
                                  }
                                  onClick={() => toggleGlobalWeekday(day.value)}
                                  className={
                                    globalRecurrence.byweekday.includes(
                                      day.value
                                    )
                                      ? "bg-orange-700 hover:bg-orange-800"
                                      : ""
                                  }
                                >
                                  {day.label}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">
                              After occurrences
                            </Label>
                            <Input
                              type="number"
                              min="1"
                              placeholder="10"
                              value={globalRecurrence.count}
                              onChange={(e) =>
                                handleGlobalRecurrenceChange(
                                  "count",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm font-medium">
                              On date
                            </Label>
                            <Input
                              type="date"
                              value={globalRecurrence.until}
                              onChange={(e) =>
                                handleGlobalRecurrenceChange(
                                  "until",
                                  e.target.value
                                )
                              }
                            />
                          </div>
                        </div>
                        <p className="text-xs text-orange-700">
                          Choose either number of occurrences or end date
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Schedules List */}
              <div className="space-y-6">
                {schedules.map((schedule, index) => (
                  <div
                    key={index}
                    className="border-2 border-gray-200 rounded-lg p-5 space-y-5 bg-white"
                  >
                    <div className="flex items-center justify-between pb-3 border-b">
                      <div className="flex items-center gap-2">
                        <div className="bg-red-700 text-white rounded-full h-8 w-8 flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <h3 className="font-semibold text-gray-900">
                          Schedule {index + 1}
                        </h3>
                      </div>
                      {schedules.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveSchedule(index)}
                          disabled={submitting}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Type *</Label>
                        <Select
                          value={schedule.type}
                          onValueChange={(value) =>
                            handleScheduleChange(index, "type", value)
                          }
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

                      <div className="space-y-2 flex items-end">
                        <div className="flex items-center space-x-2 h-10">
                          <Checkbox
                            id={`allDay-${index}`}
                            checked={schedule.allDay}
                            onCheckedChange={(checked) =>
                              handleScheduleChange(index, "allDay", checked)
                            }
                            disabled={submitting || schedule.type === "holiday"}
                          />
                          <Label
                            htmlFor={`allDay-${index}`}
                            className="text-sm cursor-pointer"
                          >
                            All Day Event
                          </Label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Title *</Label>
                      <Input
                        type="text"
                        placeholder="Enter schedule title"
                        value={schedule.title}
                        onChange={(e) =>
                          handleScheduleChange(index, "title", e.target.value)
                        }
                        disabled={submitting}
                        className="h-10"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Description</Label>
                      <Textarea
                        placeholder="Enter description (optional)"
                        value={schedule.description}
                        onChange={(e) =>
                          handleScheduleChange(
                            index,
                            "description",
                            e.target.value
                          )
                        }
                        disabled={submitting}
                        className="min-h-[60px]"
                      />
                    </div>

                    {/* Date/Times Section */}
                    {!isRecurring && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Date *</Label>
                          <Input
                            type="date"
                            value={schedule.date}
                            onChange={(e) =>
                              handleScheduleChange(
                                index,
                                "date",
                                e.target.value
                              )
                            }
                            disabled={submitting}
                            className="h-10"
                          />
                        </div>

                        {!schedule.allDay && (
                          <>
                            <div className="space-y-2">
                              <Label className="text-sm font-medium flex items-center gap-2">
                                <Clock className="h-4 w-4 text-purple-700" />
                                Start Time *
                              </Label>
                              <Input
                                type="time"
                                value={schedule.startTime}
                                onChange={(e) =>
                                  handleScheduleChange(
                                    index,
                                    "startTime",
                                    e.target.value
                                  )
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
                                value={schedule.endTime}
                                onChange={(e) =>
                                  handleScheduleChange(
                                    index,
                                    "endTime",
                                    e.target.value
                                  )
                                }
                                disabled={submitting}
                                className="h-10"
                              />
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {isRecurring && !schedule.allDay && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="text-sm font-medium flex items-center gap-2">
                            <Clock className="h-4 w-4 text-purple-700" />
                            Start Time *
                          </Label>
                          <Input
                            type="time"
                            value={schedule.startTime}
                            onChange={(e) =>
                              handleScheduleChange(
                                index,
                                "startTime",
                                e.target.value
                              )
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
                            value={schedule.endTime}
                            onChange={(e) =>
                              handleScheduleChange(
                                index,
                                "endTime",
                                e.target.value
                              )
                            }
                            disabled={submitting}
                            className="h-10"
                          />
                        </div>
                      </div>
                    )}

                    {/* Individual Recurrence */}
                    {isRecurring && !useSingleRule && (
                      <div className="border-t pt-4 mt-4 space-y-4">
                        <h4 className="font-medium text-sm flex items-center gap-2">
                          <Repeat className="h-4 w-4 text-orange-700" />
                          Recurrence for Schedule {index + 1}
                        </h4>

                        <div className="space-y-2">
                          <Label className="text-xs">Repeats *</Label>
                          <Select
                            value={schedule.recurrence.frequency}
                            onValueChange={(value) =>
                              handleScheduleRecurrenceChange(
                                index,
                                "frequency",
                                value
                              )
                            }
                          >
                            <SelectTrigger className="h-9">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {FREQUENCIES.map((freq) => (
                                <SelectItem key={freq.value} value={freq.value}>
                                  {freq.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-xs">Interval</Label>
                            <Input
                              type="number"
                              min="1"
                              value={schedule.recurrence.interval}
                              onChange={(e) =>
                                handleScheduleRecurrenceChange(
                                  index,
                                  "interval",
                                  e.target.value
                                )
                              }
                              className="h-9"
                            />
                          </div>
                        </div>

                        {schedule.recurrence.frequency === "WEEKLY" && (
                          <div className="space-y-2">
                            <Label className="text-xs">Repeat On *</Label>
                            <div className="flex flex-wrap gap-2">
                              {DAYS_OF_WEEK.map((day) => (
                                <Button
                                  key={day.value}
                                  type="button"
                                  size="sm"
                                  variant={
                                    schedule.recurrence.byweekday?.includes(
                                      day.value
                                    )
                                      ? "default"
                                      : "outline"
                                  }
                                  onClick={() =>
                                    toggleScheduleWeekday(index, day.value)
                                  }
                                  className={
                                    schedule.recurrence.byweekday?.includes(
                                      day.value
                                    )
                                      ? "bg-orange-700 hover:bg-orange-800 h-8 text-xs"
                                      : "h-8 text-xs"
                                  }
                                >
                                  {day.label}
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-xs">Count</Label>
                            <Input
                              type="number"
                              min="1"
                              placeholder="10"
                              value={schedule.recurrence.count}
                              onChange={(e) =>
                                handleScheduleRecurrenceChange(
                                  index,
                                  "count",
                                  e.target.value
                                )
                              }
                              className="h-9"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs">Until Date</Label>
                            <Input
                              type="date"
                              value={schedule.recurrence.until}
                              onChange={(e) =>
                                handleScheduleRecurrenceChange(
                                  index,
                                  "until",
                                  e.target.value
                                )
                              }
                              className="h-9"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleAddSchedule}
                disabled={submitting}
                className="w-full border-dashed border-2 hover:border-purple-700 hover:bg-purple-50"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Another Schedule
              </Button>

              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 bg-red-700 hover:bg-red-800 h-11 font-semibold"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                      Adding {schedules.length} Schedule
                      {schedules.length > 1 ? "s" : ""}...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Add {schedules.length} Schedule
                      {schedules.length > 1 ? "s" : ""}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  disabled={submitting}
                  className="h-11 px-8"
                >
                  Reset All
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="shadow-sm bg-purple-50 border-purple-200 p-0">
          <CardContent className="p-4">
            <p className="text-sm text-purple-900">
              <span className="font-semibold">💡 Tip:</span> For recurring
              schedules, set validity dates to define when the recurrence is
              active. For non-recurring schedules, just select a specific date.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
