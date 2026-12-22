import React from "react";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import { HelpCircle, Phone } from "lucide-react";

const FrontdeskRecentEnquiries = ({ dashboardData }) => {
  const STATUS_COLORS = {
    live: "bg-emerald-100 text-emerald-800 border-emerald-200",
    enrolled: "bg-blue-100 text-blue-800 border-blue-200",
    closed: "bg-gray-100 text-gray-700 border-gray-200",
  };

  const recentEnquiries = dashboardData?.recentEnquiries || [];

  const columns = [
    {
      key: "studentName",
      label: "Student & Guardian",
      render: (row) => (
        <div>
          <p className="font-semibold text-sm text-gray-900 leading-tight">
            {row.studentName}
          </p>
          <p className="text-[11px] text-gray-500">
            Guardian: {row.guardianName || "N/A"} • {row.date || "-"}
          </p>
        </div>
      ),
    },
    {
      key: "forClass",
      label: "Class & Contact",
      render: (row) => (
        <div className="space-y-1">
          <Badge variant="outline" className="bg-gray-50 font-medium text-xs">
            {row.forClass || "N/A"}
          </Badge>
          <div className="flex items-center gap-1 text-[11px] text-gray-600 font-medium">
            <Phone className="h-3 w-3 text-gray-400" />
            <span>{row.phone || "N/A"}</span>
          </div>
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
          {row.status || "live"}
        </Badge>
      ),
    },
  ];

  return (
    <DataTable
      title="Recent Admission Enquiries"
      titleIcon={<HelpCircle className="h-4 w-4" />}
      headerBadge={`${recentEnquiries.length} Leads`}
      showViewMore={true}
      viewMoreLink="/school/frontdesk/enquiry"
      viewMoreLabel="Manage Enquiries"
      columns={columns}
      data={recentEnquiries}
      itemsPerPage={5}
      emptyMessage="No recent admission enquiries recorded"
      emptyIcon={<HelpCircle className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
      cardWrapper={true}
    />
  );
};

export default FrontdeskRecentEnquiries;
