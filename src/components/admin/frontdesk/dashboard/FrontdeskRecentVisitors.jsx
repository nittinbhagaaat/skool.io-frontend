import React from "react";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import { Clock, DoorOpen } from "lucide-react";

const FrontdeskRecentVisitors = ({ dashboardData }) => {
  const recentVisitors = dashboardData?.recentVisitors || [];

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
      label: "Visitor Name",
      className: "font-semibold text-sm text-gray-900",
    },
    {
      key: "date",
      label: "Date",
      className: "text-xs text-gray-600 font-medium",
    },
    {
      key: "purpose",
      label: "Purpose",
      render: (row) => (
        <Badge variant="outline" className="bg-gray-50 font-normal text-xs max-w-[140px] truncate block">
          {row.purpose}
        </Badge>
      ),
    },
    {
      key: "checkin",
      label: "Check-In",
      render: (row) => (
        <span className="text-xs text-emerald-700 font-semibold inline-flex items-center gap-1">
          <Clock className="h-3 w-3 text-emerald-500" />
          {row.checkin || "-"}
        </span>
      ),
    },
    {
      key: "checkout",
      label: "Status / Out",
      headerClassName: "text-center",
      className: "text-center",
      render: (row) => (
        !row.checkout || row.checkout === "Active" ? (
          <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 text-xs font-semibold px-2 py-0.5">
            Checked In
          </Badge>
        ) : (
          <Badge variant="outline" className="bg-gray-100 text-gray-700 text-xs font-medium px-2 py-0.5">
            Out: {row.checkout}
          </Badge>
        )
      ),
    },
  ];

  return (
    <DataTable
      title="Recent Visitors"
      titleIcon={<DoorOpen className="h-4 w-4" />}
      headerBadge={`${recentVisitors.length} Today`}
      showViewMore={true}
      viewMoreLink="/school/frontdesk/visitors"
      viewMoreLabel="View All"
      columns={columns}
      data={recentVisitors}
      itemsPerPage={5}
      emptyMessage="No recent visitors logged"
      emptyIcon={<DoorOpen className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
      cardWrapper={true}
      className="lg:col-span-2"
    />
  );
};

export default FrontdeskRecentVisitors;
