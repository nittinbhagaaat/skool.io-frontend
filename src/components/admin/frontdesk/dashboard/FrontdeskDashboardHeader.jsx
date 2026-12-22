import React from "react";
import { RefreshCw, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CommonHeader from "@/components/common/CommonHeader";

const FrontdeskDashboardHeader = ({
  fetchDashboard,
  setRefreshing,
  refreshing,
}) => {
  const navigate = useNavigate();

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboard();
    setRefreshing(false);
  };

  return (
    <CommonHeader
      title="Front Desk Dashboard"
      description={`Reception, admissions & visitor operations • ${new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}`}
      elements={[
        <Button
          key="refresh"
          variant="outline"
          onClick={handleRefresh}
          disabled={refreshing}
          className="gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </Button>,
        <Button
          key="admission"
          variant="primary"
          onClick={() => navigate("/school/frontdesk/admission")}
          className="gap-2"
        >
          <UserPlus className="h-4 w-4" />
          New Admission
        </Button>,
      ]}
    />
  );
};

export default FrontdeskDashboardHeader;
