import { describe, it, expect } from "vitest";
import {
  clampDiscountPercentage,
  calculateDiscountBreakdown,
  getClassFeeStructuresTotal,
  calculateStudentFeeBreakdown,
} from "@/utils/feeCalculator";

describe("Frontend feeCalculator utility", () => {
  it("clamps discount percentage between 0 and 100", () => {
    expect(clampDiscountPercentage(-10)).toBe(0);
    expect(clampDiscountPercentage(125)).toBe(100);
    expect(clampDiscountPercentage("17.5")).toBe(17.5);
    expect(clampDiscountPercentage(null)).toBe(0);
  });

  it("calculates gross, discount amount, and net fee accurately", () => {
    expect(calculateDiscountBreakdown(5000, 15)).toEqual({
      grossAmount: 5000,
      discountPercentage: 15,
      discountAmount: 750,
      netAmount: 4250,
    });
  });

  it("computes class fee total from feeStructures with legacy fallback", () => {
    expect(
      getClassFeeStructuresTotal({
        fees: "1000",
        feeStructures: [
          { name: "Tuition", amount: 2500 },
          { name: "Sports", amount: 500 },
        ],
      })
    ).toBe(3000);

    expect(getClassFeeStructuresTotal({ fees: "2200", feeStructures: [] })).toBe(2200);
    expect(getClassFeeStructuresTotal(null)).toBe(0);
  });

  it("computes complete student monthly breakdown without double-counting transport", () => {
    const student = {
      fees: [
        { type: "Tuition", amount: 3000 },
        { type: "Transport Fee (Bus 2)", amount: 1200 },
      ],
      transport: { fees: 1200 },
      discount: { name: "Merit Discount", percentage: 25 },
    };

    expect(calculateStudentFeeBreakdown(student)).toEqual({
      grossAmount: 4200,
      discountPercentage: 25,
      discountAmount: 1050,
      netAmount: 3150,
      discountName: "Merit Discount",
    });
  });

  it("falls back to class feeStructures when student.fees is empty and adds transport", () => {
    const student = {
      fees: [],
      studentClass: {
        feeStructures: [{ name: "Tuition", amount: 4000 }],
      },
      transport: { fees: 1000 },
      discount: { discountStructure: { name: "Sibling", percentage: 10 } },
    };

    expect(calculateStudentFeeBreakdown(student)).toEqual({
      grossAmount: 5000,
      discountPercentage: 10,
      discountAmount: 500,
      netAmount: 4500,
      discountName: "Sibling",
    });
  });
});
