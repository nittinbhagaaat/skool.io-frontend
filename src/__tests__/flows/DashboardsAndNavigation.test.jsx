import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import TeacherDashboard from "@/pages/teacher/TeacherDashboard";
import StudentDashboard from "@/pages/student/StudentDashboard";
import { teacherMenuItems } from "@/utils/teacherNavigation";
import { studentMenuItems } from "@/utils/studentNavigation";
import { schoolMenuItems } from "@/utils/schoolNavigation";

const getSchoolMock = vi.fn();
const getTeacherProfileMock = vi.fn();
const getTeacherNoticesMock = vi.fn();
const getTeacherOwnLeavesMock = vi.fn();
const getTeacherQuizzesMock = vi.fn();
const getMyTasksMock = vi.fn();
const getStudentProfileMock = vi.fn();
const getStudentExaminationsMock = vi.fn();
const getStudentNoticesMock = vi.fn();
const getStudentTasksMock = vi.fn();
const getStudentQuizzesMock = vi.fn();

vi.mock("@/services/school.service", () => ({
  getSchool: (...args) => getSchoolMock(...args),
}));

vi.mock("@/services/session.service", () => ({
  getAllSessions: vi.fn().mockResolvedValue([]),
  updateSession: vi.fn().mockResolvedValue(true),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeacherProfile: (...args) => getTeacherProfileMock(...args),
}));

vi.mock("@/services/notice.service", () => ({
  getTeacherNotices: (...args) => getTeacherNoticesMock(...args),
  getStudentNotices: (...args) => getStudentNoticesMock(...args),
}));

vi.mock("@/services/leave.service", () => ({
  getTeacherOwnLeaves: (...args) => getTeacherOwnLeavesMock(...args),
}));

vi.mock("@/services/quiz.service", () => ({
  getTeacherQuizzes: (...args) => getTeacherQuizzesMock(...args),
  getStudentQuizzes: (...args) => getStudentQuizzesMock(...args),
}));

vi.mock("@/services/teacherTask.service", () => ({
  getMyTasks: (...args) => getMyTasksMock(...args),
}));

vi.mock("@/services/student.service", () => ({
  getStudentProfile: (...args) => getStudentProfileMock(...args),
}));

vi.mock("@/services/examination.service", () => ({
  getStudentExaminations: (...args) => getStudentExaminationsMock(...args),
}));

vi.mock("@/services/task.service", () => ({
  getStudentTasks: (...args) => getStudentTasksMock(...args),
}));

vi.mock("@/utils/dashboardTour", () => ({
  hasCompletedDashboardTour: () => true,
  startDashboardTour: vi.fn(),
}));

vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
  PieChart: ({ children }) => <div>{children}</div>,
  Pie: () => null,
  Cell: () => null,
  Tooltip: () => null,
  LineChart: ({ children }) => <div>{children}</div>,
  Line: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Legend: () => null,
}));

function renderPortalPage(ui, route = "/") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );
}

