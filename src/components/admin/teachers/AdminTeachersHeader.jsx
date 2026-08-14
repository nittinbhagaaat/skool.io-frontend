import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { useParams } from "react-router-dom";

const AdminTeachersHeader = ({ elements, currentStatus }) => {
  const { status: paramStatus } = useParams();
  const status = currentStatus || paramStatus || "active";
  const displayStatus = status ? status.charAt(0).toUpperCase() + status.slice(1) : "Active";

  return (
    <CommonHeader
      title={`${displayStatus} Teachers`}
      description={`Manage teachers with ${status} status`}
      elements={elements}
    />
  );
};

export default AdminTeachersHeader;
