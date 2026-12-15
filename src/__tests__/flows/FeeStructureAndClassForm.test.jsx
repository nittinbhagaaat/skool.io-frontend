import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

const createClassMock = vi.fn(async () => ({ _id: "cls1" }));
const updateClassMock = vi.fn(async () => ({ _id: "cls1" }));
const createDiscountMock = vi.fn(async () => true);

vi.mock("@/services/class.service", () => ({
  createClass: (...args) => createClassMock(...args),
  updateClassById: (...args) => updateClassMock(...args),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: vi.fn(async () => [{ _id: "t1", name: "Ramesh Kumar" }]),
}));

vi.mock("@/services/section.service", () => ({
  getAllSections: vi.fn(async () => [{ _id: "sec1", name: "A" }]),
}));

vi.mock("@/services/feeStructure.service", () => ({
  getAllFeeStructures: vi.fn(async () => ({
    data: [
      { _id: "fs1", name: "Tuition Fee", amount: 3000 },
      { _id: "fs2", name: "Computer Lab", amount: 750 },
    ],
    pagination: { totalPages: 1, totalItems: 2 },
  })),
  createFeeStructure: vi.fn(async () => true),
  updateFeeStructure: vi.fn(async () => true),
  deleteFeeStructure: vi.fn(async () => true),
}));

vi.mock("@/services/discountStructure.service", () => ({
  getAllDiscountStructures: vi.fn(async () => ({
    data: [{ _id: "ds1", name: "Sibling Discount", percentage: 10, description: "2nd child" }],
    pagination: { totalPages: 1, totalItems: 1 },
  })),
  createDiscountStructure: (...args) => createDiscountMock(...args),
  updateDiscountStructure: vi.fn(async () => true),
  deleteDiscountStructure: vi.fn(async () => true),
}));

import { ClassForm } from "@/components/admin/class/ClassForm";
import FeeStructurePage from "@/pages/admin/accounts/fees/FeeStructurePage";
import AdditionalInfo from "@/components/admin/students/student-profile/AdditionalInfo";
import { Tabs } from "@/components/ui/tabs";

describe("Fee Structures -> Class Fee Selection -> Discount Calculation Flows", () => {
  beforeEach(() => {
    localStorage.setItem("user", JSON.stringify({ _id: "u1", role: "SCHOOL" }));
    createClassMock.mockClear();
    createDiscountMock.mockClear();
  });

  it("selects multiple Fee Structures in ClassForm, auto-calculates total fee, and submits IDs", async () => {
    const user = userEvent.setup();
    const fetchClasses = vi.fn();

    render(
      <MemoryRouter>
        <ClassForm fetchClasses={fetchClasses} />
      </MemoryRouter>
    );

    await user.click(screen.getByRole("button", { name: /Add New Class/i }));

    await waitFor(() => {
      expect(screen.getByText("Tuition Fee")).toBeInTheDocument();
      expect(screen.getByText("Computer Lab")).toBeInTheDocument();
    });

    await user.type(screen.getByLabelText(/Class Name/i), "Grade 8");
    await user.type(screen.getByLabelText(/Class Code/i), "G8A");

    await user.click(screen.getByText("Tuition Fee"));
    await user.click(screen.getByText("Computer Lab"));

    expect(screen.getByText(/Total Monthly Fee: ₹3,750/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Create Class/i }));

    await waitFor(() => {
      expect(createClassMock).toHaveBeenCalledTimes(1);
    });

    expect(createClassMock.mock.calls[0][0]).toMatchObject({
      className: "Grade 8",
      classCode: "G8A",
      feeStructures: ["fs1", "fs2"],
      fees: 3750,
    });
    expect(fetchClasses).toHaveBeenCalled();
  });

  it("renders FeeStructurePage with Fee Structures and Discount Structures tabs and creates a discount", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <FeeStructurePage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Tuition Fee")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("tab", { name: /Discount Structures/i }));

    await waitFor(() => {
      expect(screen.getByText("Sibling Discount")).toBeInTheDocument();
      expect(screen.getByText("10%")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Add Discount Structure/i }));
    await user.type(screen.getByPlaceholderText(/Sibling Discount/i), "Merit Scholarship");
    await user.type(screen.getByPlaceholderText(/e\.g\., 10/i), "25");
    await user.click(screen.getByRole("button", { name: /Add Discount$/i }));

    await waitFor(() => {
      expect(createDiscountMock).toHaveBeenCalledWith({
        name: "Merit Scholarship",
        percentage: 25,
        description: "",
      });
    });
  });

  it("renders student profile AdditionalInfo with itemized fees, discount, and net monthly fee", () => {
    const student = {
      fees: [
        { type: "Tuition Fee", amount: 3500 },
        { type: "Lab Fee", amount: 1500 },
      ],
      discount: {
        name: "Sibling Discount",
        percentage: 20,
      },
    };

    render(
      <Tabs defaultValue="additionalInfo">
        <AdditionalInfo student={student} />
      </Tabs>
    );

    expect(screen.getByText("Net Monthly Fees:")).toBeInTheDocument();
    expect(screen.getByText("₹4,000")).toBeInTheDocument();
    expect(screen.getByText(/Sibling Discount \(20% off ₹5,000\)/i)).toBeInTheDocument();
    expect(screen.getByText("-₹1,000")).toBeInTheDocument();
  });
});
