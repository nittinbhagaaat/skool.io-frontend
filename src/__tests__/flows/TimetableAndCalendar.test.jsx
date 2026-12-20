import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import AdminViewPeriods from "@/pages/admin/timetable/AdminViewPeriods";
import AdminViewSchedules from "@/pages/admin/timetable/AdminViewSchedules";
import AdminCalendar from "@/pages/admin/timetable/AdminCalendar";
import TeacherCalendar from "@/pages/teacher/TeacherCalendar";
import StudentCalendar from "@/pages/student/StudentCalendar";

const getAllClassesMock = vi.fn();
const getAllSubjectsMock = vi.fn();
const getTeachersWithQueryMock = vi.fn();
const getPeriodsByClassMock = vi.fn();
const updatePeriodByIdMock = vi.fn();
const deletePeriodByIdMock = vi.fn();
const getPeriodsCalendarMock = vi.fn();
const getStudentPeriodsCalendarMock = vi.fn();
const getAllSchedulesMock = vi.fn();
const getCalendarSchedulesMock = vi.fn();
const updateScheduleByIdMock = vi.fn();
const deleteScheduleByIdMock = vi.fn();

vi.mock("@/services/class.service", () => ({
  getAllClasses: (...args) => getAllClassesMock(...args),
}));

vi.mock("@/services/subject.service", () => ({
  getAllSubjects: (...args) => getAllSubjectsMock(...args),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: (...args) => getTeachersWithQueryMock(...args),
}));

vi.mock("@/services/period.service", () => ({
  getPeriodsByClass: (...args) => getPeriodsByClassMock(...args),
  updatePeriodById: (...args) => updatePeriodByIdMock(...args),
  deletePeriodById: (...args) => deletePeriodByIdMock(...args),
  getPeriodsCalendar: (...args) => getPeriodsCalendarMock(...args),
  getStudentPeriodsCalendar: (...args) => getStudentPeriodsCalendarMock(...args),
}));

vi.mock("@/services/schedule.service", () => ({
  getAllSchedules: (...args) => getAllSchedulesMock(...args),
  getCalendarSchedules: (...args) => getCalendarSchedulesMock(...args),
  updateScheduleById: (...args) => updateScheduleByIdMock(...args),
  deleteScheduleById: (...args) => deleteScheduleByIdMock(...args),
}));

vi.mock("@fullcalendar/react", () => ({
  default: ({ events = [], eventClick }) => (
    <div data-testid="fullcalendar-mock" data-event-count={events.length}>
      {events.map((ev, idx) => (
        <button
          key={ev.id || idx}
          type="button"
          onClick={() =>
            eventClick?.({
              event: {
                title: ev.title,
                start: ev.start ? new Date(ev.start) : new Date("2026-10-12T09:00:00Z"),
                end: ev.end ? new Date(ev.end) : null,
                allDay: Boolean(ev.allDay),
                extendedProps: ev.extendedProps || {},
              },
            })
          }
        >
          {ev.title}
        </button>
      ))}
    </div>
  ),
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({ value, onValueChange, children }) => (
    <select
      aria-label="select-mock"
      value={value || ""}
      onChange={(e) => onValueChange && onValueChange(e.target.value)}
    >
      <option value="">-- select --</option>
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }) => <>{children}</>,
  SelectItem: ({ value, children }) => <option value={value}>{children}</option>,
}));

