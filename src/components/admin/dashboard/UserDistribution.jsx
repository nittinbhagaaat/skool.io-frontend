import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, GraduationCap, Users } from "lucide-react";
import React from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { colors, styles } from "@/theme";

const UserDistribution = ({ school, loading }) => {
  const totalUsers = school?.stats?.totalUsers || 0;
  const userData = [
    {
      name: "Students",
      value: school?.stats?.totalStudents || 0,
      color: colors.chart.seriesBlue,
      icon: BookOpen,
      percentage: school?.stats?.totalUsers
        ? Number(
            (
              (school?.stats?.totalStudents / school?.stats?.totalUsers) *
              100
            ).toFixed(1)
          )
        : 0,
    },
    {
      name: "Teachers",
      value: school?.stats?.totalTeachers || 0,
      color: colors.chart.seriesPrimary,
      icon: GraduationCap,
      percentage: school?.stats?.totalUsers
        ? Number(
            (
              (school?.stats?.totalTeachers / school?.stats?.totalUsers) *
              100
            ).toFixed(1)
          )
        : 0,
    },
  ];

  return !loading ? (
    <Card className="border border-gray-200/80 shadow-2xs col-span-2 lg:col-span-1 rounded-xl overflow-hidden">
      <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Users className="h-4 w-4" />
            </div>
            <span>User Distribution</span>
          </CardTitle>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-200/80 text-gray-700">
            {totalUsers} Total
          </span>
        </div>
        <CardDescription className="text-xs mt-1">
          Ratio of enrolled students to active teachers
        </CardDescription>
      </CardHeader>
      <CardContent className="p-5 space-y-6">
        {/* Pie Chart */}
        <div className="w-full h-56 flex items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={userData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={85}
                innerRadius={55}
                paddingAngle={4}
                dataKey="value"
              >
                {userData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} cornerRadius={4} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  ...styles.chartTooltipWhiteBorder,
                  borderRadius: "0.75rem",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-2xl font-extrabold text-gray-900">{totalUsers}</span>
            <span className="text-[10px] uppercase font-bold text-gray-400">Users</span>
          </div>
        </div>

        {/* Statistics Breakdown */}
        <div className="space-y-3">
          {userData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:border-gray-200 transition-all duration-200 shadow-2xs"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="p-2 rounded-lg"
                      style={{ backgroundColor: `${item.color}15`, color: item.color }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="font-semibold text-sm text-gray-900 block">
                        {item.name}
                      </span>
                      <span className="text-xs text-gray-500">{item.percentage}% share</span>
                    </div>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{item.value}</span>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-gray-200/70 h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  ) : (
    <SkeletonShade />
  );
};

const SkeletonShade = () => (
  <Card className="border-gray-200 col-span-2 lg:col-span-1 rounded-xl">
    <CardHeader className="pb-4">
      <Skeleton className="h-6 w-40 bg-gray-100 rounded mb-1" />
      <Skeleton className="h-4 w-56 bg-gray-100 rounded" />
    </CardHeader>
    <CardContent className="space-y-6 p-5">
      <div className="w-full h-56 flex items-center justify-center">
        <Skeleton className="h-44 w-44 rounded-full bg-gray-100" />
      </div>
      <div className="space-y-3">
        <Skeleton className="h-16 w-full bg-gray-100 rounded-xl" />
        <Skeleton className="h-16 w-full bg-gray-100 rounded-xl" />
      </div>
    </CardContent>
  </Card>
);

export default UserDistribution;
