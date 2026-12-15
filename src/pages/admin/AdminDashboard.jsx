import { getSchool } from "@/services/school.service";
import { useEffect, useRef, useState } from "react";
import { Compass } from "lucide-react";
import DashboardHeader from "@/components/admin/dashboard/DashboardHeader";
import QuickActions from "@/components/admin/dashboard/QuickActions";
import StatCards from "@/components/admin/dashboard/StatCards";
import UserDistribution from "@/components/admin/dashboard/UserDistribution";
import RevenueChart from "@/components/admin/dashboard/RevenueChart";
import TodayBirthdays from "@/components/admin/dashboard/TodayBirthdays";
import BasicCalendar from "@/components/admin/dashboard/BasicCalendar";
import { hasCompletedDashboardTour, startDashboardTour } from "@/utils/dashboardTour";

export function AdminDashboard() {
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(false);
  const tourRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const tourRole = currentUser?.role || "SCHOOL";

  async function getSchoolData() {
    setLoading(true);
    let school = await getSchool();
    setSchool(school || {});
    setLoading(false);
  }

  // Format currency
  const formatCurrency = (value) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  useEffect(() => {
    getSchoolData();
  }, []);

  useEffect(() => {
    if (hasCompletedDashboardTour(tourRole)) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      tourRef.current?.destroy();
      tourRef.current = startDashboardTour({ role: tourRole });
    }, 600);

    return () => {
      window.clearTimeout(timerId);
      tourRef.current?.destroy();
      tourRef.current = null;
    };
  }, [tourRole]);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="px-6 py-4 md:py-6 lg:py-8">
          {/* Header */}
          <div data-tour="admin-header">
            <DashboardHeader
              school={school}
              getSchoolData={getSchoolData}
              loading={loading}
            />
          </div>

          {/* Quick Actions */}
          <div data-tour="admin-quick-actions">
            <QuickActions loading={loading} />
          </div>

          {/* Stats Cards - Enhanced 6 Cards */}
          <div data-tour="admin-stats">
            <StatCards
              school={school}
              formatCurrency={formatCurrency}
              loading={loading}
            />
          </div>

          {/* User Distribution & Revenue Chart Section */}
          <div data-tour="admin-charts" className="grid lg:grid-cols-3 gap-2 mb-2">
            {/* User Distribution Chart */}
            <UserDistribution school={school} loading={loading} />

            {/* ✅ Revenue Chart with Real API Data */}
            <RevenueChart
              school={school}
              formatCurrency={formatCurrency}
              loading={loading}
            />
          </div>

          {/* Bottom Section with Birthdays & Calendar */}
          <div data-tour="admin-bottom-widgets" className="grid gap-2 lg:grid-cols-3">
            {/* Today's Birthdays */}
            <TodayBirthdays school={school} loading={loading} />

            {/* Calendar */}
            <BasicCalendar loading={loading} />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          tourRef.current?.destroy();
          tourRef.current = startDashboardTour({ role: tourRole, force: true });
        }}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-red-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-red-800 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        title="Replay Dashboard Tour"
      >
        <Compass className="h-4 w-4" />
        <span>Take Tour</span>
      </button>
    </div>
  );
}
