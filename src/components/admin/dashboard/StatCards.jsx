import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  Bus,
  GraduationCap,
  IndianRupee,
  Target,
  Users,
  TrendingUp,
} from "lucide-react";
import React from "react";

const StatCards = ({ school, formatCurrency, loading }) => {
  // Enhanced Stats Data
  const statsData = [
    {
      title: "Total Students",
      value: school?.stats?.totalStudents || 0,
      subtext: "Enrolled in active sessions",
      icon: Users,
      accentColor: "border-t-4 border-t-red-600",
      iconBg: "bg-red-50 text-red-700",
    },
    {
      title: "Total Teachers",
      value: school?.stats?.totalTeachers || 0,
      subtext: "Active teaching faculty",
      icon: GraduationCap,
      accentColor: "border-t-4 border-t-red-700",
      iconBg: "bg-red-50 text-red-700",
    },
    {
      title: "Active Classes",
      value: school?.stats?.totalClasses || 0,
      subtext: "Classes and sections",
      icon: BookOpen,
      accentColor: "border-t-4 border-t-gray-800",
      iconBg: "bg-gray-100 text-gray-800",
    },
    {
      title: "Monthly Revenue",
      value: formatCurrency(school?.stats?.monthlyRevenue || 0),
      subtext: "Total fees collected",
      icon: IndianRupee,
      accentColor: "border-t-4 border-t-emerald-600",
      iconBg: "bg-emerald-50 text-emerald-700",
    },
    {
      title: "Transport Routes",
      value: school?.stats?.transportRoutes || 0,
      subtext: "Active bus/van routes",
      icon: Bus,
      accentColor: "border-t-4 border-t-gray-700",
      iconBg: "bg-gray-100 text-gray-700",
    },
    {
      title: "Avg Attendance",
      value: `${school?.stats?.avgAttendance || 0}%`,
      subtext: "Overall attendance rate",
      icon: Target,
      accentColor: "border-t-4 border-t-amber-600",
      iconBg: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Key Metrics</h2>
          <p className="text-xs text-gray-500">Live operational and academic statistics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;

          return !loading ? (
            <Card
              key={index}
              className={`bg-white border border-gray-200/80 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 ${stat.accentColor} rounded-xl overflow-hidden`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-4 px-5">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-xl ${stat.iconBg} shadow-2xs`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent className="px-5 pb-4">
                <div className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
                  {stat.value}
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{stat.subtext}</span>
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                </div>
              </CardContent>
            </Card>
          ) : (
            <SkeletonShade key={index} />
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
