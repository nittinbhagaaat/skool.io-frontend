import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { ClassForm } from "../class/ClassForm";

const AdminClassesHeader = ({fetchClasses}) => {
  return (
    <CommonHeader
      title={"All Classes"}
      description={"Manage and view all classes"}
      elements={[
        <ClassForm edit={false} id={null} fetchClasses={fetchClasses} />,
      ]}
    />
  );
};

export default AdminClassesHeader;
