import React from "react";
import CommonHeader from "@/components/common/CommonHeader";

const StudentAttendanceHeader = ({
  state,
  getClassName,
  elements = [],
}) => {
  return (
    <CommonHeader
      title="Student Attendance"
      description={
        !state.selectedClass
          ? "Select a class to inspect and manage student attendance records"
          : state.selectedClass === "all"
          ? "Monitor attendance metrics across all classes"
          : `Track attendance overview for ${getClassName(state.selectedClass)}`
      }
      elements={elements}
    />
  );
};

export default StudentAttendanceHeader;
