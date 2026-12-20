import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const AdminSessionsHeader = ({ elements = [] }) => {
  return (
    <CommonHeader
      title={"Manage Sessions"}
      description={"Create and manage academic sessions"}
      elements={elements}
    />
  );
};

export default AdminSessionsHeader;
