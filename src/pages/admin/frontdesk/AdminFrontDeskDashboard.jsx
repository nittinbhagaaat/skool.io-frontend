import { useState, useEffect } from "react";
import { getDashboardData } from "@/services/frontdesk.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import FrontdeskDashboardHeader from "@/components/admin/frontdesk/dashboard/FrontdeskDashboardHeader";
import FrontdeskQuickActions from "@/components/admin/frontdesk/dashboard/FrontdeskQuickActions";
import FrontdeskKpiCards from "@/components/admin/frontdesk/dashboard/FrontdeskKpiCards";
import FrontdeskChartsRow from "@/components/admin/frontdesk/dashboard/FrontdeskChartsRow";
import FrontdeskRecentAdmissions from "@/components/admin/frontdesk/dashboard/FrontdeskRecentAdmissions";
import FrontdeskRecentVisitors from "@/components/admin/frontdesk/dashboard/FrontdeskRecentVisitors";
import FrontdeskAverageDuration from "@/components/admin/frontdesk/dashboard/FrontdeskAverageDuration";

export default function AdminFrontDeskDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = async () => {
    try {
      const data = await getDashboardData();
      setDashboardData(data || {});
    } catch (error) {
      console.error("Error fetching dashboard:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <FrontdeskDashboardHeader
          fetchDashboard={fetchDashboard}
          setRefreshing={setRefreshing}
          refreshing={refreshing}
        />

        {/* Quick Actions */}
        <FrontdeskQuickActions />

        {/* Enhanced KPI Cards */}
        <FrontdeskKpiCards dashboardData={dashboardData} />

        {/* Charts Row */}
        <FrontdeskChartsRow dashboardData={dashboardData} />

        {/* Recent Admissions Table */}
        <FrontdeskRecentAdmissions dashboardData={dashboardData} />

        {/* Recent Visitors & Duration */}
        {/* Recent Visitors */}
        <FrontdeskRecentVisitors dashboardData={dashboardData} />

        {/* Average Duration */}
        <FrontdeskAverageDuration dashboardData={dashboardData} />
      </div>
    </div>
  );
}
