import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import AdminNotices from "@/pages/admin/academics/AdminNotices";
import TeacherNotices from "@/pages/teacher/TeacherNotices";
import StudentNotices from "@/pages/student/StudentNotices";

const getNoticesMock = vi.fn();
const createNewNoticeMock = vi.fn();
const updateNoticeByIdMock = vi.fn();
const deleteNoticeByIdMock = vi.fn();
const getTeacherNoticesMock = vi.fn();
const getStudentNoticesMock = vi.fn();

vi.mock("@/services/notice.service", () => ({
  getNotices: (...args) => getNoticesMock(...args),
  createNewNotice: (...args) => createNewNoticeMock(...args),
  updateNoticeById: (...args) => updateNoticeByIdMock(...args),
  deleteNoticeById: (...args) => deleteNoticeByIdMock(...args),
  getTeacherNotices: (...args) => getTeacherNoticesMock(...args),
  getStudentNotices: (...args) => getStudentNoticesMock(...args),
}));

vi.mock("@/hooks/usePermissions", () => ({
  usePermissions: () => ({
    canAdd: true,
    canEdit: true,
    canDelete: true,
  }),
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

const renderWithRouter = (ui, route = "/") =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>{ui}</ThemeProvider>
    </MemoryRouter>
  );

describe("Notice Management across Admin, Teacher, and Student portals", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders AdminNotices with category/priority filters, creates a notice, and switches to Card view", async () => {
    getNoticesMock.mockResolvedValue([
      {
        _id: "n-1",
        title: "Exam Timetable Released",
        message: "Final exam dates are live.",
        audience: "student",
        category: "exam",
        priority: "important",
        isPinned: true,
        postedBy: "Principal",
        createdAt: "2026-12-20T10:00:00.000Z",
      },
      {
        _id: "n-2",
        title: "Staff Briefing",
        message: "Meeting at 2 PM.",
        audience: "teacher",
        category: "general",
        priority: "normal",
        isPinned: false,
        postedBy: "School Admin",
        createdAt: "2026-12-19T10:00:00.000Z",
      },
    ]);
    createNewNoticeMock.mockResolvedValue({
      _id: "n-3",
      title: "Winter Holiday",
      message: "School closed Monday",
      audience: "all",
    });

    renderWithRouter(<AdminNotices />, "/school/academics/notices");

    await waitFor(() => {
      expect(screen.getByText("Exam Timetable Released")).toBeTruthy();
    });
    expect(screen.getByText("Staff Briefing")).toBeTruthy();

    // Create notice modal
    fireEvent.click(screen.getByRole("button", { name: /Create Notice/i }));
    fireEvent.change(screen.getByLabelText(/Notice Title/i), {
      target: { value: "Winter Holiday" },
    });
    fireEvent.change(screen.getByLabelText(/Notice Message/i), {
      target: { value: "School closed Monday" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Publish Notice/i }));

    await waitFor(() => {
      expect(createNewNoticeMock).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Winter Holiday",
          message: "School closed Monday",
          audience: "all",
        })
      );
    });

    // Switch to Card view
    fireEvent.click(screen.getByRole("button", { name: /Card view/i }));
    expect(screen.getAllByText("Pinned").length).toBeGreaterThanOrEqual(2);
  });

  it("renders TeacherNotices and opens View Details modal with full notice content", async () => {
    getTeacherNoticesMock.mockResolvedValue([
      {
        _id: "n-t1",
        title: "RFID Attendance Policy",
        message: "Scan RFID card at the staff gate.",
        audience: "teacher",
        category: "urgent",
        priority: "urgent",
        isPinned: true,
        postedBy: "Principal Sharma",
        createdAt: "2026-12-20T09:00:00.000Z",
      },
    ]);

    renderWithRouter(<TeacherNotices />, "/teacher/notices");

    await waitFor(() => {
      expect(screen.getByText("RFID Attendance Policy")).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /View Details/i }));

    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeTruthy();
    });
    expect(screen.getAllByText("Principal Sharma").length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText("Scan RFID card at the staff gate.").length).toBeGreaterThan(0);
  });

  it("renders StudentNotices with Students badge, Clear filter support, and details modal", async () => {
    getStudentNoticesMock.mockResolvedValue([
      {
        _id: "n-s1",
        title: "Science Fair Registration",
        message: "Submit models by Friday.",
        audience: "student",
        category: "event",
        priority: "important",
        isPinned: true,
        postedBy: "Science Dept",
        createdAt: "2026-12-20T08:00:00.000Z",
        expiresAt: "2026-12-30T00:00:00.000Z",
      },
    ]);

    renderWithRouter(
      <StudentNotices />,
      "/student/notices?audience=student&category=event"
    );

    await waitFor(() => {
      expect(screen.getByText("Science Fair Registration")).toBeTruthy();
    });

    expect(
      screen.getAllByText("Students").some((el) => el.tagName === "SPAN")
    ).toBe(true);

    const clearBtn = screen.getByRole("button", { name: /^Clear$/i });
    fireEvent.click(clearBtn);
    await waitFor(() => {
      expect(screen.queryByRole("button", { name: /^Clear$/i })).toBeNull();
    });
  });
});
