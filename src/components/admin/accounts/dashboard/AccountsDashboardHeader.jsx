import CommonHeader from "@/components/common/CommonHeader";
import { Button } from "@/components/ui/button";
import { Download, RefreshCw } from "lucide-react";
import React from "react";

const AccountsDashboardHeader = ({handleRefresh, refreshing}) => {
  return (
    <CommonHeader
      title={"Accounts Dashboard"}
      description={`${new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}`}
      elements={
        ([
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="bg-red-700 flex-1 hover:bg-red-800 hover:text-white text-white backdrop-blur-sm"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>,
        ],
        (
          <Button variant="outline" className="backdrop-blur-sm">
            <Download className="h-4 w-4" />
            Export
          </Button>
        ))
      }
    />
  );
};

export default AccountsDashboardHeader;
