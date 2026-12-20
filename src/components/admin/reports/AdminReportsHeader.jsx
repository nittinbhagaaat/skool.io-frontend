import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { useLocation } from "react-router-dom";

const TITLE_MAP = {
  students: "Student Reports",
  teachers: "Teacher Reports",
  accounts: "Accounts Reports",
  fees: "Fees Reports",
  payroll: "Payroll Reports",
  attendance: "Attendance Reports",
  transport: "Transport Reports",
};

const AdminReportsHeader = ({ title: customTitle, description: customDesc, elements = [] }) => {
  const location = useLocation();
  const slug = location.pathname.split("/").pop() || "";
  const title = customTitle || TITLE_MAP[slug] || "Reports";
  const description = customDesc || `Download ${slug || "school"} Excel report`;

  return <CommonHeader title={title} description={description} elements={elements} />;
};

export default AdminReportsHeader;
