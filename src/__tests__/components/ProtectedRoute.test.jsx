import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

function renderProtected(roles) {
  return render(
    <MemoryRouter initialEntries={["/protected"]}>
      <Routes>
        <Route path="/" element={<div>Public Home</div>} />
        <Route
          path="/protected"
          element={
            <ProtectedRoute roles={roles}>
              <div>Secret Dashboard</div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProtectedRoute component", () => {
  it("redirects unauthenticated users to home page", () => {
    renderProtected(["SCHOOL"]);
    expect(screen.getByText("Public Home")).toBeInTheDocument();
    expect(screen.queryByText("Secret Dashboard")).not.toBeInTheDocument();
  });

  it("redirects logged-in users with an unauthorized role", () => {
    localStorage.setItem("token", "jwt-token");
    localStorage.setItem("user", JSON.stringify({ _id: "1", role: "STUDENT" }));

    renderProtected(["SCHOOL"]);
    expect(screen.getByText("Public Home")).toBeInTheDocument();
  });

  it("allows matching role and allows OPERATOR on SCHOOL routes", () => {
    localStorage.setItem("token", "jwt-token");
    localStorage.setItem("user", JSON.stringify({ _id: "2", role: "OPERATOR" }));

    renderProtected(["SCHOOL"]);
    expect(screen.getByText("Secret Dashboard")).toBeInTheDocument();
  });
});
