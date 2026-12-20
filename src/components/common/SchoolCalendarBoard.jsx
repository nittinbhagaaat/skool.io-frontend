import { useMemo, useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import rrulePlugin from "@fullcalendar/rrule";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Calendar as CalendarIcon,
  Clock,
  GraduationCap,
  Hotel,
  PartyPopper,
  Repeat,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import CommonHeader from "@/components/common/CommonHeader";
import Modal from "@/components/common/Modal";
import LoadingComponent from "@/components/common/LoadingComponent";
import { useQueryParam } from "@/hooks/useSearchQueryState";
import { formatClassLabel } from "@/utils/formatClassLabel";
import "@/styles/AdminCalendar.css";

const EVENT_TYPES = [
  {
    key: "holiday",
    label: "Holiday",
    dotClass: "bg-amber-500",
    badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
    icon: Hotel,
  },
  {
    key: "event",
    label: "Event",
    dotClass: "bg-violet-500",
    badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
    icon: PartyPopper,
  },
  {
    key: "meeting",
    label: "Meeting",
    dotClass: "bg-blue-500",
    badgeClass: "bg-blue-100 text-blue-800 border-blue-200",
    icon: Users,
  },
  {
    key: "exam",
    label: "Exam",
    dotClass: "bg-emerald-500",
    badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
    icon: BookOpen,
  },
  {
    key: "period",
    label: "Class Period",
    dotClass: "bg-red-700",
    badgeClass: "bg-red-100 text-red-800 border-red-200",
    icon: GraduationCap,
  },
];

function formatDateLabel(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function SchoolCalendarBoard({
  title = "Calendar",
  description = "",
  header = null,
  headerElements = [],
  events = [],
  classes = [],
  selectedClass = "",
  onClassChange,
  showClassFilter = false,
  allowAllClassesOption = false,
  allClassesLabel = "My Full Schedule (All Classes)",
  classFilterLabel = "Select Class Timetable",
  classFilterPlaceholder = "Choose a class to view its timetable",
  loading = false,
  initialView = "timeGridWeek",
}) {
  const calendarRef = useRef(null);
  const [typeFilter, setTypeFilter] = useQueryParam("type", "all");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const typeCounts = useMemo(() => {
    const counts = { all: events.length };
    EVENT_TYPES.forEach((t) => {
      counts[t.key] = 0;
    });
    events.forEach((ev) => {
      const evType = ev.extendedProps?.type;
      if (evType && counts[evType] !== undefined) {
        counts[evType] += 1;
      }
    });
    return counts;
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (typeFilter === "all") return events;
    return events.filter((ev) => ev.extendedProps?.type === typeFilter);
  }, [events, typeFilter]);

  const upcomingHighlights = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return events
      .filter((ev) => ev.extendedProps?.type && ev.extendedProps.type !== "period")
      .filter((ev) => {
        const rawDate = ev.extendedProps?.date || ev.start || ev.extendedProps?.validTill;
        if (!rawDate) return true;
        const dt = new Date(rawDate);
        return Number.isNaN(dt.getTime()) || dt >= now;
      })
      .slice(0, 4);
  }, [events]);

  const handleEventClick = (clickInfo) => {
    const ev = clickInfo.event;
    setSelectedEvent({
      title: ev.title,
      start: ev.start,
      end: ev.end,
      allDay: ev.allDay,
      extendedProps: ev.extendedProps || {},
    });
  };

  const handleJumpToDayView = () => {
    if (calendarRef.current && selectedEvent?.start) {
      const calendarApi = calendarRef.current.getApi();
      calendarApi.changeView("timeGridDay", selectedEvent.start);
    }
    setSelectedEvent(null);
  };

  const selectedClassObj = useMemo(
    () => classes.find((c) => c._id === selectedClass) || null,
    [classes, selectedClass]
  );

  if (loading && events.length === 0) {
    return <LoadingComponent />;
  }

  const activeEventMeta =
    EVENT_TYPES.find((t) => t.key === selectedEvent?.extendedProps?.type) ||
    EVENT_TYPES[1];

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        {header || (
          <CommonHeader
            title={title}
            description={description}
            elements={headerElements}
          />
        )}

        {/* Filter & Legend Card */}
        <Card className="shadow-sm border border-[var(--color-border)] p-0">
          <CardContent className="p-4 sm:p-5 space-y-4">
            {showClassFilter && (
              <div className="space-y-2">
                <Label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {classFilterLabel}
                </Label>
                <div className="flex flex-wrap gap-2 items-center">
                  <Select
                    value={selectedClass}
                    onValueChange={(value) => onClassChange?.(value)}
                    disabled={loading}
                  >
                    <SelectTrigger className="w-full sm:w-80 h-10 bg-white">
                      <SelectValue placeholder={classFilterPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {allowAllClassesOption && (
                        <SelectItem value="all">{allClassesLabel}</SelectItem>
                      )}
                      {classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {formatClassLabel(cls)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {selectedClass &&
                    (!allowAllClassesOption || selectedClass !== "all") && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          onClassChange?.(allowAllClassesOption ? "all" : "")
                        }
                        className="h-10 gap-1"
                      >
                        <X className="h-4 w-4" />
                        Reset
                      </Button>
                    )}

                  {selectedClassObj && (
                    <Badge variant="outline" className="text-xs py-1 px-2.5 bg-gray-50">
                      Showing {formatClassLabel(selectedClassObj)}
                    </Badge>
                  )}
                </div>
              </div>
            )}

            <div
              className={`space-y-2 ${
                showClassFilter ? "pt-3 border-t border-gray-100" : ""
              }`}
            >
              <Label className="text-xs font-semibold uppercase tracking-wide text-gray-500 block">
                Filter by Category
              </Label>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={typeFilter === "all" ? "primary" : "outline"}
                  onClick={() => setTypeFilter("all")}
                  className="h-8 text-xs"
                >
                  All ({typeCounts.all})
                </Button>
                {EVENT_TYPES.map((item) => {
                  const isActive = typeFilter === item.key;
                  return (
                    <Button
                      key={item.key}
                      type="button"
                      size="sm"
                      variant={isActive ? "primary" : "outline"}
                      onClick={() => setTypeFilter(item.key)}
                      className="h-8 text-xs gap-1.5"
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          isActive ? "bg-white" : item.dotClass
                        }`}
                      />
                      {item.label} ({typeCounts[item.key] || 0})
                    </Button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Highlights Strip */}
        {upcomingHighlights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {upcomingHighlights.map((ev, idx) => {
              const typeMeta =
                EVENT_TYPES.find((t) => t.key === ev.extendedProps?.type) ||
                EVENT_TYPES[1];
              const Icon = typeMeta.icon;
              return (
                <button
                  key={ev.id || `${ev.title}-${idx}`}
                  type="button"
                  onClick={() =>
                    setSelectedEvent({
                      title: ev.title,
                      start: ev.start ? new Date(ev.start) : null,
                      end: ev.end ? new Date(ev.end) : null,
                      allDay: Boolean(ev.allDay),
                      extendedProps: ev.extendedProps || {},
                    })
                  }
                  className="text-left p-3.5 rounded-xl bg-white border border-[var(--color-border)] hover:border-[var(--color-primary)]/40 transition-colors shadow-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className={`${typeMeta.badgeClass} text-[11px] px-2 py-0.5`}
                    >
                      <Icon className="h-3 w-3 mr-1" />
                      {typeMeta.label}
                    </Badge>
                    <span className="text-[11px] text-gray-500">
                      {formatDateLabel(
                        ev.extendedProps?.date ||
                          ev.start ||
                          ev.extendedProps?.validFrom
                      )}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {ev.extendedProps?.rawTitle || ev.title}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {ev.extendedProps?.allDay
                      ? "All Day"
                      : ev.extendedProps?.startTime && ev.extendedProps?.endTime
                      ? `${ev.extendedProps.startTime} – ${ev.extendedProps.endTime}`
                      : ev.extendedProps?.description || "School schedule"}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* FullCalendar Surface */}
        <Card className="shadow-sm border border-[var(--color-border)] p-0">
          <CardContent className="p-3 sm:p-5">
            <div className="schedule-calendar">
              <FullCalendar
                ref={calendarRef}
                plugins={[
                  dayGridPlugin,
                  timeGridPlugin,
                  interactionPlugin,
                  rrulePlugin,
                ]}
                initialView={initialView}
                headerToolbar={{
                  left: "prev,next today",
                  center: "title",
                  right: "dayGridMonth,timeGridWeek,timeGridDay",
                }}
                events={filteredEvents}
                slotMinTime="06:00:00"
                slotMaxTime="22:00:00"
                allDaySlot={true}
                height="auto"
                nowIndicator={true}
                editable={false}
                selectable={false}
                eventClick={handleEventClick}
              />
            </div>
          </CardContent>
        </Card>

        {/* Event Details Modal */}
        <Modal
          isOpen={Boolean(selectedEvent)}
          onClose={() => setSelectedEvent(null)}
          title={
            selectedEvent?.extendedProps?.type === "period"
              ? selectedEvent?.extendedProps?.subject?.subjectName ||
                "Class Period Details"
              : selectedEvent?.extendedProps?.rawTitle ||
                selectedEvent?.title ||
                "Schedule Details"
          }
          subtitle={
            selectedEvent?.extendedProps?.type === "period"
              ? "Scheduled weekly class period"
              : "School calendar entry"
          }
          maxWidth="max-w-md"
          footer={
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedEvent(null)}
              >
                Close
              </Button>
              {selectedEvent?.start && (
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleJumpToDayView}
                >
                  Open Day View
                </Button>
              )}
            </>
          }
        >
          {selectedEvent && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge
                  variant="outline"
                  className={`${activeEventMeta.badgeClass} text-xs px-2.5 py-0.5`}
                >
                  {activeEventMeta.label}
                </Badge>
                {selectedEvent.extendedProps?.isRecurring && (
                  <Badge variant="outline" className="text-xs gap-1 bg-gray-50">
                    <Repeat className="h-3 w-3" />
                    Recurring
                  </Badge>
                )}
              </div>

              {selectedEvent.extendedProps?.type === "period" ? (
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <UserCheck className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                    <span>
                      <strong className="text-gray-900">Teacher:</strong>{" "}
                      {selectedEvent.extendedProps?.teacher?.name || "N/A"}
                    </span>
                  </div>
                  {(selectedEvent.extendedProps?.classLabel ||
                    selectedEvent.extendedProps?.class?.className) && (
                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                      <span>
                        <strong className="text-gray-900">Class:</strong>{" "}
                        {selectedEvent.extendedProps?.classLabel ||
                          formatClassLabel(selectedEvent.extendedProps?.class)}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2.5">
                    <CalendarIcon className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                    <span>
                      <strong className="text-gray-900">Day:</strong>{" "}
                      {selectedEvent.extendedProps?.day ||
                        formatDateLabel(selectedEvent.start)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                    <span>
                      <strong className="text-gray-900">Time:</strong>{" "}
                      {selectedEvent.extendedProps?.startTime} –{" "}
                      {selectedEvent.extendedProps?.endTime}
                    </span>
                  </div>
                  {selectedEvent.extendedProps?.validFrom && (
                    <p className="text-xs text-gray-500 pt-1">
                      Term validity:{" "}
                      {formatDateLabel(selectedEvent.extendedProps.validFrom)} –{" "}
                      {formatDateLabel(selectedEvent.extendedProps.validTill)}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-3 text-sm text-gray-700">
                  <div className="flex items-center gap-2.5">
                    <CalendarIcon className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                    <span>
                      <strong className="text-gray-900">Date:</strong>{" "}
                      {selectedEvent.extendedProps?.isRecurring
                        ? `${formatDateLabel(
                            selectedEvent.extendedProps?.validFrom
                          )} – ${formatDateLabel(
                            selectedEvent.extendedProps?.validTill
                          )}`
                        : formatDateLabel(
                            selectedEvent.extendedProps?.date ||
                              selectedEvent.start
                          )}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                    <span>
                      <strong className="text-gray-900">Timing:</strong>{" "}
                      {selectedEvent.allDay ||
                      selectedEvent.extendedProps?.allDay
                        ? "All Day"
                        : selectedEvent.extendedProps?.startTime &&
                          selectedEvent.extendedProps?.endTime
                        ? `${selectedEvent.extendedProps.startTime} – ${selectedEvent.extendedProps.endTime}`
                        : "Timed Event"}
                    </span>
                  </div>
                  {selectedEvent.extendedProps?.description && (
                    <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-700 leading-relaxed">
                      {selectedEvent.extendedProps.description}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}
