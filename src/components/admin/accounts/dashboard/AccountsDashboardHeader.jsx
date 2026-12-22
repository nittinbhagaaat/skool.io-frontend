import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";
import { Download, RefreshCw } from "lucide-react";
import React from "react";

const AccountsDashboardHeader = ({
  handleRefresh,
  refreshing,
  handleExport,
}) => {
  return (
    <CommonHeader
      title="Accounts Dashboard"
      description={`Financial summary, fee collection & payroll • ${new Date().toLocaleDateString("en-US", {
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
          <RefreshCw
            className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
          />
          {refreshing ? "Refreshing..." : "Refresh"}
        </Button>,
        <Button
          key="export"
          variant="primary"
          onClick={handleExport}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Export Report
        </Button>,
      ]}
    />
  );
};

export default AccountsDashboardHeader;
