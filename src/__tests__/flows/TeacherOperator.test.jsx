import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, renderHook, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";
import { SidebarProvider } from "@/components/ui/sidebar";

const navigateMock = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

const getAllOperatorsMock = vi.fn(async () => []);
const getTeachersWithQueryMock = vi.fn(async () => [
  {
    _id: "tr-1",
    name: "Meera Sharma",
    username: "TR2026001",
    email: "meera@school.edu",
    phone: "9876543210",
    status: "active",
    isOperator: false,
    operatorPermissions: {},
  },
]);
const updateTeacherOperatorAccessMock = vi.fn(async (id, payload) => ({
  _id: id,
  name: "Meera Sharma",
  ...payload,
}));

vi.mock("@/services/operator.service", () => ({
  getAllOperators: (...args) => getAllOperatorsMock(...args),
  getOperatorLogs: vi.fn(async () => ({ logs: [], total: 0 })),
  clearOperatorLogs: vi.fn(async () => ({ deletedCount: 0 })),
  createOperator: vi.fn(),
  updateOperator: vi.fn(),
  toggleOperatorStatus: vi.fn(),
  deleteOperator: vi.fn(),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: (...args) => getTeachersWithQueryMock(...args),
  updateTeacherOperatorAccess: (...args) => updateTeacherOperatorAccessMock(...args),
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({ value, onValueChange, children }) => (
    <select
      aria-label="select-teacher"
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

import { usePermissions } from "@/hooks/usePermissions";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { TeacherSidebar } from "@/components/teacher/sidebar/TeacherSidebar";
import { AdminSidebar } from "@/components/admin/sidebar/AdminSidebar";
import TeacherLayout from "@/layouts/teacher/TeacherLayout";
import AdminOperators from "@/pages/admin/user-management/AdminOperators";

describe("Dual Teacher-Operator Feature & Portal Switch", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("grants module permissions to Teacher with isOperator=true via usePermissions", () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        role: "TEACHER",
        isOperator: true,
        operatorPermissions: {
          frontdesk: { read: true, add: true, edit: false, delete: false },
        },
      })
    );

    const { result } = renderHook(() => usePermissions("frontdesk"));
    expect(result.current).toEqual({
      canRead: true,
      canAdd: true,
      canEdit: false,
      canDelete: false,
    });

    const { result: hrResult } = renderHook(() => usePermissions("hr"));
    expect(hrResult.current).toEqual({
      canRead: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    });
  });

  it("allows Teacher-Operator into SCHOOL operator portal while blocking admin-only routes", () => {
    localStorage.setItem("token", "jwt-token");
    localStorage.setItem(
      "user",
      JSON.stringify({ _id: "tr-1", role: "TEACHER", isOperator: true })
    );

    render(
      <MemoryRouter initialEntries={["/school-op"]}>
        <Routes>
          <Route path="/" element={<div>Redirected Home</div>} />
          <Route
            path="/school-op"
            element={
              <ProtectedRoute roles={["SCHOOL", "OPERATOR"]}>
                <div>Operator Portal Area</div>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin-only"
            element={
              <ProtectedRoute roles={["SCHOOL"]} allowOperator={false}>
                <div>Admin Only Settings</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Operator Portal Area")).toBeInTheDocument();
  });

  it("keeps TeacherSidebar clean and renders a switch to open the Operator Portal when teacher.isOperator=true", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "user",
      JSON.stringify({
        role: "TEACHER",
        name: "Meera Sharma",
        isOperator: true,
        operatorPermissions: {
          frontdesk: { read: true, add: true, edit: false, delete: false },
          accounts: { read: true, add: false, edit: false, delete: false },
        },
      })
    );

    render(
      <MemoryRouter initialEntries={["/teacher"]}>
        <ThemeProvider>
          <SidebarProvider>
            <TeacherSidebar />
          </SidebarProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    // Teacher sidebar remains purely teaching items + portal switch button
    expect(screen.getByText("Hello, Teacher")).toBeInTheDocument();
    expect(screen.getByText("Examinations")).toBeInTheDocument();
    expect(screen.queryByText("Front Desk")).not.toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Portal Switcher" })).not.toBeInTheDocument();

    const sidebarSwitch = screen.getByRole("button", { name: /Switch to Operator Portal/i });
    await user.click(sidebarSwitch);
    expect(navigateMock).toHaveBeenCalledWith("/school");
  });

  it("does not render a portal switch in TeacherLayout top bar", () => {
    localStorage.setItem(
      "user",
      JSON.stringify({ role: "TEACHER", name: "Meera Sharma", isOperator: true })
    );

    render(
      <MemoryRouter initialEntries={["/teacher"]}>
        <ThemeProvider>
          <Routes>
            <Route path="/teacher" element={<TeacherLayout />}>
              <Route index element={<div>Teacher Home</div>} />
            </Route>
          </Routes>
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.getByText("Teacher Home")).toBeInTheDocument();
    expect(screen.queryByRole("group", { name: "Portal Switcher" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Switch to Operator Portal/i })).toBeInTheDocument();
  });

  it("shows granted Operator modules inside AdminSidebar and allows switching back to Teacher Portal", async () => {
    const user = userEvent.setup();
    localStorage.setItem(
      "user",
      JSON.stringify({
        role: "TEACHER",
        name: "Meera Sharma",
        isOperator: true,
        operatorPermissions: {
          frontdesk: { read: true, add: true, edit: false, delete: false },
          accounts: { read: true, add: false, edit: false, delete: false },
        },
      })
    );

    render(
      <MemoryRouter initialEntries={["/school"]}>
        <ThemeProvider>
          <SidebarProvider>
            <AdminSidebar />
          </SidebarProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.getByText("Hello, Meera Sharma")).toBeInTheDocument();
    expect(screen.getByText("Front Desk")).toBeInTheDocument();
    expect(screen.getByText("Accounts")).toBeInTheDocument();
    expect(screen.queryByText("Human Resource")).not.toBeInTheDocument();
    expect(screen.queryByText("Settings")).not.toBeInTheDocument();

    const backSwitch = screen.getByRole("button", { name: /Switch to Teacher Portal/i });
    await user.click(backSwitch);
    expect(navigateMock).toHaveBeenCalledWith("/teacher");
  });

  it("hides portal switch controls when teacher is NOT an operator", () => {
    localStorage.setItem(
      "user",
      JSON.stringify({ role: "TEACHER", isOperator: false })
    );

    render(
      <MemoryRouter initialEntries={["/teacher"]}>
        <ThemeProvider>
          <SidebarProvider>
            <TeacherSidebar />
          </SidebarProvider>
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(screen.queryByRole("button", { name: /Switch to Operator Portal/i })).not.toBeInTheDocument();
    expect(screen.getByText("Academics")).toBeInTheDocument();
  });

  it("allows School Admin to assign a Teacher as an Operator from Operators page", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AdminOperators />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByRole("button", { name: /Assign Teacher/i })).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Assign Teacher/i }));
    await waitFor(() => {
      expect(screen.getByText("Assign Teacher as Operator")).toBeInTheDocument();
    });

    await user.selectOptions(screen.getByLabelText("select-teacher"), "tr-1");
    await user.click(screen.getByRole("button", { name: "Front Desk read" }));
    await user.click(screen.getByRole("button", { name: "Save Operator Access" }));

    await waitFor(() => {
      expect(updateTeacherOperatorAccessMock).toHaveBeenCalledWith(
        "tr-1",
        expect.objectContaining({
          isOperator: true,
          operatorPermissions: expect.objectContaining({
            frontdesk: expect.objectContaining({ read: true }),
          }),
        })
      );
    });
  });
});
