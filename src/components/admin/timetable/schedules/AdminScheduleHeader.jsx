import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const AdminScheduleHeader = ({ elements }) => {
  return (
    <CommonHeader
      title={"Manage Schedules"}
      description={"Add schedules"}
      elements={elements}
    />
  );
};

export default AdminScheduleHeader;
