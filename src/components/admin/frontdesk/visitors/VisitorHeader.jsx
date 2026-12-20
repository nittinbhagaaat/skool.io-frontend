import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const VisitorHeader = ({ totalItems, elements = [] }) => {
  return (
    <CommonHeader
      title={"Visitor Management"}
      description={`Add and track visitors • Total: ${totalItems.toLocaleString()}`}
      elements={elements}
    />
  );
};

export default VisitorHeader;
