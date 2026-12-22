import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const navigateMock = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

const getAllOperatorsMock = vi.fn(async () => []);
const getOperatorLogsMock = vi.fn();
const clearOperatorLogsMock = vi.fn(async ({ mode, ids }) => ({
  deletedCount: mode === "all" ? 32 : ids.length,
}));

vi.mock("@/services/operator.service", () => ({
  getAllOperators: (...args) => getAllOperatorsMock(...args),
  getOperatorLogs: (...args) => getOperatorLogsMock(...args),
  clearOperatorLogs: (...args) => clearOperatorLogsMock(...args),
  createOperator: vi.fn(),
  updateOperator: vi.fn(),
  toggleOperatorStatus: vi.fn(),
  deleteOperator: vi.fn(),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: vi.fn(async () => []),
  updateTeacherOperatorAccess: vi.fn(),
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({ value, onValueChange, children }) => (
    <select
      aria-label={`select-${value || "filter"}`}
      value={value || "all"}
      onChange={(e) => onValueChange && onValueChange(e.target.value)}
    >
      {children}
    </select>
  ),
  SelectTrigger: () => null,
  SelectValue: () => null,
  SelectContent: ({ children }) => <>{children}</>,
  SelectItem: ({ value, children }) => <option value={value}>{children}</option>,
}));

import AdminOperators from "@/pages/admin/user-management/AdminOperators";
import AdminOperatorLogs from "@/pages/admin/user-management/AdminOperatorLogs";

describe("Operator Activity Logs (Preview + Dedicated Page)", () => {
  const sampleLogs = [
    {
      _id: "log-1",
      actorName: "Meera Sharma",
      actorUsername: "TR2026001",
      actorRole: "TEACHER",
      module: "frontdesk",
      action: "CREATE",
      method: "POST",
      path: "/api/student/register",
      statusCode: 201,
      description: "Added new student - Aarav Patel (Class 10)",
      ipAddress: "127.0.0.1",
      createdAt: "2026-12-22T12:00:00.000Z",
    },
    {
      _id: "log-2",
      actorName: "Rohan Desk",
      actorUsername: "rohan_ops",
      actorRole: "OPERATOR",
      module: "accounts",
      action: "UPDATE",
      method: "PUT",
      path: "/api/fees/pay",
      statusCode: 200,
      description: "Recorded fee payment (₹5000)",
      ipAddress: "127.0.0.1",
      createdAt: "2026-12-22T11:30:00.000Z",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    getOperatorLogsMock.mockResolvedValue({
      logs: sampleLogs,
      total: 32,
      page: 1,
      limit: 25,
      totalPages: 2,
    });
  });

  it("renders Recent Operator Logs preview on AdminOperators page with View All Logs button", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AdminOperators />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Recent Operator Logs")).toBeInTheDocument();
    });

    expect(getOperatorLogsMock).toHaveBeenCalledWith({ limit: 6 });
    expect(screen.getByText("32 Total")).toBeInTheDocument();
    expect(screen.getByText("Meera Sharma")).toBeInTheDocument();
    expect(screen.getByText("Teacher-Op")).toBeInTheDocument();

    const viewAllBtn = screen.getByRole("button", { name: /View All Logs/i });
    await user.click(viewAllBtn);
    expect(navigateMock).toHaveBeenCalledWith(
      "/school/user-management/operators/logs"
    );
  });

  it("renders dedicated AdminOperatorLogs page with filters, pagination, and Back navigation", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AdminOperatorLogs />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Operator Activity Logs" })
      ).toBeInTheDocument();
    });

    expect(screen.getByText("32 Records")).toBeInTheDocument();
    expect(screen.getByText("Rohan Desk")).toBeInTheDocument();
    expect(screen.getByText("Added new student - Aarav Patel (Class 10)")).toBeInTheDocument();
    expect(screen.queryByText(/Status \/ IP/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\/api\//)).not.toBeInTheDocument();

    // Filter by Teacher-Operators
    await user.click(screen.getByRole("button", { name: "Teacher-Operators" }));
    await waitFor(() => {
      expect(getOperatorLogsMock).toHaveBeenCalledWith(
        expect.objectContaining({ actorRole: "TEACHER", page: 1 })
      );
    });

    // Trigger pagination Next -> page 2
    await user.click(screen.getByRole("button", { name: /Next/i }));
    await waitFor(() => {
      expect(getOperatorLogsMock).toHaveBeenCalledWith(
        expect.objectContaining({ page: 2 })
      );
    });

    // Back to Operators page
    await user.click(screen.getByRole("button", { name: /Back to Operators/i }));
    expect(navigateMock).toHaveBeenCalledWith("/school/user-management/operators");
  });

  it("allows clearing logs by selection and clearing all logs after confirmation", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AdminOperatorLogs />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Meera Sharma")).toBeInTheDocument();
    });

    // Select a single log entry
    const meeraCheckbox = screen.getByLabelText("Select log for Meera Sharma");
    await user.click(meeraCheckbox);

    await user.click(screen.getByRole("button", { name: /Clear Selected \(1\)/i }));
    expect(screen.getByText("Clear 1 selected log(s)?")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Delete Selected" }));
    await waitFor(() => {
      expect(clearOperatorLogsMock).toHaveBeenCalledWith({
        mode: "selected",
        ids: ["log-1"],
      });
    });

    // Clear all logs
    await user.click(screen.getByRole("button", { name: "Clear All Logs" }));
    expect(screen.getByText("Clear all operator logs?")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear All Logs" }));
    await waitFor(() => {
      expect(clearOperatorLogsMock).toHaveBeenCalledWith({
        mode: "all",
        ids: [],
      });
    });
  });
});
