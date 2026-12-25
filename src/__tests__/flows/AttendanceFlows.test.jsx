import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import TeacherMarkAttendance from "@/components/teacher/attendance/TeacherMarkAttendance";
import TeacherSeeAttendance from "@/components/teacher/attendance/TeacherSeeAttendance";
import TeacherSelfAttendance from "@/components/teacher/attendance/TeacherSelfAttendance";
import StudentAttendance from "@/pages/student/StudentAttendance";
import AdminTeacherAttendance from "@/pages/admin/attendance/AdminTeacherAttendance";
import AdminRfidSettings from "@/pages/admin/settings/rfid/AdminRfidSettings";
import AttendanceDetails from "@/pages/admin/attendance/AttendanceDetails";

const getAttendeeClassesMock = vi.fn();
const getStudentsByClassMock = vi.fn();
const getStudentProfileMock = vi.fn();
const getStudentMock = vi.fn();
const getTeacherMock = vi.fn();
const getAttendanceForStudentMock = vi.fn();
const getAttendanceForTeacherMock = vi.fn();
const getAttendanceByClassAndDateMock = vi.fn();
const bulkMarkAttendanceMock = vi.fn();
const getTeacherOwnAttendanceMock = vi.fn();
const getStudentOwnAttendanceMock = vi.fn();
const getTeacherAttendanceByDateMock = vi.fn();
const bulkMarkTeacherAttendanceMock = vi.fn();
const assignTeacherRfidCardMock = vi.fn();
const scanTeacherRfidCardMock = vi.fn();
const getTeacherRfidConfigMock = vi.fn();
const rotateTeacherRfidKeyMock = vi.fn();

vi.mock("@/services/class.service", () => ({
  getAttendeeClasses: (...args) => getAttendeeClassesMock(...args),
}));

vi.mock("@/services/student.service", () => ({
  getStudentsByClass: (...args) => getStudentsByClassMock(...args),
  getStudentProfile: (...args) => getStudentProfileMock(...args),
  getStudent: (...args) => getStudentMock(...args),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeacher: (...args) => getTeacherMock(...args),
}));

vi.mock("@/services/attendance.service", () => ({
  getAttendanceByClassAndDate: (...args) => getAttendanceByClassAndDateMock(...args),
  bulkMarkAttendance: (...args) => bulkMarkAttendanceMock(...args),
  getTeacherOwnAttendance: (...args) => getTeacherOwnAttendanceMock(...args),
  getStudentOwnAttendance: (...args) => getStudentOwnAttendanceMock(...args),
  getTeacherAttendanceByDate: (...args) => getTeacherAttendanceByDateMock(...args),
  bulkMarkTeacherAttendance: (...args) => bulkMarkTeacherAttendanceMock(...args),
  assignTeacherRfidCard: (...args) => assignTeacherRfidCardMock(...args),
  scanTeacherRfidCard: (...args) => scanTeacherRfidCardMock(...args),
  getTeacherRfidConfig: (...args) => getTeacherRfidConfigMock(...args),
  rotateTeacherRfidKey: (...args) => rotateTeacherRfidKeyMock(...args),
  getAttendanceForStudent: (...args) => getAttendanceForStudentMock(...args),
  getAttendanceForTeacher: (...args) => getAttendanceForTeacherMock(...args),
}));

