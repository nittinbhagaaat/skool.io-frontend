import { getSchool } from "@/services/school.service";
import { useEffect, useRef, useState } from "react";
import { Compass } from "lucide-react";
import DashboardHeader from "@/components/admin/dashboard/DashboardHeader";
import QuickActions from "@/components/admin/dashboard/QuickActions";
import StatCards from "@/components/admin/dashboard/StatCards";
import CampusOperationsSection from "@/components/admin/dashboard/CampusOperationsSection";
import UserDistribution from "@/components/admin/dashboard/UserDistribution";
import RevenueChart from "@/components/admin/dashboard/RevenueChart";
import TodayBirthdays from "@/components/admin/dashboard/TodayBirthdays";
import BasicCalendar from "@/components/admin/dashboard/BasicCalendar";
import { hasCompletedDashboardTour, startDashboardTour } from "@/utils/dashboardTour";
import { styles } from "@/theme";

export function AdminDashboard() {
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(false);
  const tourRef = useRef(null);
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const tourRole = currentUser?.role || "SCHOOL";

  async function getSchoolData() {
    setLoading(true);
    try {
      const data = await getSchool();
      setSchool(data || {});
    } catch (error) {
      console.error("Failed to fetch school dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }

  const formatCurrency = (value) => {
    const num = Number(value) || 0;
    return `₹${num.toLocaleString("en-IN")}`;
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
    <div className={`${styles.page} overflow-x-hidden`}>
      <div className={styles.container}>
        <div data-tour="admin-header">
          <DashboardHeader
            school={school}
            getSchoolData={getSchoolData}
            loading={loading}
          />
        </div>

        <div data-tour="admin-quick-actions">
          <QuickActions loading={loading} />
        </div>

        <div data-tour="admin-stats">
          <StatCards
            school={school}
            formatCurrency={formatCurrency}
            loading={loading}
          />
        </div>

        <div data-tour="admin-charts" className="grid lg:grid-cols-3 gap-3 mb-4">
          <UserDistribution school={school} loading={loading} />
          <RevenueChart
            school={school}
            formatCurrency={formatCurrency}
            loading={loading}
          />
        </div>

        <CampusOperationsSection school={school} loading={loading} />

        <div data-tour="admin-bottom-widgets" className="grid gap-3 lg:grid-cols-3">
          <TodayBirthdays school={school} loading={loading} />
          <BasicCalendar loading={loading} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          tourRef.current?.destroy();
          tourRef.current = startDashboardTour({ role: tourRole, force: true });
        }}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:opacity-95 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
        title="Replay Dashboard Tour"
      >
        <Compass className="h-4 w-4" />
        <span>Take Tour</span>
      </button>
    </div>
  );
}
