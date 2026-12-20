/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import SchoolCalendarBoard from "@/components/common/SchoolCalendarBoard";
import { getCalendarSchedules } from "@/services/schedule.service";
import { getStudentPeriodsCalendar } from "@/services/period.service";

export default function StudentCalendar() {
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchMergedEvents();
  }, []);

  const fetchMergedEvents = async () => {
    setLoading(true);
    try {
      const [schedulesData, periodsData] = await Promise.all([
        getCalendarSchedules(),
        getStudentPeriodsCalendar(),
      ]);
      setEvents([...(schedulesData || []), ...(periodsData || [])]);
    } catch (error) {
      console.error("Error fetching student calendar events:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SchoolCalendarBoard
      title="Class Timetable & School Calendar"
      description="View your weekly class periods, holidays, exams, and school events"
      mode="student"
      events={events}
      loading={loading}
    />
  );
}
