import React from "react";
import CommonHeader from "@/components/common/CommonHeader";

const AdminNoticesHeader = ({ elements = [] }) => {
  const flatElements = Array.isArray(elements) ? elements : [elements];
  return (
    <CommonHeader
      title="Notice Board"
      description="Create, pin, categorize, and broadcast announcements to teachers and students."
      elements={flatElements}
    />
  );
};

export default AdminNoticesHeader;
