import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeProvider";
import AdminStudents from "@/pages/admin/user-management/AdminStudents";
import AdminTeachers from "@/pages/admin/user-management/AdminTeachers";
import AdminStudentAttendance from "@/pages/admin/attendance/AdminStudentAttendance";
import AdminFeesList from "@/pages/admin/accounts/fees/AdminFeesList";
import AdminPayrollList from "@/pages/admin/accounts/payroll/AdminPayrollList";

const getStudentsWithQueryMock = vi.fn();
const getTeachersWithQueryMock = vi.fn();
const getAllClassesMock = vi.fn();
const getAllSectionsMock = vi.fn();
const getStudentsByClassMock = vi.fn();
const axiosGetMock = vi.fn();

vi.mock("@/services/student.service", () => ({
  getStudentsWithQuery: (...args) => getStudentsWithQueryMock(...args),
  getStudentsByClass: (...args) => getStudentsByClassMock(...args),
}));

vi.mock("@/services/teacher.service", () => ({
  getTeachersWithQuery: (...args) => getTeachersWithQueryMock(...args),
}));

vi.mock("@/services/class.service", () => ({
  getAllClasses: (...args) => getAllClassesMock(...args),
}));

vi.mock("@/services/section.service", () => ({
  getAllSections: (...args) => getAllSectionsMock(...args),
}));

vi.mock("@/services/fees.service", () => ({
  generateFees: vi.fn(),
  updateFees: vi.fn(),
}));

vi.mock("@/services/payroll.service", () => ({
  generatePayrolls: vi.fn(),
}));

vi.mock("axios", () => ({
  default: {
    get: (...args) => axiosGetMock(...args),
  },
}));

vi.mock("@/components/admin/students/StudentCard", () => ({
  default: ({ student }) => <div>StudentCard:{student.name}</div>,
}));

vi.mock("@/components/admin/teachers/TeacherCard", () => ({
  default: ({ teacher }) => <div>TeacherCard:{teacher.name}</div>,
}));

