import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";

import AdminExaminations from "@/pages/admin/academics/AdminExaminations";
import StudentExaminations from "@/pages/student/StudentExaminations";

const getAllExaminationsMock = vi.fn();
const publishAdmitCardMock = vi.fn();
const getStudentExaminationsMock = vi.fn();
const getStudentAdmitCardMock = vi.fn();

vi.mock("@/services/examination.service", () => ({
  getAllExaminations: (...args) => getAllExaminationsMock(...args),
  createExamination: vi.fn(),
  updateExaminationById: vi.fn(),
  deleteExaminationById: vi.fn(),
  updateExaminationStatus: vi.fn(),
  publishAdmitCard: (...args) => publishAdmitCardMock(...args),
  getStudentExaminations: (...args) => getStudentExaminationsMock(...args),
  getStudentAdmitCard: (...args) => getStudentAdmitCardMock(...args),
}));

vi.mock("react-to-print", () => ({
  useReactToPrint: () => vi.fn(),
}));

describe("Admit Card Publishing & Student Download Flows", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("allows Admin and Operator with academics.edit to publish admit cards with or without datesheet", async () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        role: "OPERATOR",
        permissions: { academics: { read: true, add: false, edit: true, delete: false } },
      })
    );

    getAllExaminationsMock.mockResolvedValue([
      {
        _id: "exam-1",
        name: "Annual Exam 2026",
        startDate: "2026-03-10T00:00:00.000Z",
        endDate: "2026-03-20T00:00:00.000Z",
        isActive: true,
        admitCard: { isPublished: false, includeDatesheet: true },
      },
    ]);
    publishAdmitCardMock.mockResolvedValue({
      _id: "exam-1",
      admitCard: { isPublished: true, includeDatesheet: false },
    });

    render(
      <MemoryRouter>
        <ThemeProvider>
          <AdminExaminations />
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Annual Exam 2026")).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /Publish Admit Card/i }));
    fireEvent.click(screen.getByText("Publish Without Datesheet"));
    fireEvent.change(
      screen.getByPlaceholderText(/Report 15 minutes early/i),
      { target: { value: "Bring blue pen and school ID card." } }
    );
    fireEvent.click(screen.getAllByRole("button", { name: /Publish Admit Card/i }).slice(-1)[0]);

    await waitFor(() => {
      expect(publishAdmitCardMock).toHaveBeenCalledWith("exam-1", {
        isPublished: true,
        includeDatesheet: false,
        instructions: "Bring blue pen and school ID card.",
      });
    });
  });

  it("hides Admit Card publish action from Operator lacking academics.edit permission", async () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        role: "OPERATOR",
        permissions: { academics: { read: true, add: false, edit: false, delete: false } },
      })
    );

    getAllExaminationsMock.mockResolvedValue([
      {
        _id: "exam-1",
        name: "Mid Term 2026",
        startDate: "2026-09-10T00:00:00.000Z",
        endDate: "2026-09-18T00:00:00.000Z",
        isActive: true,
        admitCard: { isPublished: false },
      },
    ]);

    render(
      <MemoryRouter>
        <ThemeProvider>
          <AdminExaminations />
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Mid Term 2026")).toBeTruthy();
    });

    expect(screen.queryByRole("button", { name: /Publish Admit Card/i })).toBeNull();
  });

  it("lets students open & print published Admit Cards (respecting with/without datesheet)", async () => {
    localStorage.setItem("user", JSON.stringify({ role: "STUDENT" }));

    getStudentExaminationsMock.mockResolvedValue([
      {
        _id: "exam-1",
        name: "Mid Term 2026",
        startDate: "2026-09-10T00:00:00.000Z",
        endDate: "2026-09-18T00:00:00.000Z",
        isActive: true,
        admitCard: { isPublished: true, includeDatesheet: true },
      },
    ]);

    getStudentAdmitCardMock.mockResolvedValue({
      examination: {
        _id: "exam-1",
        name: "Mid Term 2026",
        startDate: "2026-09-10T00:00:00.000Z",
        endDate: "2026-09-18T00:00:00.000Z",
      },
      student: {
        name: "Aarav Sharma",
        username: "STU202601",
        admissionNumber: "ADM101",
        studentClass: { className: "Class 10" },
        section: { name: "A" },
        guardian: { name: "Rajesh Sharma" },
      },
      school: { name: "Springfield Public School", session: "2026-27" },
      includeDatesheet: true,
      instructions: "Arrive 15 minutes early.",
      schedules: [
        {
          _id: "s-1",
          subject: { subjectName: "Mathematics", subjectCode: "MTH10" },
          date: "2026-09-11T00:00:00.000Z",
          startTime: "09:00",
          endTime: "12:00",
        },
      ],
    });

    render(
      <MemoryRouter>
        <StudentExaminations />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText("Mid Term 2026")).toBeTruthy();
    });

    fireEvent.click(screen.getByRole("button", { name: /^Admit Card$/i }));

    await waitFor(() => {
      expect(screen.getByText("Examination Admit Card")).toBeTruthy();
    });
    expect(screen.getByText("Aarav Sharma")).toBeTruthy();
    expect(screen.getByText("Mathematics")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Download \/ Print PDF/i })).toBeTruthy();
  });
});
