import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";

const navigateMock = vi.fn();
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => navigateMock,
  };
});

const bulkUploadStudentsMock = vi.fn();
const downloadStudentTemplateMock = vi.fn();
const bulkUploadTeachersMock = vi.fn();
const downloadTeacherTemplateMock = vi.fn();

vi.mock("@/services/student.service", () => ({
  bulkUploadStudents: (...args) => bulkUploadStudentsMock(...args),
  downloadStudentTemplate: (...args) => downloadStudentTemplateMock(...args),
}));

vi.mock("@/services/teacher.service", () => ({
  bulkUploadTeachers: (...args) => bulkUploadTeachersMock(...args),
  downloadTeacherTemplate: (...args) => downloadTeacherTemplateMock(...args),
}));

import AddBulkStudents from "@/pages/admin/frontdesk/AddBulkStudents";
import AddBulkTeachers from "@/pages/admin/hr/AddBulkTeachers";

function createExcelFile(rows, filename) {
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
  const buffer = XLSX.write(wb, { type: "array", bookType: "xlsx" });
  return new File([buffer], filename, {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
}

describe("Bulk Student & Teacher Upload Pages", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    downloadStudentTemplateMock.mockResolvedValue(true);
    downloadTeacherTemplateMock.mockResolvedValue(true);
    bulkUploadStudentsMock.mockResolvedValue({
      success: true,
      data: {
        success: 1,
        failed: 1,
        errors: [{ row: 3, name: "Incomplete Row", error: "Missing class" }],
      },
    });
    bulkUploadTeachersMock.mockResolvedValue({
      success: 1,
      failed: 1,
      errors: [
        { row: 3, name: "Dup Teacher", error: 'Email "dup@school.edu" already exists' },
      ],
    });
  });

  it("renders Bulk Student Upload, previews valid/invalid rows, imports, and navigates to student directory", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AddBulkStudents />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Bulk Student Upload" })
    ).toBeInTheDocument();
    expect(screen.getByText("name *")).toBeInTheDocument();

    const file = createExcelFile(
      [
        { name: "Aarav Patel", gender: "Male", dob: "2010-05-15", class: "Class 10", section: "A" },
        { name: "Incomplete Row", gender: "Female", dob: "2011-01-01", class: "" },
      ],
      "students.xlsx"
    );

    const input = document.getElementById("bulk-student-file");
    fireEvent.change(input, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText("Total: 2")).toBeInTheDocument();
      expect(screen.getByText("Ready: 1")).toBeInTheDocument();
      expect(screen.getByText("Needs Attention: 1")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Import 2 Students/i }));

    await waitFor(() => {
      expect(screen.getByText("Import Completed with Warnings")).toBeInTheDocument();
      expect(screen.getByText("Download Error Report")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /View All Students/i }));
    expect(navigateMock).toHaveBeenCalledWith("/school/user-management/students");
  });

  it("renders Bulk Teacher Upload, flags duplicate sheet emails locally, imports, and navigates cleanly", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AddBulkTeachers />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { name: "Bulk Teacher Upload" })
    ).toBeInTheDocument();
    expect(screen.getByText("qualification *")).toBeInTheDocument();

    const file = createExcelFile(
      [
        {
          name: "Meera Sharma",
          email: "meera@school.edu",
          phone: "9876543210",
          gender: "Female",
          qualification: "M.Sc",
        },
        {
          name: "Dup Teacher",
          email: "MEERA@school.edu",
          phone: "9876543211",
          gender: "Male",
          qualification: "B.Ed",
        },
      ],
      "teachers.xlsx"
    );

    const input = document.getElementById("bulk-teacher-file");
    fireEvent.change(input, { target: { files: [file] } });

    await waitFor(() => {
      expect(screen.getByText("Ready: 1")).toBeInTheDocument();
      expect(screen.getByText("Needs Attention: 1")).toBeInTheDocument();
      expect(screen.getByText("Duplicate email in sheet")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /Import 2 Teachers/i }));

    await waitFor(() => {
      expect(screen.getByText(/already exists/)).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: /View All Teachers/i }));
    expect(navigateMock).toHaveBeenCalledWith("/school/user-management/teachers");
  });
});
