import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";
import { CalendarDaysIcon, Eye } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const AdminExaminationsHeader = ({ elements = [] }) => {
  const navigate = useNavigate();
  return (
    <CommonHeader
      title={"Examinations"}
      description={"Manage school examinations"}
      elements={[
        <Button
          key="create-datesheet"
          variant="outline"
          className="flex-1"
          onClick={() =>
            navigate("/school/academics/examinations/create-datesheet")
          }
        >
          <CalendarDaysIcon className="w-4 h-4" />
          Create Datesheet
        </Button>,
        <Button
          key="view-datesheet"
          variant="outline"
          className="flex-1"
          onClick={() =>
            navigate("/school/academics/examinations/view-datesheet")
          }
        >
          <Eye className="w-4 h-4" />
          View Datesheet
        </Button>,
        ...elements,
      ]}
    />
  );
};

export default AdminExaminationsHeader;
