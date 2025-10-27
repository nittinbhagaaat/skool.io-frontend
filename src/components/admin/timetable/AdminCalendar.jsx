/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef } from "react";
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
import { ArrowLeft, Calendar as CalendarIcon, X } from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import "@/styles/AdminCalendar.css";
import { getCalendarSchedules } from "../../../services/schedule.service";
import { getPeriodsCalendar } from "../../../services/period.service";
import { useNavigate } from "react-router-dom";

export default function AdminCalendar() {
  const [loading, setLoading] = useState(true);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [events, setEvents] = useState([]);
  const calendarRef = useRef(null);

  useEffect(() => {
    fetchClasses();
    fetchSchedules(); // Load schedules by default
  }, []);

  useEffect(() => {
    if (selectedClass) {
      fetchMergedEvents();
    } else {
      fetchSchedules();
    }
  }, [selectedClass]);

  const fetchClasses = async () => {
    try {
      const classesData = await getAllClasses();
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
      toast.error("Failed to load classes");
    } finally {
      setLoading(false);
    }
  };

  const fetchSchedules = async () => {
    setLoading(true);

    try {
      const calendarEvents = await getCalendarSchedules();
      setEvents(calendarEvents || []);
    } catch (error) {
      console.error("Error fetching schedules:", error);
      toast.error("Failed to load schedules");
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMergedEvents = async () => {
    setLoading(true);

    try {
      // Fetch both schedules and periods in parallel
      const [scheduleEvents, periodEvents] = await Promise.all([
        getCalendarSchedules(),
        getPeriodsCalendar(selectedClass),
      ]);

      // Merge both arrays
      const mergedEvents = [...(scheduleEvents || []), ...(periodEvents || [])];

      setEvents(mergedEvents);
    } catch (error) {
      console.error("Error fetching merged events:", error);
      toast.error("Failed to load calendar events");
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEventClick = (info) => {
    const calendarApi = calendarRef.current?.getApi();
    if (!calendarApi) return;

    const eventDate = info.event.start;
    calendarApi.changeView("timeGridDay", eventDate);
  };

  const handleResetClass = () => {
    setSelectedClass("");
  };
  const navigate = useNavigate();

  if (loading && events.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-700 mx-auto"></div>
          <p className="text-gray-600">Loading calendar...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-4 md:p-6">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900">
                  School Calendar
                </h1>
                <p className="text-xs md:text-sm text-gray-600 mt-1">
                  View schedules and class periods
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-4 md:p-6">
            <div className="flex items-end gap-4">
              <div className="flex-1 space-y-2">
                <Label className="text-sm font-medium">
                  Filter by Class (Optional)
                </Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="All schedules (no class filter)" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls._id} value={cls._id}>
                        {cls.className}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedClass && (
                <Button
                  variant="outline"
                  onClick={handleResetClass}
                  className="h-11"
                >
                  <X className="h-4 w-4 mr-2" />
                  Reset Filter
                </Button>
              )}
            </div>

            <div className="mt-4 pt-4 border-t">
              <Label className="text-xs font-medium text-gray-600 mb-2 block">
                Legend
              </Label>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-orange-500">Holiday</Badge>
                <Badge className="bg-purple-500">Event</Badge>
                <Badge className="bg-blue-500">Meeting</Badge>
                <Badge className="bg-green-500">Exam</Badge>
                {selectedClass && (
                  <Badge className="bg-red-700">Class Period</Badge>
                )}
              </div>
            </div>

            {selectedClass && (
              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  <span className="font-semibold">📚 Showing:</span> All
                  schedules + periods for{" "}
                  {classes.find((c) => c._id === selectedClass)?.className}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Calendar */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-3 md:p-6">
            <div className="schedule-calendar">
              <FullCalendar
                ref={calendarRef}
                plugins={[
                  dayGridPlugin,
                  timeGridPlugin,
                  interactionPlugin,
                  rrulePlugin,
                ]}
                initialView="timeGridWeek"
                headerToolbar={{
                  left: "prev,next today",
                  center: "title",
                  right: "dayGridMonth,timeGridWeek,timeGridDay",
                }}
                events={events}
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
      </div>
    </div>
  );
}