describe("Main Dashboards & Profile-in-Settings Navigation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.setItem("user", JSON.stringify({ role: "SCHOOL" }));

    getSchoolMock.mockResolvedValue({
      name: "KarVidya Public School",
      principalName: "Dr. R. K. Verma",
      session: "2026-27",
      stats: {
        totalStudents: 350,
        totalTeachers: 25,
        totalClasses: 12,
        totalSubjects: 16,
        totalOperators: 3,
        totalUsers: 376,
        monthlyRevenue: 185000,
        transportRoutes: 5,
        avgAttendance: "94.2",
      },
      revenue: { currentMonth: 185000, lastMonth: 160000, percentageChange: 15.6, chartData: [] },
      birthdays: [],
      operationalSummary: {
        pendingLeavesCount: 3,
        pendingFeesCount: 12,
        pendingFeesAmount: 24000,
        overdueFeesCount: 2,
        recentNotices: [{ _id: "n1", title: "Winter Assembly", audience: "all", priority: "important", createdAt: "2026-12-21T00:00:00Z" }],
        upcomingSchedules: [{ _id: "s1", title: "Science Olympiad", type: "exam", date: "2026-12-28T00:00:00Z", allDay: true }],
      },
    });

    getTeacherProfileMock.mockResolvedValue({
      _id: "t1",
      name: "Priya Verma",
      username: "TCH-014",
      designation: "Senior Teacher",
      qualification: "M.Sc Physics",
      rfidCardId: "RFID-901",
      salary: 48000,
      experience: 6,
      totalSubjects: 2,
      profileSummary: {
        school: { name: "KarVidya Public School", board: "CBSE", session: "2026-27" },
        classTeacherOf: [{ _id: "c1", className: "Class 10", section: { sectionName: "A" } }],
        assignedSubjects: [{ _id: "sub1", subjectName: "Physics" }],
        periodsCount: 18,
        weeklySchedule: [
          { _id: "p1", day: "Tuesday", startTime: "09:00", endTime: "09:45", subject: { subjectName: "Physics" }, class: { className: "Class 10" } },
        ],
        attendance: { ratePercent: 92, present: 23, totalMarked: 25 },
        payroll: { latestAmount: 48000, latestStatus: "paid" },
      },
    });
    getTeacherNoticesMock.mockResolvedValue([{ _id: "tn1", title: "Staff Briefing", priority: "urgent", createdAt: "2026-12-20T00:00:00Z" }]);
    getTeacherOwnLeavesMock.mockResolvedValue([{ _id: "l1", status: "pending" }]);
    getTeacherQuizzesMock.mockResolvedValue([{ _id: "q1", title: "Optics Quiz" }]);
    getMyTasksMock.mockResolvedValue([{ _id: "mt1", title: "Prepare Lab List", status: "pending" }]);

    getStudentProfileMock.mockResolvedValue({
      _id: "st1",
      name: "Aarav Sharma",
      admissionNumber: "ADM-402",
      rollNo: "14",
      email: "aarav@karvidya.edu",
      phone: "9876500001",
      studentClass: { _id: "c1", className: "Class 10", attendee: { name: "Priya Verma" }, fees: "2500" },
      section: { sectionName: "A" },
      school: { name: "KarVidya Public School", board: "CBSE", session: "2026-27" },
      profileSummary: {
        attendance: { ratePercent: 96, present: 24, totalDays: 25 },
        fees: { pendingAmount: 1500 },
        subjects: [{ _id: "sub1", subjectName: "Science", subjectCode: "SCI10", attendee: { name: "Priya Verma" } }],
        recentResults: [{ _id: "r1", examName: "Finals", totalObtainedMarks: 92, totalMaxMarks: 100, percentage: 92, overallGrade: "A+" }],
      },
    });
    getStudentExaminationsMock.mockResolvedValue([]);
    getStudentNoticesMock.mockResolvedValue([{ _id: "sn1", title: "Annual Sports Day", priority: "normal", createdAt: "2026-12-21T00:00:00Z" }]);
    getStudentTasksMock.mockResolvedValue([{ _id: "tk1", title: "Worksheet 1" }]);
    getStudentQuizzesMock.mockResolvedValue([{ _id: "sq1", title: "Chapter 1 Quiz", isPublished: true }]);
  });

  it("places Dashboard at top and moves Profile into Settings across sidebars", () => {
    expect(teacherMenuItems[0].title).toBe("Dashboard");
    expect(teacherMenuItems.some((i) => i.title === "Profile")).toBe(false);
    const teacherSettings = teacherMenuItems.find((i) => i.title === "Settings");
    expect(teacherSettings.subItems).toEqual([
      { title: "Profile", url: "/teacher/settings/profile" },
    ]);

    expect(studentMenuItems[0].title).toBe("Dashboard");
    expect(studentMenuItems.some((i) => i.title === "Profile")).toBe(false);
    const studentSettings = studentMenuItems.find((i) => i.title === "Settings");
    expect(studentSettings.subItems).toEqual([
      { title: "Profile", url: "/student/settings/profile" },
    ]);

    const adminSettings = schoolMenuItems.find((i) => i.title === "Settings");
    expect(adminSettings.subItems.some((s) => s.url === "/school/settings/profile")).toBe(true);
  });

  it("renders upgraded AdminDashboard with live metrics and operational insights", async () => {
    renderPortalPage(<AdminDashboard />, "/school");

    expect(await screen.findByText(/3 Pending/i)).toBeTruthy();
    expect(screen.getByText("Winter Assembly")).toBeTruthy();
    expect(screen.getByText("Science Olympiad")).toBeTruthy();
    expect(screen.getAllByText("350").length).toBeGreaterThanOrEqual(1);
  });

  it("renders TeacherDashboard with real profile, schedule, tasks & notices without calling admin getSchool", async () => {
    renderPortalPage(<TeacherDashboard />, "/teacher");

    expect(await screen.findByText(/Welcome back, Priya Verma/i)).toBeTruthy();
    expect(screen.getByText("RFID: RFID-901")).toBeTruthy();
    expect(screen.getByText("92%")).toBeTruthy();
    expect(screen.getByText("Prepare Lab List")).toBeTruthy();
    expect(screen.getByText("Staff Briefing")).toBeTruthy();
    expect(getSchoolMock).not.toHaveBeenCalled();
  });

  it("renders StudentDashboard with real attendance, fees, subjects & results without calling admin getSchool", async () => {
    renderPortalPage(<StudentDashboard />, "/student");

    expect(await screen.findByText(/Welcome back, Aarav Sharma/i)).toBeTruthy();
    expect(screen.getByText("96%")).toBeTruthy();
    expect(screen.getByText("Science")).toBeTruthy();
    expect(screen.getByText("Finals")).toBeTruthy();
    expect(screen.getByText("Annual Sports Day")).toBeTruthy();
    expect(getSchoolMock).not.toHaveBeenCalled();
  });
});
