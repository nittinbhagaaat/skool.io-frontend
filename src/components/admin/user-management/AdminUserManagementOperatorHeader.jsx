import CommonHeader from "@/components/common/CommonHeader";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import React from "react";

const AdminUserManagementOperatorHeader = () => {
  return (
    <CommonHeader
      title={"Operators Management"}
      description={"Manage system operators, roles, and permissions"}
      elements={[
        <Badge
          className={
            "bg-linear-to-r from-purple-500 to-pink-500 text-white border-0 animate-pulse"
          }
        >
          <Sparkles className="w-4 h-4" />
          Coming Soon
        </Badge>,
      ]}
    />
  );
};

export default AdminUserManagementOperatorHeader;
