import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const FeesStructureHeader = ({ totalItems }) => {
  return (
    <CommonHeader
      title={"Fee Structure"}
      description={`Manage school fee structures • Total:
                  ${totalItems.toLocaleString()}`}
    />
  );
};

export default FeesStructureHeader;