vi.mock("recharts", () => ({
  ResponsiveContainer: ({ children }) => <div>{children}</div>,
  PieChart: ({ children }) => <div>{children}</div>,
  Pie: () => null,
  Cell: () => null,
  Tooltip: () => null,
  Legend: () => null,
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

const renderWithProviders = (ui, initialRoute = "/") =>
  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );

describe("Attendance Flows", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("auto-selects attendee class in TeacherMarkAttendance, defaults approved leave, and submits bulk attendance", async () => {
    getAttendeeClassesMock.mockResolvedValue([
      { _id: "cls-1", className: "Class 10", section: { sectionName: "A" } },
    ]);
    getStudentsByClassMock.mockResolvedValue([
      { _id: "stu-1", name: "Aarav Sharma", username: "aarav" },
      { _id: "stu-2", name: "Diya Patel", username: "diya" },
    ]);
    getAttendanceByClassAndDateMock.mockResolvedValue({
      data: [],
      approvedLeaves: [
        {
          _id: "lv-1",
          applicantStudent: { _id: "stu-2" },
          leaveCategory: "full_day",
          reason: "Family wedding",
        },
      ],
    });
    bulkMarkAttendanceMock.mockResolvedValue({ success: true });

    renderWithProviders(<TeacherMarkAttendance />, "/teacher/attendance/mark-attendance");

    await waitFor(() => {
      expect(getAttendeeClassesMock).toHaveBeenCalledTimes(1);
    });
    expect(getStudentsByClassMock).not.toHaveBeenCalled();

    const searchBtn = screen.getByRole("button", { name: /^Search$/i });
    fireEvent.click(searchBtn);

    await waitFor(() => {
      expect(screen.getByText("Aarav Sharma")).toBeTruthy();
      expect(screen.getByText("Diya Patel")).toBeTruthy();
    });

    expect(screen.getByText("Approved Leave")).toBeTruthy();
    expect(screen.getByText(/Reason: Family wedding/)).toBeTruthy();

    const saveButtons = screen.getAllByRole("button", { name: /Save Attendance|Submit Attendance/i });
    fireEvent.click(saveButtons[0]);

    await waitFor(() => {
      expect(bulkMarkAttendanceMock).toHaveBeenCalledTimes(1);
    });

    const callArg = bulkMarkAttendanceMock.mock.calls[0][0];
    expect(callArg.classId).toBe("cls-1");
    expect(callArg.records).toEqual([
      { student: "stu-1", status: "present" },
      { student: "stu-2", status: "leave" },
    ]);
  });

  it("supports editing already-marked attendance in TeacherMarkAttendance with Modified & Discard controls", async () => {
    getAttendeeClassesMock.mockResolvedValue([
      { _id: "cls-1", className: "Class 10", section: { sectionName: "A" } },
    ]);
    getStudentsByClassMock.mockResolvedValue([
      { _id: "stu-1", name: "Aarav Sharma", username: "aarav" },
    ]);
    getAttendanceByClassAndDateMock.mockResolvedValue({
      data: [
        {
          _id: "att-1",
          student: { _id: "stu-1", name: "Aarav Sharma" },
          status: "present",
        },
      ],
      approvedLeaves: [],
    });

    renderWithProviders(<TeacherMarkAttendance />, "/teacher/attendance/mark-attendance");

    await waitFor(() => {
      expect(getAttendeeClassesMock).toHaveBeenCalledTimes(1);
    });

    fireEvent.click(screen.getByRole("button", { name: /^Search$/i }));

    await waitFor(() => {
      expect(screen.getByText("Aarav Sharma")).toBeTruthy();
    });

    expect(
      screen.getAllByRole("button", { name: /Update Attendance/i }).length
    ).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("radio", { name: "Absent" }));

    expect(screen.getByText("Modified")).toBeTruthy();
    const discardBtn = screen.getByRole("button", { name: /Discard Changes \(1\)/i });
    fireEvent.click(discardBtn);
    expect(screen.queryByText("Modified")).toBeNull();
  });

  it("fetches records in TeacherSeeAttendance only after clicking Search", async () => {
    getAttendeeClassesMock.mockResolvedValue([
      { _id: "cls-1", className: "Class 10", section: { sectionName: "A" } },
    ]);
    getAttendanceByClassAndDateMock.mockResolvedValue({
      data: [
        {
          _id: "rec-1",
          student: { _id: "stu-1", name: "Aarav Sharma", username: "aarav" },
          status: "present",
          date: "2026-12-20T00:00:00.000Z",
        },
      ],
      approvedLeaves: [],
    });

    renderWithProviders(<TeacherSeeAttendance />, "/teacher/attendance/see-attendance");

    await waitFor(() => {
      expect(getAttendeeClassesMock).toHaveBeenCalledTimes(1);
    });
    expect(getAttendanceByClassAndDateMock).not.toHaveBeenCalled();

    const searchBtn = screen.getByRole("button", { name: /^Search$/i });
    fireEvent.click(searchBtn);

    await waitFor(() => {
      expect(getAttendanceByClassAndDateMock).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Aarav Sharma")).toBeTruthy();
    });
  });

  it("renders TeacherSelfAttendance as read-only RFID/Admin view without self check-in buttons", async () => {
    getTeacherOwnAttendanceMock.mockResolvedValue({
      attendance: [
        {
          _id: "ta-1",
          date: "2026-12-19T00:00:00.000Z",
          session: "2026-27",
          status: "present",
          source: "rfid",
          checkInTime: "2026-12-19T08:15:00.000Z",
        },
      ],
      approvedLeaves: [],
      todayAttendance: null,
      rfidAssigned: true,
      rfidCardId: "AB12CD34",
      stats: {
        totalDays: 1,
        presentDays: 1,
        halfDays: 0,
        leaveDays: 0,
        absentDays: 0,
        leaveCount: 0,
      },
    });

    renderWithProviders(<TeacherSelfAttendance />, "/teacher/attendance/self-attendance");

    await waitFor(() => {
      expect(screen.getByText("Attendance History")).toBeTruthy();
    });

    expect(screen.getByText("RFID Card: AB12CD34")).toBeTruthy();
    expect(screen.getByText("RFID Scan")).toBeTruthy();
    expect(screen.getByText(/Awaiting RFID Scan/i)).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Mark Present Today/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /Check In Present/i })).toBeNull();
    expect(screen.queryByRole("button", { name: /Check In Half Day/i })).toBeNull();
  });

  it("renders direct leave records cleanly in StudentAttendance instead of showing Absent", async () => {
    getStudentProfileMock.mockResolvedValue({
      _id: "stu-1",
      name: "Kabir Verma",
      username: "kabir",
      admissionNumber: "ADM001",
      studentClass: { className: "Class 8", section: { sectionName: "B" } },
    });
    getStudentOwnAttendanceMock.mockResolvedValue({
      attendance: [
        {
          _id: "att-1",
          date: "2026-12-18T00:00:00.000Z",
          session: "2026-27",
          status: "present",
        },
        {
          _id: "att-2",
          date: "2026-12-17T00:00:00.000Z",
          session: "2026-27",
          status: "leave",
        },
      ],
      approvedLeaves: [],
      stats: { totalDays: 2, presentDays: 1, halfDays: 0, leaveDays: 1, absentDays: 0 },
    });

    renderWithProviders(<StudentAttendance />, "/student/attendance");

    await waitFor(() => {
      expect(screen.getByText("Kabir Verma")).toBeTruthy();
    });

    expect(screen.getByText("On Leave")).toBeTruthy();
    expect(screen.getByText("Class 8 (B)")).toBeTruthy();
  });

  it("allows AdminTeacherAttendance to assign RFID card, scan RFID in kiosk, and save faculty statuses", async () => {
    getTeacherAttendanceByDateMock.mockResolvedValue({
      date: "2026-12-20",
      roster: [
        {
          teacher: {
            _id: "t-1",
            name: "Meera Nair",
            username: "meera",
            phone: "9876543210",
            rfidCardId: "AB12CD34",
          },
          attendanceRecord: {
            _id: "ta-1",
            source: "rfid",
            checkInTime: "2026-12-20T08:05:00.000Z",
          },
          approvedLeave: null,
          status: "present",
        },
      ],
      stats: { totalTeachers: 1, present: 1, absent: 0, leave: 0, halfDay: 0, unmarked: 0 },
    });
    bulkMarkTeacherAttendanceMock.mockResolvedValue({ success: true });
    scanTeacherRfidCardMock.mockResolvedValue({
      message: "Check-in recorded for Meera Nair",
      data: { message: "Check-in recorded for Meera Nair" },
    });
    assignTeacherRfidCardMock.mockResolvedValue({ _id: "t-1", rfidCardId: "NEW9988" });

    renderWithProviders(<AdminTeacherAttendance />, "/school/attendance/teacher");

    await waitFor(() => {
      expect(screen.getByText("Meera Nair")).toBeTruthy();
    });
    expect(screen.getByText("AB12CD34")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /RFID Setup/i })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Scan RFID Card/i }));
    fireEvent.change(
      screen.getByPlaceholderText(/Focus and tap teacher RFID card/i),
      { target: { value: "AB12CD34" } }
    );
    fireEvent.click(screen.getByRole("button", { name: /Submit Scan/i }));

    await waitFor(() => {
      expect(scanTeacherRfidCardMock).toHaveBeenCalledWith({
        rfidCardId: "AB12CD34",
        deviceId: "MAIN-GATE-READER",
      });
    });
    const closeButtons = screen.getAllByRole("button", { name: /^Close$/i });
    fireEvent.click(closeButtons[closeButtons.length - 1]);

    const absentRadios = screen.getAllByRole("radio", { name: "Absent" });
    fireEvent.click(absentRadios[0]);

    const saveBtn = screen.getByRole("button", { name: /Save Faculty Attendance/i });
    expect(saveBtn.className).toContain("bg-[var(--color-primary)]");
    fireEvent.click(saveBtn);

    await waitFor(() => {
      expect(bulkMarkTeacherAttendanceMock).toHaveBeenCalledTimes(1);
    });

    const payload = bulkMarkTeacherAttendanceMock.mock.calls[0][0];
    expect(payload.records).toEqual([{ teacher: "t-1", status: "absent" }]);
  });

  it("renders themed AttendanceDetails with Half Day, Leave badges and formatted class label", async () => {
    getStudentMock.mockResolvedValue({
      _id: "stu-9",
      name: "Riya Sen",
      username: "riya",
      admissionNumber: "ADM09",
      rollNumber: "9",
      studentClass: { className: "Class 10", section: { sectionName: "A" } },
      email: "riya@school.edu",
      guardian: { name: "Suman Sen", phone: "9876543210" },
    });
    getAttendanceForStudentMock.mockResolvedValue({
      data: [
        { _id: "r1", date: "2026-12-19T00:00:00.000Z", status: "present", session: "2026-27" },
        { _id: "r2", date: "2026-12-18T00:00:00.000Z", status: "half_day", session: "2026-27" },
        { _id: "r3", date: "2026-12-17T00:00:00.000Z", status: "leave", session: "2026-27" },
      ],
    });

    render(
      <MemoryRouter
        initialEntries={[
          "/school/attendance/student/details/stu-9?session=2026-27&status=half_day&month=12",
        ]}
      >
        <ThemeProvider>
          <Routes>
            <Route
              path="/school/attendance/:type/details/:id"
              element={<AttendanceDetails />}
            />
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Riya Sen")).toBeTruthy();
    });

    expect(screen.getByText("1 Records")).toBeTruthy();
    const clearBtn = screen.getByRole("button", { name: /^Clear$/i });
    fireEvent.click(clearBtn);

    await waitFor(() => {
      expect(screen.getByText("3 Records")).toBeTruthy();
    });
    expect(screen.queryByRole("button", { name: /^Clear$/i })).toBeNull();

    expect(screen.getByText("Class 10 (A)")).toBeTruthy();
    expect(
      screen.getAllByText("Half Day").some((el) => el.tagName === "SPAN")
    ).toBe(true);
    expect(screen.getByText("On Leave")).toBeTruthy();
    const exportBtn = screen.getByRole("button", { name: /Export CSV/i });
    expect(exportBtn.className).toContain("bg-[var(--color-primary)]");
  });

  it("renders AdminRfidSettings inside Settings with webhook, API key copy/rotation, and recent scans", async () => {
    getTeacherRfidConfigMock.mockResolvedValue({
      endpointPath: "/teacher-attendance/rfid/scan",
      rfidApiKey: "rfid-secret-key-123",
      recentScans: [
        {
          _id: "scan-1",
          rfidCardId: "AB12CD34",
          deviceId: "STAFF-GATE-1",
          teacher: { name: "Meera Nair" },
          updatedAt: "2026-12-20T08:05:00.000Z",
        },
      ],
    });
    rotateTeacherRfidKeyMock.mockResolvedValue({ rfidApiKey: "rfid-new-key-999" });

    renderWithProviders(<AdminRfidSettings />, "/school/settings/rfid");

    await waitFor(() => {
      expect(screen.getByDisplayValue("rfid-secret-key-123")).toBeTruthy();
    });

    expect(
      screen.getByRole("heading", { name: "RFID Hardware Settings" })
    ).toBeTruthy();
    expect(screen.getByText("Settings")).toBeTruthy();
    expect(screen.getByText("Meera Nair")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /Rotate Key/i }));

    await waitFor(() => {
      expect(rotateTeacherRfidKeyMock).toHaveBeenCalledTimes(1);
      expect(screen.getByDisplayValue("rfid-new-key-999")).toBeTruthy();
    });
  });
});
