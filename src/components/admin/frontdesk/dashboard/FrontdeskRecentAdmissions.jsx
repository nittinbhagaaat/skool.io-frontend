import React from "react";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import { FileText, Users } from "lucide-react";

const FrontdeskRecentAdmissions = ({ dashboardData }) => {
  const STATUS_COLORS = {
    active: "bg-emerald-100 text-emerald-800 border-emerald-200",
    inactive: "bg-red-100 text-red-800 border-red-200",
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    admitted: "bg-blue-100 text-blue-800 border-blue-200",
  };

  const recentAdmissions = dashboardData?.recentAdmissions || [];

  const columns = [
    {
      key: "index",
      label: "#",
      headerClassName: "w-12 text-center",
      render: (_, index) => (
        <span className="font-semibold text-xs text-gray-400 text-center block">
          {index + 1}
        </span>
      ),
    },
    {
      key: "name",
      label: "Student Name",
      render: (row) => (
        <div className="flex items-center gap-2.5 font-semibold text-sm text-gray-900">
          <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs">
            {row.name ? row.name.charAt(0).toUpperCase() : "S"}
          </div>
          <span>{row.name}</span>
        </div>
      ),
    },
    {
      key: "class",
      label: "Class",
      render: (row) => (
        <Badge variant="outline" className="bg-gray-50 font-medium text-xs">
          {row.class}
        </Badge>
      ),
    },
    {
      key: "section",
      label: "Section",
      render: (row) => (
        <Badge variant="outline" className="bg-gray-50 font-medium text-xs">
          {row.section}
        </Badge>
      ),
    },
    {
      key: "date",
      label: "Admission Date",
      className: "text-xs text-gray-600 font-medium",
    },
    {
      key: "status",
      label: "Status",
      headerClassName: "text-center",
      className: "text-center",
      render: (row) => (
        <Badge
          variant="outline"
          className={`text-xs font-semibold capitalize px-2.5 py-0.5 ${
            STATUS_COLORS[String(row.status).toLowerCase()] ||
            "bg-gray-100 text-gray-700 border-gray-200"
          }`}
        >
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <DataTable
      title="Recent Admissions"
      titleIcon={<FileText className="h-4 w-4" />}
      headerBadge={`${recentAdmissions.length} Total`}
      showViewMore={true}
      viewMoreLink="/school/frontdesk/admission"
      viewMoreLabel="View All"
      columns={columns}
      data={recentAdmissions}
      itemsPerPage={5}
      emptyMessage="No recent admissions recorded"
      emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
      cardWrapper={true}
    />
  );
};

export default FrontdeskRecentAdmissions;
