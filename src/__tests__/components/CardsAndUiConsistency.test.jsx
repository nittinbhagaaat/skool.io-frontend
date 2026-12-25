import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";
import { Button } from "@/components/ui/button";
import TeacherCard from "@/components/admin/teachers/TeacherCard";
import StudentCard from "@/components/admin/students/StudentCard";
import { AdminStudentIds } from "@/pages/admin/ids/AdminStudentIds";
import AdminStudentsReport from "@/pages/admin/reports/AdminStudentsReport";

const getAllClassesMock = vi.fn();
const axiosPostMock = vi.fn();

vi.mock("@/services/class.service", () => ({
  getAllClasses: (...args) => getAllClassesMock(...args),
}));

vi.mock("@/services/report.service", () => ({
  downloadStudentReport: vi.fn().mockResolvedValue(true),
}));

vi.mock("axios", () => ({
  default: {
    post: (...args) => axiosPostMock(...args),
  },
}));

vi.mock("@/hooks/usePermissions", () => ({
  usePermissions: () => ({
    canAdd: true,
    canEdit: true,
    canDelete: false,
  }),
}));

describe("UI Consistency: Unified Button, Teacher/Student Cards, ID Cards & Reports", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAllClassesMock.mockResolvedValue([
      { _id: "cls-1", className: "Class 10", studentsCount: 24 },
    ]);
    axiosPostMock.mockResolvedValue({
      data: {
        idCards: [
          {
            name: "Nitin Bhagat",
            orientation: "portrait",
            html: "<div>ID Card Nitin</div>",
          },
          {
            name: "Aarav Sharma",
            orientation: "landscape",
            html: "<div>ID Card Aarav</div>",
          },
        ],
      },
    });
  });

  it("renders a single consistent rounded-lg Button across variants and sizes", () => {
    render(
      <div>
        <Button>Default Action</Button>
        <Button variant="primary" size="sm">
          Small Primary
        </Button>
        <Button variant="outline" size="lg">
          Large Outline
        </Button>
      </div>
    );

    const b1 = screen.getByRole("button", { name: /default action/i });
    const b2 = screen.getByRole("button", { name: /small primary/i });
    const b3 = screen.getByRole("button", { name: /large outline/i });

    for (const btn of [b1, b2, b3]) {
      expect(btn.className).toContain("rounded-lg");
      expect(btn.className).not.toContain("rounded-full");
      expect(btn.className).not.toContain("rounded-md");
    }
  });

  it("renders TeacherCard with username, copy button, phone, DOB, and guards invalid DOB", () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText: writeTextMock } });

    const teacher = {
      _id: "tch-1",
      name: "Prof. Arvinderjeet Singh",
      username: "TCH202601",
      phone: "9876543210",
      dob: "1988-05-14T00:00:00.000Z",
      email: "arvinder@school.edu",
      qualification: "M.Sc Physics",
      status: "active",
      address: { city: "Chandigarh", state: "Punjab" },
    };

    render(
      <MemoryRouter>
        <TeacherCard teacher={teacher} refresh={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText("TCH202601")).toBeInTheDocument();
    expect(screen.getByText("9876543210")).toBeInTheDocument();
    expect(screen.getByText(/14 May 1988/i)).toBeInTheDocument();
    expect(screen.queryByText(/Invalid Date/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /copy username/i }));
    expect(writeTextMock).toHaveBeenCalledWith("TCH202601");
  });

  it("renders StudentCard with username, copy button, phone, DOB, and guardian details", () => {
    const writeTextMock = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText: writeTextMock } });

    const student = {
      _id: "stu-1",
      name: "Nitin Bhagat",
      username: "STU202601",
      admissionNumber: "ADM101",
      phone: "9988776655",
      dob: "2010-08-21T00:00:00.000Z",
      email: "nitin@school.edu",
      status: "active",
      studentClass: { className: "Class 10" },
      section: { name: "A" },
      guardian: {
        name: "Rajesh Bhagat",
        relation: "Father",
        phone: "9112233445",
      },
      address: { city: "Ludhiana", state: "Punjab" },
    };

    render(
      <MemoryRouter>
        <StudentCard student={student} refresh={vi.fn()} />
      </MemoryRouter>
    );

    expect(screen.getByText("STU202601")).toBeInTheDocument();
    expect(screen.getByText("9988776655")).toBeInTheDocument();
    expect(screen.getByText(/21 Aug 2010/i)).toBeInTheDocument();
    expect(screen.getByText("Rajesh Bhagat")).toBeInTheDocument();
    expect(screen.getByText("Father")).toBeInTheDocument();
    expect(screen.getByText("9112233445")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /copy username/i }));
    expect(writeTextMock).toHaveBeenCalledWith("STU202601");
  });

  it("generates student ID cards and lets admin filter generated cards", async () => {
    render(
      <MemoryRouter initialEntries={["/school/id-cards/students?class=cls-1"]}>
        <ThemeProvider>
          <AdminStudentIds />
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(getAllClassesMock).toHaveBeenCalled());

    const genButtons = screen.getAllByRole("button", {
      name: /generate id cards/i,
    });
    fireEvent.click(genButtons[0]);

    expect(
      await screen.findByText(/2 Student ID Cards Generated/i)
    ).toBeInTheDocument();
    expect(screen.getByText("Nitin Bhagat")).toBeInTheDocument();
    expect(screen.getByText("Aarav Sharma")).toBeInTheDocument();

    fireEvent.change(
      screen.getByPlaceholderText(/search by student id card holder/i),
      { target: { value: "Nitin" } }
    );
    expect(screen.getByText("Nitin Bhagat")).toBeInTheDocument();
    expect(screen.queryByText("Aarav Sharma")).not.toBeInTheDocument();
  });

  it("renders upgraded AdminStudentsReport with report switcher and workbook checklist", async () => {
    render(
      <MemoryRouter initialEntries={["/school/reports/students"]}>
        <ThemeProvider>
          <AdminStudentsReport />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", { level: 1, name: /student reports/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/Included in Workbook/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /^Transport$/i })
    ).toBeInTheDocument();
  });
});
