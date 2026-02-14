import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { useParams } from "react-router-dom";

const AdminStudentsHeader = ({ elements }) => {
  const { status } = useParams();
  return (
    <CommonHeader
      title={`${status[0].toUpperCase() + status?.slice(1)} Students`}
      description={`Manage students with ${status} status`}
      elements={elements}
    />
  );
};

export default AdminStudentsHeader;
