import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route, useLocation } from "react-router-dom";
import PortalSearchBar from "@/components/common/PortalSearchBar";
import {
  filterPortalFeatures,
  getSearchableFeaturesForUser,
} from "@/utils/portalSearchIndex";

function CurrentPathViewer() {
  const { pathname } = useLocation();
  return <div data-testid="current-path">{pathname}</div>;
}

describe("PortalSearchBar & role-scoped feature index", () => {
  beforeEach(() => {
    localStorage.setItem("user", JSON.stringify({ _id: "1", role: "SCHOOL" }));
  });

  it("returns add student, add teacher, add staff, and add income when admin searches 'add'", () => {
    const features = getSearchableFeaturesForUser({ role: "SCHOOL" });
    const matches = filterPortalFeatures(features, "add");
    const titles = matches.map((m) => m.title);

    expect(titles).toContain("Add Student (Admission)");
    expect(titles).toContain("Add Teacher (Recruitment)");
    expect(titles).toContain("Add Staff / Operator");
    expect(titles).toContain("Add / Manage Income");
  });

  it("filters operator features strictly by granted module permissions and hides Settings", () => {
    const features = getSearchableFeaturesForUser({
      role: "OPERATOR",
      permissions: {
        frontdesk: { read: true, add: true, edit: false, delete: false },
        accounts: { read: false, add: false, edit: false, delete: false },
      },
    });

    const urls = features.map((f) => f.url);
    expect(urls).toContain("/school/frontdesk/admission");
    expect(urls).not.toContain("/school/accounts/income");
    expect(urls).not.toContain("/school/user-management/operators");
    expect(urls).not.toContain("/school/settings/theme");
  });

  it("opens via Cmd+K shortcut, filters results, and navigates on click or Enter", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={["/school"]}>
        <PortalSearchBar />
        <Routes>
          <Route path="*" element={<CurrentPathViewer />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByTestId("current-path")).toHaveTextContent("/school");

    // Press Cmd+K
    fireEvent.keyDown(window, { key: "k", metaKey: true });

    const input = await screen.findByPlaceholderText(/Search features/i);
    await user.type(input, "add student");

    await waitFor(() => {
      expect(screen.getByText("Add Student (Admission)")).toBeInTheDocument();
    });

    // Press Enter to navigate to the first matched item
    await user.keyboard("{Enter}");

    await waitFor(() => {
      expect(screen.getByTestId("current-path")).toHaveTextContent(
        "/school/frontdesk/admission"
      );
    });
  });

  it("scopes results to Teacher, Student, and SuperAdmin roles respectively", () => {
    const teacherMatches = filterPortalFeatures(
      getSearchableFeaturesForUser({ role: "TEACHER" }),
      "homework"
    );
    expect(teacherMatches.some((m) => m.url === "/teacher/academics/tasks/homework")).toBe(true);

    const studentMatches = filterPortalFeatures(
      getSearchableFeaturesForUser({ role: "STUDENT" }),
      "fees"
    );
    expect(studentMatches.some((m) => m.url === "/student/fees")).toBe(true);

    const superAdminMatches = filterPortalFeatures(
      getSearchableFeaturesForUser({ role: "SUPER_ADMIN" }),
      "add"
    );
    expect(superAdminMatches.some((m) => m.url === "/admin/schools/add")).toBe(true);
  });
});
