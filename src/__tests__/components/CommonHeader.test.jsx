import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import { buildBreadcrumbs } from "@/utils/breadcrumbs";
import { Button } from "@/components/ui/button";

describe("Breadcrumbs across all roles", () => {
  it("builds valid navigable trails for School Admin / Operator routes", () => {
    const crumbs = buildBreadcrumbs("/school/academics/classes", { title: "All Classes" });
    expect(crumbs).toEqual([
      { label: "Dashboard", to: "/school", isCurrent: false, isHome: true },
      { label: "Academics", to: null, isCurrent: false, isHome: false },
      { label: "All Classes", to: null, isCurrent: true, isHome: false },
    ]);

    const feeStructCrumbs = buildBreadcrumbs("/school/accounts/fees/create");
    expect(feeStructCrumbs.map((c) => c.label)).toEqual([
      "Dashboard",
      "Accounts",
      "Fees",
      "Fee & Discount Structure",
    ]);
    expect(feeStructCrumbs[1].to).toBe("/school/accounts");
    expect(feeStructCrumbs[2].to).toBe("/school/accounts/fees");
  });

  it("builds valid trails for Teacher, Student, and SuperAdmin routes", () => {
    const teacherCrumbs = buildBreadcrumbs("/teacher/attendance/mark-attendance", {
      title: "Mark Attendance",
    });
    expect(teacherCrumbs[0]).toMatchObject({ label: "Dashboard", to: "/teacher" });
    expect(teacherCrumbs[1]).toMatchObject({ label: "Attendance", to: "/teacher/attendance" });
    expect(teacherCrumbs[2]).toMatchObject({ label: "Mark Attendance", isCurrent: true });

    const studentCrumbs = buildBreadcrumbs("/student/leave", { title: "Leave Management" });
    expect(studentCrumbs).toEqual([
      { label: "Dashboard", to: "/student", isCurrent: false, isHome: true },
      { label: "Leave Management", to: null, isCurrent: true, isHome: false },
    ]);

    const superAdminCrumbs = buildBreadcrumbs("/admin/schools/65a111111111111111111111/edit", {
      title: "Edit School",
    });
    expect(superAdminCrumbs[0]).toMatchObject({ label: "Super Admin", to: "/admin" });
    expect(superAdminCrumbs[1]).toMatchObject({ label: "Schools", to: null });
    expect(superAdminCrumbs[2]).toMatchObject({
      label: "School Details",
      to: "/admin/schools/65a111111111111111111111",
    });
    expect(superAdminCrumbs[3]).toMatchObject({ label: "Edit School", isCurrent: true });
  });

  it("renders CommonHeader breadcrumb links, heading, and action elements", () => {
    render(
      <MemoryRouter initialEntries={["/school/accounts/fees/create"]}>
        <CommonHeader
          title="Fee & Discount Structure"
          elements={[<Button key="add">Add Fee</Button>]}
        />
      </MemoryRouter>
    );

    const nav = screen.getByRole("navigation", { name: /breadcrumb/i });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("href", "/school");
    expect(screen.getByRole("link", { name: "Accounts" })).toHaveAttribute(
      "href",
      "/school/accounts"
    );
    expect(screen.getByRole("link", { name: "Fees" })).toHaveAttribute(
      "href",
      "/school/accounts/fees"
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Fee & Discount Structure" })
    ).toBeInTheDocument();
    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent(
      "Fee & Discount Structure"
    );
    expect(screen.getByRole("button", { name: "Add Fee" })).toBeInTheDocument();
  });
});
