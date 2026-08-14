import CommonHeader from "@/components/common/CommonHeader";
import React from "react";
import { ClassForm } from "../class/ClassForm";
import { usePermissions } from "@/hooks/usePermissions";

const AdminClassesHeader = ({fetchClasses}) => {
  const { canAdd } = usePermissions("academics");
  
  return (
    <CommonHeader
      title={"All Classes"}
      description={"Manage and view all classes"}
      elements={canAdd ? [
        <ClassForm edit={false} id={null} fetchClasses={fetchClasses} />,
      ] : []}
    />
  );
};

export default AdminClassesHeader;
