import React from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Users } from "lucide-react";
import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";

const BulkStudentsHeader = () => {
  const navigate = useNavigate();

  return (
    <CommonHeader
      title="Bulk Student Upload"
      description="Import multiple student admissions with automatic class fee attachment via Excel"
      elements={[
        <Button
          key="view-students"
          variant="outline"
          onClick={() => navigate("/school/user-management/students")}
          className="gap-2"
        >
          <Users className="h-4 w-4" />
          Student Directory
        </Button>,
        <Button
          key="single-admission"
          variant="primary"
          onClick={() => navigate("/school/frontdesk/admission")}
          className="gap-2"
        >
          <UserPlus className="h-4 w-4" />
          Single Admission
        </Button>,
      ]}
    />
  );
};

export default BulkStudentsHeader;
