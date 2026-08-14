import CommonHeader from "@/components/common/CommonHeader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

import { usePermissions } from "@/hooks/usePermissions";

const AdminUserManagementTeacherHeader = ({ teachersLength }) => {
  const navigate = useNavigate();
  const { canAdd } = usePermissions("teachers");
  
  return (
    <CommonHeader
      title={"All Teachers"}
      description={"Search and view teachers"}
      elements={[
        <Badge variant="secondary" className={"h-9 w-9"}>
          {teachersLength}
        </Badge>,
        canAdd && (
          <Button
            key="add-teacher-btn"
            className="bg-red-700 flex-1 hover:bg-red-800 text-white"
            onClick={() => navigate("/school/hr/recruit")}
          >
            <UserPlus className="h-4 w-4" />
            Add Teacher
          </Button>
        ),
      ].filter(Boolean)}
    />
  );
};

export default AdminUserManagementTeacherHeader;