vi.mock("@/components/admin/attendance/AttendanceStudentsCard", () => ({
  default: ({ filteredStudents }) => (
    <div>
      {filteredStudents.map((s) => (
        <span key={s._id}>AttendanceList:{s.name}</span>
      ))}
    </div>
  ),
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

function LocationObserver({ onLocation }) {
  const location = useLocation();
  onLocation(location);
  return null;
}

describe("URL Search Query Persistence across Admin Lists", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAllClassesMock.mockResolvedValue([
      { _id: "cls-1", className: "Class 10" },
    ]);
    getAllSectionsMock.mockResolvedValue([{ _id: "sec-1", name: "A" }]);
    getStudentsWithQueryMock.mockResolvedValue([
      {
        _id: "stu-1",
        name: "Nitin Bhagat",
        username: "STU1",
        studentClass: { _id: "cls-1", className: "Class 10" },
      },
    ]);
    getStudentsByClassMock.mockResolvedValue([
      {
        _id: "stu-1",
        name: "Nitin Bhagat",
        username: "STU1",
        feeStatus: "pending",
        fees: [{ type: "Tuition", amount: 2000 }],
      },
    ]);
    getTeachersWithQueryMock.mockResolvedValue([
      { _id: "tch-1", name: "Prof. Verma", username: "TCH1", salary: "35000" },
    ]);
    axiosGetMock.mockResolvedValue({ data: { success: true, data: [] } });
  });

  it("writes search params on AdminStudents Search and restores results when returning to the URL", async () => {
    let latestLocation = null;

    const { unmount } = render(
      <MemoryRouter initialEntries={["/school/user-management/students"]}>
        <ThemeProvider>
          <LocationObserver onLocation={(loc) => (latestLocation = loc)} />
          <AdminStudents />
        </ThemeProvider>
      </MemoryRouter>
    );

    const searchInput = await screen.findByPlaceholderText(/search students/i);
    fireEvent.change(searchInput, { target: { value: "Nitin" } });
    fireEvent.click(screen.getByRole("button", { name: /^search$/i }));

    expect(await screen.findByText("StudentCard:Nitin Bhagat")).toBeInTheDocument();
    expect(latestLocation.search).toContain("search=Nitin");
    expect(latestLocation.search).toContain("searched=1");

    unmount();
    vi.clearAllMocks();

    getAllClassesMock.mockResolvedValue([
      { _id: "cls-1", className: "Class 10" },
    ]);
    getAllSectionsMock.mockResolvedValue([{ _id: "sec-1", name: "A" }]);
    getStudentsWithQueryMock.mockResolvedValue([
      { _id: "stu-1", name: "Nitin Bhagat", username: "STU1" },
    ]);

    render(
      <MemoryRouter
        initialEntries={[`/school/user-management/students${latestLocation.search}`]}
      >
        <ThemeProvider>
          <AdminStudents />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText("StudentCard:Nitin Bhagat")).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/search students/i).value).toBe("Nitin");
    expect(getStudentsWithQueryMock).toHaveBeenCalledWith(
      expect.objectContaining({ search: "Nitin" })
    );
  });

  it("restores searched teacher results when returning to AdminTeachers with URL params", async () => {
    let latestLocation = null;

    const { unmount } = render(
      <MemoryRouter initialEntries={["/school/user-management/teachers"]}>
        <ThemeProvider>
          <LocationObserver onLocation={(loc) => (latestLocation = loc)} />
          <AdminTeachers />
        </ThemeProvider>
      </MemoryRouter>
    );

    fireEvent.change(
      screen.getByPlaceholderText(/search by name, username, email or phone/i),
      { target: { value: "Verma" } }
    );
    fireEvent.click(screen.getByRole("button", { name: /^search$/i }));

    expect(await screen.findByText("TeacherCard:Prof. Verma")).toBeInTheDocument();
    expect(latestLocation.search).toContain("search=Verma");
    expect(latestLocation.search).toContain("searched=1");

    unmount();
    vi.clearAllMocks();

    getTeachersWithQueryMock.mockResolvedValue([
      { _id: "tch-1", name: "Prof. Verma", username: "TCH1" },
    ]);

    render(
      <MemoryRouter
        initialEntries={[`/school/user-management/teachers${latestLocation.search}`]}
      >
        <ThemeProvider>
          <AdminTeachers />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(await screen.findByText("TeacherCard:Prof. Verma")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/search by name, username, email or phone/i).value
    ).toBe("Verma");
  });

  it("restores selected class and searched students in AdminStudentAttendance on back navigation", async () => {
    render(
      <MemoryRouter
        initialEntries={[
          "/school/attendance/student?class=cls-1&search=Nitin&searched=1",
        ]}
      >
        <ThemeProvider>
          <AdminStudentAttendance />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(
      await screen.findByText(/AttendanceList:Nitin Bhagat/i)
    ).toBeInTheDocument();
    expect(getStudentsWithQueryMock).toHaveBeenCalledWith({ classId: "cls-1" });
  });

  it("restores selected class & search in AdminFeesList and search in AdminPayrollList", async () => {
    const { unmount } = render(
      <MemoryRouter
        initialEntries={["/school/accounts/fees?class=cls-1&search=Nitin"]}
      >
        <ThemeProvider>
          <AdminFeesList />
        </ThemeProvider>
      </MemoryRouter>
    );

    await waitFor(() =>
      expect(getStudentsByClassMock).toHaveBeenCalledWith("cls-1")
    );
    expect(
      screen.getByPlaceholderText(/search by name, admission no, phone/i).value
    ).toBe("Nitin");

    unmount();

    render(
      <MemoryRouter initialEntries={["/school/accounts/payroll?search=Verma"]}>
        <ThemeProvider>
          <AdminPayrollList />
        </ThemeProvider>
      </MemoryRouter>
    );

    expect(
      await screen.findByPlaceholderText(
        /search by name, username, email, or phone/i
      )
    ).toHaveProperty("value", "Verma");
  });
});
