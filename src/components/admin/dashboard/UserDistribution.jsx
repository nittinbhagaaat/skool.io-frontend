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

const UserDistribution = ({ school, loading }) => {
  const totalUsers = school?.stats?.totalUsers || 0;
  const userData = [
    {
      name: "Students",
      value: school?.stats?.totalStudents || 0,
      color: "#2563eb",
      icon: BookOpen,
      percentage: school?.stats?.totalUsers
        ? String(
            (
              (school?.stats?.totalStudents / school?.stats?.totalUsers) *
              100
            ).toFixed(2)
          )
        : 0,
    },
    {
      name: "Teachers",
      value: school?.stats?.totalTeachers || 0,
      color: "#dc2626",
      icon: GraduationCap,
      percentage: school?.stats?.totalUsers
        ? String(
            (
              (school?.stats?.totalTeachers / school?.stats?.totalUsers) *
              100
            ).toFixed(2)
          )
        : 0,
    },
  ];
  return !loading ? (
    <Card className="border-gray-200 col-span-2 lg:col-span-1">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Users className="h-5 w-5 text-gray-600" />
          User Distribution
        </CardTitle>
        <CardDescription>
          Total users:{" "}
          <span className="text-red-600 font-bold">{totalUsers || 0}</span>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pie Chart */}
        <div className="w-full h-64 flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={userData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                innerRadius={50}
                paddingAngle={5}
                dataKey="value"
              >
                {userData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Statistics Cards */}
        <div className="grid gap-3">
          {userData.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all hover:shadow-md"
                style={{
                  backgroundColor: `${item.color}10`,
                  borderColor: `${item.color}30`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="p-2.5 rounded-full"
                    style={{ backgroundColor: `${item.color}20` }}
                  >
                    <Icon className="h-5 w-5" style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="font-semibold text-base text-gray-900">
                      {item.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {item.percentage || 0}% of total
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="text-3xl font-bold"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">users</div>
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
  <Card className="border-gray-200 col-span-2 lg:col-span-1">
    <CardHeader>
      <CardTitle className="text-xl flex items-center gap-2">
        <Skeleton className={"h-7 w-52 bg-red-100"} />
      </CardTitle>
      <CardDescription>
        <Skeleton className={"h-7 w-32 bg-red-100"} />
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      {/* Pie Chart */}
      <div className="w-full h-64 flex items-center justify-center">
        <Skeleton className={"h-52 w-52 rounded-full bg-red-100"} />
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-3">
        <Skeleton className={"h-16 w-full bg-red-100"} />
        <Skeleton className={"h-16 w-full bg-red-100"} />
      </div>
    </CardContent>
  </Card>
);

export default UserDistribution;
