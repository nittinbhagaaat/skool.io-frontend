import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const getFrontdeskDashboardMock = vi.fn();
const getAccountsDashboardMock = vi.fn();

vi.mock("recharts", () => {
  const Stub = ({ children }) => <div data-testid="recharts-stub">{children}</div>;
  return {
    ResponsiveContainer: Stub,
    BarChart: Stub,
    LineChart: Stub,
    PieChart: Stub,
    AreaChart: Stub,
    Bar: () => null,
    Line: () => null,
    Pie: ({ children }) => <div>{children}</div>,
    Area: () => null,
    CartesianGrid: () => null,
    Cell: () => null,
    XAxis: () => null,
    YAxis: () => null,
    Tooltip: () => null,
    Legend: () => null,
  };
});

vi.mock("@/services/frontdesk.service", () => ({
  getDashboardData: (...args) => getFrontdeskDashboardMock(...args),
}));

vi.mock("@/services/account.service", () => ({
  getAccountsDashboard: (...args) => getAccountsDashboardMock(...args),
}));

import AdminFrontDeskDashboard from "@/pages/admin/frontdesk/AdminFrontDeskDashboard";
import AdminAccountsDashboard from "@/pages/admin/accounts/AdminAccountsDashboard";

describe("Front Desk and Accounts Dashboards", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    getFrontdeskDashboardMock.mockResolvedValue({
      kpis: {
        totalStudents: 320,
        totalAdmissionsMonth: 12,
        liveEnquiries: 5,
        totalEnquiriesMonth: 8,
        newWebsiteContacts: 3,
        totalFeesCollectedMonth: 125000,
        totalPendingFeesThisMonth: 24000,
        activeVisitorsNow: 2,
        totalVisitorsToday: 9,
      },
      admissionsByClass: [{ grade: "Class 10", count: 40 }],
      countByGender: [{ name: "Male", value: 180 }, { name: "Female", value: 140 }],
      visitorTrends: [{ timestamp: 600, checkins: 2, checkouts: 1 }],
      recentAdmissions: [
        {
          _id: "stu-1",
          name: "Aarav Patel",
          class: "Class 10",
          section: "Section A",
          date: "14 Dec 2026",
          status: "active",
        },
      ],
      recentEnquiries: [
        {
          _id: "enq-1",
          studentName: "Diya Nair",
          forClass: "Class 8",
          guardianName: "Suresh Nair",
          phone: "9876543210",
          status: "live",
          date: "15 Dec 2026",
        },
      ],
      recentVisitors: [
        {
          name: "Ravi Guest",
          date: "15 Dec 2026",
          purpose: "Admission Enquiry",
          checkin: "10:15",
          checkout: "",
        },
      ],
      avgVisitorDuration: { formatted: "28 mins" },
    });

    getAccountsDashboardMock.mockResolvedValue({
      kpis: {
        netProfit: 78000,
        totalCollectableFeesMonth: 200000,
        totalFeesMonth: 140000,
        pendingFeesMonth: 60000,
        totalOverdueFees: 15000,
        overdueFeesCount: 4,
        totalPayrollMonth: 55000,
        pendingPayrollMonth: 35000,
        pendingPayrollCount: 2,
        totalExpensesMonth: 17000,
        totalIncomeMonth: 10000,
      },
      monthlyTrends: [{ month: "Dec", fees: 140000, income: 10000, expenses: 17000, payroll: 55000 }],
      expensesByCategory: [{ name: "Utilities", value: 17000 }],
      incomeBySource: [{ name: "Library Fine", value: 10000 }],
      feeCollectionStatus: [{ name: "Paid", value: 25 }],
      cashFlow: {
        totalIncome: 150000,
        totalExpense: 72000,
        netProfit: 78000,
        profitMargin: "52.00",
      },
      recentTransactions: [
        {
          type: "Fee",
          description: "Fee from Aarav Patel",
          amount: 12000,
          date: "Dec 15, 2026",
          status: "credit",
        },
        {
          type: "Payroll",
          description: "Salary paid to Meera Sharma (December)",
          amount: 35000,
          date: "Dec 14, 2026",
          status: "debit",
        },
      ],
    });
  });

  it("renders upgraded Front Desk dashboard with enquiries, website leads badge, and refresh action", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <AdminFrontDeskDashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Front Desk Dashboard" })
      ).toBeInTheDocument();
    });

    expect(screen.getByText("320")).toBeInTheDocument();
    expect(screen.getByText("3 New")).toBeInTheDocument();
    expect(screen.getByText("Recent Admissions")).toBeInTheDocument();
    expect(screen.getByText("Recent Admission Enquiries")).toBeInTheDocument();
    expect(screen.getByText("Diya Nair")).toBeInTheDocument();
    expect(screen.getByText("28 mins")).toBeInTheDocument();
    expect(screen.getByText("Avg. Visitor Duration")).toBeInTheDocument();
    expect(screen.getByText("Checkout Completion")).toBeInTheDocument();
    expect(screen.getByText("Common Visit Reasons")).toBeInTheDocument();
    expect(screen.getAllByText(/Admission Enquiry/).length).toBeGreaterThanOrEqual(2);
    expect(container.querySelector(".border-t-4")).toBeNull();

    const refreshBtn = screen.getByRole("button", { name: /refresh/i });
    await user.click(refreshBtn);
    await waitFor(() => {
      expect(getFrontdeskDashboardMock).toHaveBeenCalledTimes(2);
    });
  });

  it("renders upgraded Accounts dashboard with working header actions, valid routes, arrears alerts, and tx filters", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <MemoryRouter>
        <AdminAccountsDashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(
        screen.getByRole("heading", { name: "Accounts Dashboard" })
      ).toBeInTheDocument();
    });

    // Header actions (both Refresh and Export Report must render cleanly)
    const refreshBtn = screen.getByRole("button", { name: /refresh/i });
    expect(screen.getByRole("button", { name: /export report/i })).toBeInTheDocument();

    await user.click(refreshBtn);
    await waitFor(() => {
      expect(getAccountsDashboardMock).toHaveBeenCalledTimes(2);
    });

    // Verify all 5 quick action routes match App.jsx
    const links = screen.getAllByRole("link").map((el) => el.getAttribute("href"));
    expect(links).toContain("/school/accounts/fees");
    expect(links).toContain("/school/accounts/income");
    expect(links).toContain("/school/accounts/expense");
    expect(links).toContain("/school/accounts/payroll");
    expect(links).toContain("/school/accounts/fees/create");

    // Verify Overdue Fees & Pending Payroll alerts & no top border strips on cards
    expect(screen.getByText("4 Invoices")).toBeInTheDocument();
    expect(screen.getByText("2 Pending")).toBeInTheDocument();
    expect(container.querySelector(".border-t-4")).toBeNull();

    // Verify Recent Transactions filters
    expect(screen.getByText("Fee from Aarav Patel")).toBeInTheDocument();
    expect(screen.getByText("Salary paid to Meera Sharma (December)")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Credits Only" }));
    expect(screen.getByText("Fee from Aarav Patel")).toBeInTheDocument();
    expect(screen.queryByText("Salary paid to Meera Sharma (December)")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Debits Only" }));
    expect(screen.queryByText("Fee from Aarav Patel")).not.toBeInTheDocument();
    expect(screen.getByText("Salary paid to Meera Sharma (December)")).toBeInTheDocument();
  });
});
