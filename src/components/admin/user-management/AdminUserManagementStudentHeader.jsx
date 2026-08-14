import CommonHeader from "@/components/common/CommonHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

import { usePermissions } from "@/hooks/usePermissions";

const AdminUserManagementStudentHeader = ({ studentsLength }) => {
  const navigate = useNavigate();
  const { canAdd } = usePermissions("students");
  
  return (
    <CommonHeader
      title={"All Students"}
      description={"Search and view students"}
      elements={[
        <Badge variant="secondary" className={"h-9 w-9"}>
          {studentsLength}
        </Badge>,
        canAdd && (
          <Button
            key="add-student-btn"
            className="bg-red-700 flex-1 hover:bg-red-800 text-white"
            onClick={() => navigate("/school/frontdesk/admission")}
          >
            <UserPlus className="h-4 w-4" />
            Add Student
          </Button>
        ),
      ].filter(Boolean)}
    />
  );
};

export default AdminUserManagementStudentHeader;
