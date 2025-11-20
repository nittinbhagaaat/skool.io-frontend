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
import { ArrowLeft, Calendar as CalendarIcon, X } from "lucide-react";
import { toast } from "sonner";
import "@/styles/AdminCalendar.css";
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";
import { getCalendarSchedules } from "@/services/schedule.service";
import { getStudentPeriodsCalendar } from "@/services/period.service";

export default function StudentCalendar() {
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);
  const calendarRef = useRef(null);

  useEffect(() => {
    fetchSchedules(); // Load schedules by default
  }, []);

  useEffect(() => {
      fetchMergedEvents();
  }, []);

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
        getStudentPeriodsCalendar(),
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
  const navigate = useNavigate();

  if (loading && events.length === 0) {
    return <LoadingComponent />;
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
                  Calendar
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
            <div>
              <Label className="text-xs font-medium text-gray-600 mb-2 block">
                Legend
              </Label>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-orange-500">Holiday</Badge>
                <Badge className="bg-purple-500">Event</Badge>
                <Badge className="bg-blue-500">Meeting</Badge>
                <Badge className="bg-green-500">Exam</Badge>
                <Badge className="bg-red-700">Class Period</Badge>
              </div>
            </div>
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
