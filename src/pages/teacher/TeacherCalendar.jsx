/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import SchoolCalendarBoard from "@/components/common/SchoolCalendarBoard";
import { getAllClasses } from "@/services/class.service";
import { getCalendarSchedules } from "@/services/schedule.service";
import { getPeriodsCalendar } from "@/services/period.service";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function TeacherCalendar() {
  const [loading, setLoading] = useState(true);
  const [classes, setClasses] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedClass, setSelectedClass] = useQueryParam("class", "all");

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
        getPeriodsCalendar(selectedClass || "all"),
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
      title="Teaching Schedule & Calendar"
      description="View your weekly classes, school events, holidays, and exams"
      mode="teacher"
      events={events}
      classes={classes}
      selectedClass={selectedClass || "all"}
      onClassChange={setSelectedClass}
      showClassFilter={true}
      allowAllClassesOption={true}
      allClassesLabel="My Full Teaching Schedule"
      classFilterLabel="Filter Timetable by Class"
      loading={loading}
    />
  );
}
