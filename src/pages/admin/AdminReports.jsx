import AdminReportsHeader from "@/components/admin/reports/AdminReportsHeader";
import React from "react";
import { Outlet } from "react-router-dom";

const AdminReports = () => {
  return (
    <>
      <Outlet />
    </>
  );
};

export default AdminReports;
