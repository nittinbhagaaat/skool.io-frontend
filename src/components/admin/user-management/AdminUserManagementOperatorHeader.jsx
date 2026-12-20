import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const AdminUserManagementOperatorHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Operators Management"}
      description={"Manage system operators, roles, and permissions"}
      elements={elements}
    />
  );
};

export default AdminUserManagementOperatorHeader;
