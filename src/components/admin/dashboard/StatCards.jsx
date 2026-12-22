import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowRight,
  BookOpen,
  Bus,
  GraduationCap,
  IndianRupee,
  Target,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const StatCards = ({ school, formatCurrency, loading }) => {
  const navigate = useNavigate();
  const stats = school?.stats || {};
  const ops = school?.operationalSummary || {};

  const statsData = [
    {
      title: "Total Students",
      value: stats.totalStudents || 0,
      subtext: "View & manage enrolled students",
      icon: Users,
      iconBg: "bg-red-50 text-[var(--color-primary)]",
      to: "/school/user-management/students",
    },
    {
      title: "Total Teachers",
      value: stats.totalTeachers || 0,
      subtext: `${stats.totalOperators || 0} staff operator(s)`,
      icon: GraduationCap,
      iconBg: "bg-blue-50 text-blue-700",
      to: "/school/user-management/teachers",
    },
    {
      title: "Active Classes",
      value: stats.totalClasses || 0,
      subtext: `${stats.totalSubjects || 0} active subject(s)`,
      icon: BookOpen,
      iconBg: "bg-violet-50 text-violet-700",
      to: "/school/academics/classes",
    },
    {
      title: "Monthly Revenue",
      value: formatCurrency(stats.monthlyRevenue || 0),
      subtext:
        (ops.pendingFeesAmount || 0) > 0
          ? `${formatCurrency(ops.pendingFeesAmount)} dues pending`
          : "Current month collections",
      icon: IndianRupee,
      iconBg: "bg-emerald-50 text-emerald-700",
      to: "/school/accounts/fees",
    },
    {
      title: "Transport Routes",
      value: stats.transportRoutes || 0,
      subtext: "Active bus & van routes",
      icon: Bus,
      iconBg: "bg-cyan-50 text-cyan-700",
      to: "/school/transport/routes",
    },
    {
      title: "Avg Attendance",
      value: `${stats.avgAttendance || 0}%`,
      subtext: "Current session student rate",
      icon: Target,
      iconBg: "bg-amber-50 text-amber-700",
      to: "/school/attendance/student",
    },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">
            Key Metrics
          </h2>
          <p className="text-xs text-gray-500">
            Live operational and academic statistics — click any card to open
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {statsData.map((stat) => {
          const Icon = stat.icon;

          return !loading ? (
            <Card
              key={stat.title}
              onClick={() => navigate(stat.to)}
              className="cursor-pointer bg-white border p-0 border-gray-200/90 hover:border-[var(--color-primary)]/40 hover:shadow-md transition-all rounded-xl overflow-hidden group"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-4 px-5">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-xl ${stat.iconBg}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <div className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{stat.subtext}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-[var(--color-primary)] group-hover:translate-x-0.5 transition-all" />
                </div>
              </CardContent>
            </Card>
          ) : (
            <SkeletonShade key={stat.title} />
          );
        })}
      </div>
    </div>
  );
};

const SkeletonShade = () => (
  <Card className="rounded-xl border border-gray-200">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <Skeleton className="w-24 h-4 bg-gray-100 rounded" />
      <Skeleton className="h-9 w-9 rounded-xl bg-gray-100" />
    </CardHeader>
    <CardContent className="pb-4">
      <Skeleton className="w-32 h-8 bg-gray-100 rounded mb-2" />
      <Skeleton className="w-40 h-3 bg-gray-100 rounded" />
    </CardContent>
  </Card>
);

export default StatCards;
