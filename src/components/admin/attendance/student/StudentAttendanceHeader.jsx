import CommonHeader from "@/components/common/CommonHeader";
import React from "react";

const StudentAttendanceHeader = ({ state, getClassName }) => {
  return (
    <CommonHeader
      title={" Attendance Management"}
      description={
        !state.selectedClass
          ? "Select a class to manage student attendance"
          : state.selectedClass === "all"
          ? "Monitor attendance across all classes"
          : `Track attendance for ${getClassName(state.selectedClass)}`
      }
    />
  );
};

export default StudentAttendanceHeader;
