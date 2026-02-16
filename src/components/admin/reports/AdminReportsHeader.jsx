import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { useLocation } from "react-router-dom";

const AdminReportsHeader = () => {
  const location = useLocation();
  const title =
    location.pathname.split("/").pop()[0]?.toUpperCase() +
    location.pathname.split("/").pop().slice(1) +
    " Reports";
  const description =
    "Download " + location.pathname.split("/").pop() + " reports";
  return <CommonHeader title={title} description={description} />;
};

export default AdminReportsHeader;
