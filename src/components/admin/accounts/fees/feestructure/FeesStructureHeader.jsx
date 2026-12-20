import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const FeesStructureHeader = ({ totalItems, elements = [] }) => {
  return (
    <CommonHeader
      title={"Fee Structure"}
      description={`Manage school fee structures • Total:
                  ${totalItems.toLocaleString()}`}
      elements={elements}
    />
  );
};

export default FeesStructureHeader;
