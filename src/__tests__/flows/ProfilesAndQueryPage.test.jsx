import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import AdminSchoolQuery from "@/pages/admin/settings/query/AdminSchoolQuery";
import AdminSchoolProfilePage from "@/pages/admin/settings/profile/AdminSchoolProfilePage";
import { AdminTeacherProfile } from "@/pages/admin/teachers/AdminTeacherProfile";
import { AdminStudentProfile } from "@/pages/admin/students/AdminStudentProfile";

const getSchoolMock = vi.fn();
const getTeacherMock = vi.fn();
const getStudentMock = vi.fn();
const getSchoolContactsMock = vi.fn();

vi.mock("@/services/school.service", () => ({
  getSchool: (...args) => getSchoolMock(...args),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeacher: (...args) => getTeacherMock(...args),
}));

vi.mock("@/services/student.service", () => ({
  getStudent: (...args) => getStudentMock(...args),
}));

vi.mock("@/services/school_page.service", () => ({
  getSchoolContacts: (...args) => getSchoolContactsMock(...args),
}));

vi.mock("@/services/query.service", () => ({
  submitQuery: vi.fn().mockResolvedValue({ success: true }),
}));

vi.mock("@/services/auth.service", () => ({
  changeSchoolPassword: vi.fn(),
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

function renderWithRouter(ui, route = "/", path = "*") {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <Routes>
          <Route path={path} element={ui} />
        </Routes>
      </ThemeProvider>
    </MemoryRouter>
  );
}

describe("Profiles & School Query Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSchoolMock.mockResolvedValue({
      _id: "sch-1",
      name: "KarVidya Public School",
      principalName: "Dr. R. K. Verma",
      board: "CBSE",
      recognition: "Private",
      affiliationNumber: "CBSE-11990",
      udiseCode: "UDISE-0901",
      code: "KVP01",
      session: "2026-27",
      stats: {
        totalStudents: 420,
        totalTeachers: 28,
        totalClasses: 14,
        totalSubjects: 18,
        transportRoutes: 6,
        avgAttendance: "93.5",
      },
      contact: { email: "info@karvidya.edu", phone: "9876543210" },
      address: { line1: "12 MG Road", city: "Solan", state: "HP", postalCode: "173229" },
      mediumOfInstruction: ["English", "Hindi"],
    });

    getTeacherMock.mockResolvedValue({
      _id: "t-1",
      name: "Arvinderjeet Singh",
      username: "TR2026001",
      qualification: "M.Sc Physics",
      designation: "Senior Lecturer",
      rfidCardId: "RFID-7788",
      salary: 52000,
      experience: 7,
      totalSubjects: 2,
      profileSummary: {
        periodsCount: 16,
        classTeacherOf: [{ _id: "c1", className: "Class 10", section: { sectionName: "A" } }],
        assignedSubjects: [{ _id: "s1", subjectName: "Physics", subjectCode: "PHY10", classes: [{ className: "Class 10" }] }],
        weeklySchedule: [],
        attendance: { ratePercent: 95, present: 19, totalMarked: 20, halfDay: 0, absent: 1, leave: 0 },
        payroll: { recentPayrolls: [] },
      },
    });

    getStudentMock.mockResolvedValue({
      _id: "st-1",
      name: "Aarav Sharma",
      username: "STU2026",
      admissionNumber: "ADM-501",
      rollNo: "12",
      status: "active",
      studentClass: { _id: "c1", className: "Class 10", attendee: { name: "Arvinderjeet Singh" }, fees: "2000" },
      section: { sectionName: "A" },
      profileSummary: {
        attendance: { totalDays: 20, present: 18, halfDay: 1, absent: 1, ratePercent: 93 },
        fees: { totalRecords: 2, paidCount: 1, pendingCount: 1, overdueCount: 0, totalBilled: 4000, totalPaid: 2000, pendingAmount: 2000, recentInvoices: [] },
        subjects: [{ _id: "s1", subjectName: "Mathematics", subjectCode: "MTH10", attendee: { name: "R. Mehta" } }],
        recentResults: [{ _id: "r1", examName: "Unit Test 1", totalObtainedMarks: 46, totalMaxMarks: 50, percentage: 92, overallGrade: "A+" }],
      },
    });
  });

  it("removes Public Website Contact Messages section from AdminSchoolQuery", () => {
    renderWithRouter(<AdminSchoolQuery />);

    expect(screen.getByText("Contact Platform Support")).toBeTruthy();
    expect(screen.queryByText(/Public Website Contact Messages/i)).toBeNull();
    expect(getSchoolContactsMock).not.toHaveBeenCalled();
  });

  it("renders AdminSchoolProfilePage with live campus stats and principal details", async () => {
    renderWithRouter(<AdminSchoolProfilePage />);

    expect(await screen.findByText("KarVidya Public School")).toBeTruthy();
    expect(screen.getAllByText(/Dr\. R\. K\. Verma/).length).toBeGreaterThan(0);
    expect(screen.getByText("420")).toBeTruthy();
    expect(screen.getByText("93.5%")).toBeTruthy();
    expect(screen.getByText("CBSE-11990")).toBeTruthy();
  });

  it("renders AdminTeacherProfile safely even without optional address and shows academic/RFID summary", async () => {
    const user = userEvent.setup();
    renderWithRouter(<AdminTeacherProfile />, "/school/hr/teachers/t-1", "/school/hr/teachers/:teacherId");

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Arvinderjeet Singh",
      })
    ).toBeTruthy();
    expect(screen.getByText("RFID: RFID-7788")).toBeTruthy();
    expect(screen.getByText(/Class Teacher: Class 10 \(A\)/i)).toBeTruthy();
    expect(screen.getByText("95%")).toBeTruthy();

    await user.click(screen.getByRole("tab", { name: /Academics & Subjects/i }));
    expect(await screen.findByText("Physics")).toBeTruthy();
  });

  it("renders AdminStudentProfile cleanly even when guardian/mother/father/address are omitted", async () => {
    const user = userEvent.setup();
    renderWithRouter(<AdminStudentProfile />, "/school/frontdesk/students/st-1", "/school/frontdesk/students/:studentId");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Aarav Sharma" })
    ).toBeTruthy();
    expect(screen.getByText("93%")).toBeTruthy();
    expect(screen.getByText("Class Teacher: Arvinderjeet Singh")).toBeTruthy();

    await user.click(screen.getByRole("tab", { name: /Academics & Attendance/i }));
    expect(await screen.findByText("Mathematics")).toBeTruthy();
    expect(screen.getByText("Unit Test 1")).toBeTruthy();
  });
});
