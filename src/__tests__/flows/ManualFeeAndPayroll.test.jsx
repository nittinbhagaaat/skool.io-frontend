import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";
import AdminFeesList from "@/pages/admin/accounts/fees/AdminFeesList";
import AdminPayrollList from "@/pages/admin/accounts/payroll/AdminPayrollList";
import { AdminFeesUpdate } from "@/pages/admin/accounts/fees/AdminFeesUpdate";

const generateFeesMock = vi.fn();
const generatePayrollsMock = vi.fn();
const getAllClassesMock = vi.fn();
const getStudentsByClassMock = vi.fn();
const getTeachersWithQueryMock = vi.fn();

vi.mock("@/services/class.service", () => ({
  getAllClasses: (...args) => getAllClassesMock(...args),
}));

vi.mock("@/services/student.service", () => ({
  getStudentsByClass: (...args) => getStudentsByClassMock(...args),
}));

vi.mock("@/services/fees.service", () => ({
  generateFees: (...args) => generateFeesMock(...args),
  updateFees: vi.fn().mockResolvedValue(true),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: (...args) => getTeachersWithQueryMock(...args),
}));

vi.mock("@/services/payroll.service", () => ({
  generatePayrolls: (...args) => generatePayrollsMock(...args),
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

describe("Manual Fee & Payroll Generation + Modal Wrapping", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAllClassesMock.mockResolvedValue([
      {
        _id: "cls-1",
        className: "Class 10",
        feeStructures: [{ name: "Tuition", amount: 2000 }],
      },
    ]);
    getStudentsByClassMock.mockResolvedValue([
      {
        _id: "stu-1",
        name: "Nitin",
        username: "STU2026",
        admissionNumber: "ADM001",
        feeStatus: "pending",
        fees: [{ type: "Tuition", amount: 2000 }],
      },
    ]);
    getTeachersWithQueryMock.mockResolvedValue([
      {
        _id: "tch-1",
        name: "Prof. Verma",
        username: "TCH001",
        salary: "35000",
      },
    ]);
    generateFeesMock.mockResolvedValue({ success: true });
    generatePayrollsMock.mockResolvedValue({ success: true });
  });

  it("renders AdminFeesUpdate modal via portal with whitespace-normal wrapping inside a whitespace-nowrap table cell", async () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <table>
            <tbody>
              <tr>
                <td className="whitespace-nowrap">
                  <AdminFeesUpdate
                    fees={{ _id: "fee-1", amount: 2000, dueAmount: 2000, isPaid: false }}
                    fetchData={vi.fn()}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole("button", { name: /pay fees/i }));

    const noticeStrong = await screen.findByText(/Notice:/i);
    const noticeBox = noticeStrong.closest("div");
    expect(noticeBox.className).toContain("whitespace-normal");
    expect(noticeBox.className).toContain("break-words");
    expect(document.body.contains(noticeBox)).toBe(true);
  });

  it("generates class fees from DB calculations without prompting for a hardcoded Fee Amount", async () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <AdminFeesList />
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(getAllClassesMock).toHaveBeenCalled());

    fireEvent.change(screen.getByLabelText("select-mock"), {
      target: { value: "cls-1" },
    });

    const genBtn = await screen.findByRole("button", { name: /generate fees/i });
    fireEvent.click(genBtn);

    expect(
      await screen.findByText(/automatic fee calculation:/i)
    ).toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/e\.g\., 5000/i)).not.toBeInTheDocument();

    const monthInput = document.querySelector('input[type="month"]');
    const dateInput = document.querySelector('input[type="date"]');
    fireEvent.change(monthInput, { target: { value: "2026-12" } });
    fireEvent.change(dateInput, { target: { value: "2026-12-25" } });

    fireEvent.click(screen.getByRole("button", { name: /^generate$/i }));

    await waitFor(() => {
      expect(generateFeesMock).toHaveBeenCalledWith({
        classId: "cls-1",
        month: "2026-12",
        dueDate: "2026-12-25",
      });
    });
  });

  it("generates monthly payroll manually from AdminPayrollList header action", async () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <AdminPayrollList />
        </ThemeProvider>
      </MemoryRouter>
    );

    const genBtn = await screen.findByRole("button", {
      name: /generate payroll/i,
    });
    fireEvent.click(genBtn);

    expect(
      await screen.findByText(/automatic salary lookup:/i)
    ).toBeInTheDocument();

    const monthInput = document.querySelector('input[type="month"]');
    const dateInput = document.querySelector('input[type="date"]');
    fireEvent.change(monthInput, { target: { value: "2026-12" } });
    fireEvent.change(dateInput, { target: { value: "2026-12-30" } });

    fireEvent.click(screen.getByRole("button", { name: /^generate$/i }));

    await waitFor(() => {
      expect(generatePayrollsMock).toHaveBeenCalledWith({
        month: "2026-12",
        dueDate: "2026-12-30",
      });
    });
  });
});