function renderPage(ui, initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

describe("Timetable & Calendar Portals", () => {
  const sampleClasses = [
    {
      _id: "cls1",
      className: "Class 10",
      section: { sectionName: "A" },
    },
  ];

  const sampleSubjects = [{ _id: "sub1", subjectName: "Mathematics" }];
  const sampleTeachers = [{ _id: "t1", name: "Arvind Sharma" }];

  const samplePeriods = [
    {
      _id: "p1",
      class: sampleClasses[0],
      subject: sampleSubjects[0],
      teacher: sampleTeachers[0],
      day: "Monday",
      startTime: "09:00",
      endTime: "09:45",
      validFrom: "2026-04-01T00:00:00.000Z",
      validTill: "2026-09-30T00:00:00.000Z",
    },
  ];

  const sampleSchedules = [
    {
      _id: "s1",
      title: "Founders Day",
      description: "Main auditorium celebration",
      type: "event",
      date: "2026-12-28T00:00:00.000Z",
      allDay: false,
      startTime: "10:00",
      endTime: "12:00",
      isRecurring: false,
    },
    {
      _id: "s2",
      title: "Winter Break",
      description: "Annual holiday",
      type: "holiday",
      date: "2026-12-25T00:00:00.000Z",
      allDay: true,
      isRecurring: false,
    },
  ];

  const sampleCalendarEvents = [
    {
      id: "ev1",
      title: "Winter Break - Holiday",
      start: "2026-12-25",
      allDay: true,
      extendedProps: {
        _id: "s2",
        rawTitle: "Winter Break",
        type: "holiday",
        description: "Annual holiday",
        date: "2026-12-25T00:00:00.000Z",
        allDay: true,
      },
    },
  ];

  const samplePeriodEvents = [
    {
      id: "pev1",
      title: "Mathematics (Class 10 (A)) • Arvind Sharma",
      start: "2026-12-21T09:00:00.000Z",
      end: "2026-12-21T09:45:00.000Z",
      extendedProps: {
        _id: "p1",
        type: "period",
        subject: { _id: "sub1", subjectName: "Mathematics" },
        teacher: { _id: "t1", name: "Arvind Sharma" },
        class: sampleClasses[0],
        classLabel: "Class 10 (A)",
        day: "Monday",
        startTime: "09:00",
        endTime: "09:45",
      },
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    getAllClassesMock.mockResolvedValue(sampleClasses);
    getAllSubjectsMock.mockResolvedValue(sampleSubjects);
    getTeachersWithQueryMock.mockResolvedValue(sampleTeachers);
    getPeriodsByClassMock.mockResolvedValue(samplePeriods);
    updatePeriodByIdMock.mockResolvedValue(true);
    deletePeriodByIdMock.mockResolvedValue(true);
    getAllSchedulesMock.mockResolvedValue(sampleSchedules);
    updateScheduleByIdMock.mockResolvedValue(true);
    deleteScheduleByIdMock.mockResolvedValue(true);
    getCalendarSchedulesMock.mockResolvedValue(sampleCalendarEvents);
    getPeriodsCalendarMock.mockResolvedValue(samplePeriodEvents);
    getStudentPeriodsCalendarMock.mockResolvedValue(samplePeriodEvents);
  });

  it("renders AdminViewPeriods weekly grid with section labels, table toggle, and Edit Modal", async () => {
    renderPage(<AdminViewPeriods />);

    expect(await screen.findByText(/Class 10 \(A\)/i)).toBeTruthy();
    expect(await screen.findByText("Mathematics")).toBeTruthy();
    expect(screen.getByText("09:00 – 09:45")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Edit Mathematics/i }));
    expect(await screen.findByText("Edit Period")).toBeTruthy();
    expect(screen.getByDisplayValue("2026-04-01")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Cancel/i }));
    fireEvent.click(screen.getByRole("button", { name: /Table View/i }));
    expect(await screen.findByText("Class Periods")).toBeTruthy();
  });

  it("filters AdminViewSchedules by type & search and opens Edit Modal", async () => {
    renderPage(<AdminViewSchedules />);

    expect(await screen.findByText("Founders Day")).toBeTruthy();
    expect(screen.getByText("Winter Break")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Holiday \(1\)/i }));
    expect(screen.queryByText("Founders Day")).toBeNull();
    expect(screen.getByText("Winter Break")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Edit/i }));
    expect(await screen.findByText("Edit Schedule")).toBeTruthy();
    expect(screen.getByDisplayValue("Winter Break")).toBeTruthy();
  });

  it("renders TeacherCalendar automatically loading teacher periods and opens Event Details Modal", async () => {
    renderPage(<TeacherCalendar />);

    await waitFor(() => {
      expect(getPeriodsCalendarMock).toHaveBeenCalledWith("all");
    });

    const calendarEl = await screen.findByTestId("fullcalendar-mock");
    expect(calendarEl.getAttribute("data-event-count")).toBe("2");

    fireEvent.click(
      screen.getByRole("button", {
        name: "Mathematics (Class 10 (A)) • Arvind Sharma",
      })
    );
    expect(await screen.findByText(/Scheduled weekly class period/i)).toBeTruthy();
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(/Arvind Sharma/)).toBeTruthy();
  });

  it("renders AdminCalendar & StudentCalendar with category filter pills", async () => {
    const adminRender = renderPage(<AdminCalendar />);
    expect(await screen.findByTestId("fullcalendar-mock")).toBeTruthy();
    adminRender.unmount();

    renderPage(<StudentCalendar />);
    const calMock = await screen.findByTestId("fullcalendar-mock");
    expect(calMock.getAttribute("data-event-count")).toBe("2");

    fireEvent.click(screen.getByRole("button", { name: /Holiday \(1\)/i }));
    expect(calMock.getAttribute("data-event-count")).toBe("1");
  });
});
