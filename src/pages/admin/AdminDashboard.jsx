import { getSchool } from "@/services/school.service";
import { useEffect, useState } from "react";
import DashboardHeader from "@/components/admin/dashboard/DashboardHeader";
import QuickActions from "@/components/admin/dashboard/QuickActions";
import StatCards from "@/components/admin/dashboard/StatCards";
import UserDistribution from "@/components/admin/dashboard/UserDistribution";
import RevenueChart from "@/components/admin/dashboard/RevenueChart";
import TodayBirthdays from "@/components/admin/dashboard/TodayBirthdays";
import BasicCalendar from "@/components/admin/dashboard/BasicCalendar";

export function AdminDashboard() {
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(false);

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

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="px-6 py-4 md:py-6 lg:py-8">
          {/* Header */}
          <DashboardHeader
            school={school}
            getSchoolData={getSchoolData}
            loading={loading}
          />

          {/* Quick Actions */}
          <QuickActions loading={loading} />

          {/* Stats Cards - Enhanced 6 Cards */}
          <StatCards
            school={school}
            formatCurrency={formatCurrency}
            loading={loading}
          />

          {/* User Distribution & Revenue Chart Section */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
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
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Today's Birthdays */}
            <TodayBirthdays school={school} loading={loading} />

            {/* Calendar */}
            <BasicCalendar loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
}
