import React from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import CommonHeader from "@/components/common/CommonHeader";

const FrontdeskDashboardHeader = ({
  fetchDashboard,
  setRefreshing,
  refreshing,
}) => {
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboard();
    setRefreshing(false);
  };

  return (
    <CommonHeader
      title="Front Desk Dashboard"
      description={new Date().toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })}
      elements={[
        <Refresh
          key="refresh"
          handleRefresh={handleRefresh}
          refreshing={refreshing}
        />,
        <Refresh
          key="refresh"
          handleRefresh={handleRefresh}
          refreshing={refreshing}
        />,
      ]}
    />
  );
};

const Refresh = ({ handleRefresh, refreshing }) => (
  <Button
    variant="outline"
    onClick={handleRefresh}
    disabled={refreshing}
    className="backdrop-blur-sm flex flex-1 items-center gap-3 bg-red-700 hover:bg-red-800 text-white hover:text-white"
  >
    <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
    Refresh
  </Button>
);

export default FrontdeskDashboardHeader;







{/* <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between py-4 flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Front Desk Dashboard
              </h1>
              <p className="text-red-500 text-sm mt-1 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={refreshing}
            className="backdrop-blur-sm flex items-center gap-3 bg-red-700 hover:bg-red-800 text-white hover:text-white"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>
    </div> */}