import { useEffect, useMemo, useState } from "react";
import {
  getEffectiveOperatorPermissions,
  isEffectiveOperator,
} from "@/utils/operatorPermissions";

/**
 * Hook to check user permissions for specific modules.
 * @param {string} moduleKey - The key corresponding to the operator permissions schema (e.g., 'frontdesk', 'hr', 'students', 'academics')
 * @returns {{ canRead: boolean, canAdd: boolean, canEdit: boolean, canDelete: boolean }}
 */
export const usePermissions = (moduleKey) => {
  const [syncVersion, setSyncVersion] = useState(0);

  useEffect(() => {
    const handleSync = () => setSyncVersion((v) => v + 1);
    window.addEventListener("user-permissions-updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("user-permissions-updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const userString =
    typeof window !== "undefined" ? localStorage.getItem("user") : null;

  const permissions = useMemo(() => {
    const defaultPermissions = {
      canRead: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    };

    try {
      if (!userString) return defaultPermissions;

      const user = JSON.parse(userString);

      // School Admin has full access to everything
      if (user.role === "SCHOOL" || user.role === "SUPER_ADMIN") {
        return {
          canRead: true,
          canAdd: true,
          canEdit: true,
          canDelete: true,
        };
      }

      // If Operator or Teacher with Operator access, check specific module permissions
      if (isEffectiveOperator(user)) {
        const effectivePerms = getEffectiveOperatorPermissions(user);
        const modulePerms = effectivePerms?.[moduleKey];
        if (!modulePerms) return defaultPermissions;

        return {
          canRead: !!modulePerms.read,
          canAdd: !!modulePerms.add,
          canEdit: !!modulePerms.edit,
          canDelete: !!modulePerms.delete,
        };
      }

      return defaultPermissions;
    } catch (error) {
      console.error("Error parsing user permissions", error);
      return defaultPermissions;
    }
  }, [moduleKey, userString, syncVersion]);

  return permissions;
};
