import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const VisitorHeader = ({ totalItems }) => {
  return (
    <CommonHeader
      title={"Visitor Management"}
      description={`Add and track visitors • Total: ${totalItems.toLocaleString()}`}
    />
  );
};

export default VisitorHeader;
