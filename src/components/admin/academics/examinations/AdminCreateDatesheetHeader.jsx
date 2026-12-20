import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const AdminCreateDatesheetHeader = ({ elements = [] }) => {
  const navigate = useNavigate();
  return (
    <CommonHeader
      title={"Create Datesheet"}
      description={"Add and manage examination datesheet entries"}
      elements={[
        <Button
          key="view-datesheet"
          variant="outline"
          className="max-sm:flex-1"
          onClick={() => navigate("/school/academics/examinations/view-datesheet")}
        >
          <Eye className="w-4 h-4" />
          View Datesheet
        </Button>,
        ...elements,
      ]}
    />
  );
};

export default AdminCreateDatesheetHeader;
