import { schoolMenuItems } from "@/utils/schoolNavigation";

export const OPERATOR_MODULES = [
  { key: "frontdesk", label: "Front Desk" },
  { key: "hr", label: "Human Resource" },
  { key: "academics", label: "Academics" },
  { key: "students", label: "Students" },
  { key: "teachers", label: "Teachers" },
  { key: "attendance", label: "Attendance" },
  { key: "timetable", label: "Timetable" },
  { key: "results", label: "Results" },
  { key: "transport", label: "Transport" },
  { key: "certificates", label: "Certificates" },
  { key: "idCards", label: "ID Cards" },
  { key: "accounts", label: "Accounts" },
  { key: "reports", label: "Reports" },
];

export function createEmptyOperatorPermissions() {
  const perm = {};
  OPERATOR_MODULES.forEach((m) => {
    perm[m.key] = { read: false, add: false, edit: false, delete: false };
  });
  return perm;
}

export function normalizeOperatorPermissions(raw = {}) {
  const normalized = createEmptyOperatorPermissions();
  OPERATOR_MODULES.forEach((m) => {
    const mod = raw?.[m.key];
    if (mod) {
      normalized[m.key] = {
        read: Boolean(mod.read),
        add: Boolean(mod.add),
        edit: Boolean(mod.edit),
        delete: Boolean(mod.delete),
      };
    }
  });
  return normalized;
}

export function isDualTeacherOperator(user) {
  return Boolean(user && user.role === "TEACHER" && user.isOperator);
}

export function isEffectiveOperator(user) {
  return Boolean(user && (user.role === "OPERATOR" || isDualTeacherOperator(user)));
}

export function getEffectiveOperatorPermissions(user) {
  if (!user) return {};
  if (user.role === "TEACHER") {
    return user.isOperator
      ? user.operatorPermissions || user.permissions || {}
      : {};
  }
  if (user.role === "OPERATOR") {
    return user.permissions || {};
  }
  return {};
}

export function countActiveOperatorModules(permissions = {}) {
  return OPERATOR_MODULES.filter((m) => {
    const p = permissions?.[m.key];
    return p && (p.read || p.add || p.edit || p.delete);
  }).length;
}

/**
 * Filter schoolMenuItems based on operator module permissions and optionally
 * rewrite `/school/...` URLs to `/teacher/operator/...` for teacher-operators.
 */
export function filterOperatorMenuItems(
  permissions = {},
  { basePath = "/school", includeDashboard = true } = {}
) {
  const rewriteUrl = (url) => {
    if (!url || basePath === "/school") return url;
    if (url === "/school") return basePath;
    if (url.startsWith("/school/")) {
      return `${basePath}${url.slice("/school".length)}`;
    }
    return url;
  };

  return schoolMenuItems
    .map((item) => {
      if (item.title === "Settings") {
        return null;
      }

      if (item.title === "Dashboard" && (!includeDashboard || (!item.subItems || item.subItems.length === 0))) {
        if (!includeDashboard) return null;
      }

      const newItem = { ...item };
      if (newItem.url) {
        newItem.schoolUrl = item.url;
        newItem.url = rewriteUrl(item.url);
      }

      if (newItem.subItems && newItem.subItems.length > 0) {
        newItem.subItems = newItem.subItems
          .filter((subItem) => {
            const path = subItem.url.toLowerCase();

            if (path.includes("/user-management/operators")) return false;
            if (path.includes("/settings")) return false;

            if (path.includes("/user-management/students")) return Boolean(permissions.students?.read);
            if (path.includes("/user-management/teachers")) return Boolean(permissions.teachers?.read);

            if (path.includes("/frontdesk")) return Boolean(permissions.frontdesk?.read);
            if (path.includes("/hr")) return Boolean(permissions.hr?.read);
            if (path.includes("/accounts")) return Boolean(permissions.accounts?.read);
            if (path.includes("/academics")) return Boolean(permissions.academics?.read);

            if (path.includes("/students/")) return Boolean(permissions.students?.read);
            if (path.includes("/teachers/")) return Boolean(permissions.teachers?.read);

            if (path.includes("/attendance")) return Boolean(permissions.attendance?.read);
            if (path.includes("/timetable")) return Boolean(permissions.timetable?.read);
            if (path.includes("/results")) return Boolean(permissions.results?.read);
            if (path.includes("/transport")) return Boolean(permissions.transport?.read);
            if (path.includes("/certificates")) return Boolean(permissions.certificates?.read);
            if (path.includes("/id-cards")) return Boolean(permissions.idCards?.read);
            if (path.includes("/reports")) return Boolean(permissions.reports?.read);

            return true;
          })
          .map((subItem) => ({
            ...subItem,
            schoolUrl: subItem.url,
            url: rewriteUrl(subItem.url),
          }));

        if (newItem.subItems.length === 0) {
          return null;
        }
      }

      return newItem;
    })
    .filter(Boolean);
}

/**
 * Sync teacher's latest operator status/permissions into localStorage if signed in.
 */
export function syncTeacherOperatorSession(profile) {
  if (!profile) return;
  try {
    const rawUser = localStorage.getItem("user");
    if (!rawUser) return;
    const stored = JSON.parse(rawUser);
    if (stored?.role !== "TEACHER") return;

    const nextIsOperator = Boolean(profile.isOperator);
    const nextPerms = nextIsOperator ? profile.operatorPermissions || {} : {};
    const changed =
      Boolean(stored.isOperator) !== nextIsOperator ||
      JSON.stringify(stored.operatorPermissions || {}) !== JSON.stringify(nextPerms);

    if (changed) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          ...stored,
          isOperator: nextIsOperator,
          operatorPermissions: nextPerms,
          permissions: nextPerms,
        })
      );
      window.dispatchEvent(new Event("user-permissions-updated"));
    }
  } catch {
    // Ignore storage sync errors safely
  }
}
