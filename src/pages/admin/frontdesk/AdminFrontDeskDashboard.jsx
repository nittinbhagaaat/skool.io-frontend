import { useState, useEffect } from "react";
import { getDashboardData } from "@/services/frontdesk.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import FrontdeskDashboardHeader from "@/components/admin/frontdesk/dashboard/FrontdeskDashboardHeader";
import FrontdeskQuickActions from "@/components/admin/frontdesk/dashboard/FrontdeskQuickActions";
import FrontdeskKpiCards from "@/components/admin/frontdesk/dashboard/FrontdeskKpiCards";
import FrontdeskChartsRow from "@/components/admin/frontdesk/dashboard/FrontdeskChartsRow";
import FrontdeskRecentAdmissions from "@/components/admin/frontdesk/dashboard/FrontdeskRecentAdmissions";
import FrontdeskRecentEnquiries from "@/components/admin/frontdesk/dashboard/FrontdeskRecentEnquiries";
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
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <FrontdeskDashboardHeader
          fetchDashboard={fetchDashboard}
          setRefreshing={setRefreshing}
          refreshing={refreshing}
        />

        <FrontdeskQuickActions dashboardData={dashboardData} />

        <FrontdeskKpiCards dashboardData={dashboardData} />

        <FrontdeskChartsRow dashboardData={dashboardData} />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
          <FrontdeskRecentAdmissions dashboardData={dashboardData} />
          <FrontdeskRecentEnquiries dashboardData={dashboardData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          <FrontdeskRecentVisitors dashboardData={dashboardData} />
          <FrontdeskAverageDuration dashboardData={dashboardData} />
        </div>
      </div>
    </div>
  );
}
