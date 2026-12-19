import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const reviewLeaveMock = vi.fn(async (id, data) => ({ _id: id, ...data }));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: vi.fn(async () => [
    {
      _id: "t1",
      name: "Meera Sharma",
      qualification: "M.Sc, B.Ed",
      experience: 7,
      status: "active",
      createdAt: "2026-12-10T00:00:00Z",
    },
    {
      _id: "t2",
      name: "Rajesh Verma",
      qualification: "M.A",
      experience: 2,
      status: "active",
      createdAt: "2026-12-09T00:00:00Z",
    },
  ]),
}));

vi.mock("@/services/leave.service", () => ({
  getAdminAllLeaves: vi.fn(async () => [
    {
      _id: "lv1",
      applicantType: "teacher",
      applicantTeacher: { name: "Meera Sharma" },
      subject: "Personal emergency leave",
      status: "pending",
    },
    {
      _id: "lv2",
      applicantType: "student",
      applicantStudent: { name: "Aarav" },
      subject: "Fever",
      status: "approved",
    },
  ]),
  reviewLeave: (...args) => reviewLeaveMock(...args),
}));

vi.mock("@/services/teacherTask.service", () => ({
  getAllTeacherTasks: vi.fn(async () => [
    {
      _id: "tk1",
      description: "Prepare Science Exhibition list",
      teacher: { name: "Meera Sharma" },
      status: "pending",
      createdAt: "2026-12-12T00:00:00Z",
    },
  ]),
}));

vi.mock("@/services/payroll.service", () => ({
  getAllPayrolls: vi.fn(async () => [
    { _id: "pr1", amount: 35000, isPaid: false, status: "pending" },
  ]),
}));

vi.mock("@/services/salary.service", () => ({
  getAllSalaries: vi.fn(async () => [{ _id: "sal1", title: "Senior PGT" }]),
}));

import AdminHRDashboard from "@/pages/admin/hr/AdminHRDashboard";

describe("AdminHRDashboard page (/school/hr)", () => {
  beforeEach(() => {
    localStorage.setItem("user", JSON.stringify({ _id: "u1", role: "SCHOOL" }));
    reviewLeaveMock.mockClear();
  });

  it("renders HR Dashboard breadcrumb, live KPIs, quick actions, and approves pending leaves", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/school/hr"]}>
        <AdminHRDashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { level: 1, name: "HR Dashboard" })
      ).toBeInTheDocument();
    });

    expect(screen.getByText("Total Faculty")).toBeInTheDocument();
    expect(screen.getByText("2 Active")).toBeInTheDocument();
    expect(screen.getByText("Pending Leave Requests")).toBeInTheDocument();
    expect(screen.getByText("₹35,000")).toBeInTheDocument();
    expect(screen.getByText("Personal emergency leave")).toBeInTheDocument();
    expect(
      screen.getByText("Prepare Science Exhibition list")
    ).toBeInTheDocument();

    // Quick approve pending leave directly from HR Dashboard
    await user.click(screen.getByRole("button", { name: /Approve/i }));

    await waitFor(() => {
      expect(reviewLeaveMock).toHaveBeenCalledWith("lv1", {
        status: "approved",
      });
    });

    expect(screen.queryByText("Personal emergency leave")).not.toBeInTheDocument();
  });
});
