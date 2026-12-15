import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { usePermissions } from "@/hooks/usePermissions";

describe("usePermissions hook", () => {
  it("grants full permissions to SCHOOL and SUPER_ADMIN roles", () => {
    localStorage.setItem("user", JSON.stringify({ role: "SCHOOL" }));
    const { result } = renderHook(() => usePermissions("accounts"));
    expect(result.current).toEqual({
      canRead: true,
      canAdd: true,
      canEdit: true,
      canDelete: true,
    });
  });

  it("returns module-scoped permissions for OPERATOR role", () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        role: "OPERATOR",
        permissions: {
          accounts: { read: true, add: true, edit: false, delete: false },
        },
      })
    );
    const { result } = renderHook(() => usePermissions("accounts"));
    expect(result.current).toEqual({
      canRead: true,
      canAdd: true,
      canEdit: false,
      canDelete: false,
    });

    const { result: hrResult } = renderHook(() => usePermissions("hr"));
    expect(hrResult.current).toEqual({
      canRead: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    });
  });

  it("handles missing or malformed user storage gracefully", () => {
    const { result: emptyRes } = renderHook(() => usePermissions("students"));
    expect(emptyRes.current).toEqual({
      canRead: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    });

    localStorage.setItem("user", "{broken-json");
    const { result: corruptRes } = renderHook(() => usePermissions("students"));
    expect(corruptRes.current).toEqual({
      canRead: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    });
  });
});
