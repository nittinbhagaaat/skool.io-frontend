import React from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, UserPlus } from "lucide-react";
import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";

const BulkTeachersHeader = () => {
  const navigate = useNavigate();

  return (
    <CommonHeader
      title="Bulk Teacher Upload"
      description="Onboard multiple faculty profiles and salary details in one Excel import"
      elements={[
        <Button
          key="view-teachers"
          variant="outline"
          onClick={() => navigate("/school/user-management/teachers")}
          className="gap-2"
        >
          <GraduationCap className="h-4 w-4" />
          Faculty Directory
        </Button>,
        <Button
          key="recruit-teacher"
          variant="primary"
          onClick={() => navigate("/school/hr/recruit")}
          className="gap-2"
        >
          <UserPlus className="h-4 w-4" />
          Recruit Teacher
        </Button>,
      ]}
    />
  );
};

export default BulkTeachersHeader;
