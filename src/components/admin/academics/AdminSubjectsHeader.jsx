import CommonHeader from "@/components/common/CommonHeader";
import { Badge } from "@/components/ui/badge";
import React from "react";
import { SubjectForm } from "../subjects/SubjectForm";
import { usePermissions } from "@/hooks/usePermissions";

const AdminSubjectsHeader = ({ fetchSubjects, subjectsLength }) => {
  const { canAdd } = usePermissions("academics");

  return (
    <CommonHeader
      title={"All Subjects"}
      description={"Manage and view all subjects"}
      elements={[
        <Badge variant="secondary" className="px-3 py-1" key="badge-count">
          {subjectsLength} subject(s)
        </Badge>,
        canAdd && <SubjectForm key="add-subject" edit={false} fetchSubjects={fetchSubjects} />,
      ].filter(Boolean)}
    />
  );
};

export default AdminSubjectsHeader;
