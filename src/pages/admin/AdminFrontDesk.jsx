import React, { useEffect } from "react";
import { Outlet } from "react-router-dom";

const AdminFrontDesk = () => {
  useEffect(()=>{
    setTimeout(() => {
      console.log("Hello")
    }, 5000);
  })
  return (
    <>
      <Outlet />
    </>
  );
};

export default AdminFrontDesk;
