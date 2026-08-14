import { useMemo } from "react";

/**
 * Hook to check user permissions for specific modules.
 * @param {string} moduleKey - The key corresponding to the operator permissions schema (e.g., 'frontdesk', 'hr', 'students', 'academics')
 * @returns {{ canRead: boolean, canAdd: boolean, canEdit: boolean, canDelete: boolean }}
 */
export const usePermissions = (moduleKey) => {
  const permissions = useMemo(() => {
    const defaultPermissions = {
      canRead: false,
      canAdd: false,
      canEdit: false,
      canDelete: false,
    };

    try {
      const userString = localStorage.getItem("user");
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

      // If Operator, check specific module permissions
      if (user.role === "OPERATOR") {
        const modulePerms = user.permissions?.[moduleKey];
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
  }, [moduleKey]);

  return permissions;
};
