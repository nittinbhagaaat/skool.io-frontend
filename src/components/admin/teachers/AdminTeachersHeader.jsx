import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { useParams } from "react-router-dom";

const AdminTeachersHeader = ({ elements }) => {
  const { status } = useParams();
  return (
    <CommonHeader
      title={`${status[0].toUpperCase() + status?.slice(1)} Teachers`}
      description={`Manage teachers with ${status} status`}
      elements={elements}
    />
  );
};

export default AdminTeachersHeader;
