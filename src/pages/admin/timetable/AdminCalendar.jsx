/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import SchoolCalendarBoard from "@/components/common/SchoolCalendarBoard";
import AdminCalendarHeader from "@/components/admin/timetable/calendar/AdminCalendarHeader";
import { getAllClasses } from "@/services/class.service";
import { getCalendarSchedules } from "@/services/schedule.service";
import { getPeriodsCalendar } from "@/services/period.service";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function AdminCalendar() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [classes, setClasses] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedClass, setSelectedClass] = useQueryParam("class", "");

  useEffect(() => {
    fetchClasses();
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [selectedClass]);

  const fetchClasses = async () => {
    try {
      const classesData = await getAllClasses();
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const [schedulesData, periodsData] = await Promise.all([
        getCalendarSchedules(),
        selectedClass ? getPeriodsCalendar(selectedClass) : Promise.resolve([]),
      ]);
      setEvents([...(schedulesData || []), ...(periodsData || [])]);
    } catch (error) {
      console.error("Error fetching calendar events:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SchoolCalendarBoard
      header={
        <AdminCalendarHeader
          elements={[
            <Button
              key="schedules"
              variant="outline"
              onClick={() => navigate("/school/timetable/view-schedules")}
              className="gap-2"
            >
              <Calendar className="h-4 w-4" />
              Schedules
            </Button>,
            <Button
              key="periods"
              variant="primary"
              onClick={() => navigate("/school/timetable/view-periods")}
              className="gap-2"
            >
              <Clock className="h-4 w-4" />
              Class Periods
            </Button>,
          ]}
        />
      }
      mode="admin"
      events={events}
      classes={classes}
      selectedClass={selectedClass}
      onClassChange={setSelectedClass}
      showClassFilter={true}
      classFilterLabel="Overlay Class Timetable (Optional)"
      classFilterPlaceholder="All school schedules (select class to overlay periods)"
      loading={loading}
    />
  );
}
