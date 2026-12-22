import React from "react";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import { FileText, Users } from "lucide-react";

const FrontdeskRecentAdmissions = ({ dashboardData }) => {
  const navigate = useNavigate();

  const STATUS_COLORS = {
    active: "bg-emerald-100 text-emerald-800 border-emerald-200",
    inactive: "bg-red-100 text-red-800 border-red-200",
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    admitted: "bg-blue-100 text-blue-800 border-blue-200",
  };

  const recentAdmissions = dashboardData?.recentAdmissions || [];

  const columns = [
    {
      key: "name",
      label: "Student",
      render: (row) => (
        <button
          type="button"
          onClick={() =>
            row._id && navigate(`/school/user-management/students/profile/${row._id}`)
          }
          className={`flex items-center gap-2.5 font-semibold text-sm text-gray-900 text-left ${
            row._id ? "hover:text-red-700 cursor-pointer" : "cursor-default"
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center font-bold text-xs shrink-0">
            {row.name ? row.name.charAt(0).toUpperCase() : "S"}
          </div>
          <div>
            <p className="font-semibold text-sm leading-tight">{row.name}</p>
            <p className="text-[11px] text-gray-500 font-normal">{row.date || "-"}</p>
          </div>
        </button>
      ),
    },
    {
      key: "class",
      label: "Class / Section",
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1">
          <Badge variant="outline" className="bg-gray-50 font-medium text-xs">
            {row.class}
          </Badge>
          {row.section && row.section !== "N/A" && (
            <Badge variant="outline" className="bg-gray-50 font-normal text-xs">
              {row.section}
            </Badge>
          )}
        </div>
      ),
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
      headerBadge={`${recentAdmissions.length} Recent`}
      showViewMore={true}
      viewMoreLink="/school/user-management/students"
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
