import CommonHeader from "@/components/common/CommonHeader";
import { Badge } from "@/components/ui/badge";
import React from "react";
import { SubjectForm } from "../subjects/SubjectForm";

const AdminSubjectsHeader = ({ fetchSubjects, subjectsLength }) => {
  return (
    <CommonHeader
      title={"All Subjects"}
      description={"Manage and view all subjects"}
      elements={[
        <Badge variant="secondary" className="px-3 py-1">
          {subjectsLength} subject(s)
        </Badge>,
        <SubjectForm edit={false} fetchSubjects={fetchSubjects} />,
      ]}
    />
  );
};

export default AdminSubjectsHeader;
