import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  Bus,
  GraduationCap,
  IndianRupee,
  Target,
  Users,
} from "lucide-react";
import React from "react";

const StatCards = ({ school, formatCurrency, loading }) => {
  // Stats Data
  const statsData = [
    {
      title: "Total Students",
      value: school?.stats?.totalStudents || 0,
      icon: Users,
      bgColor: "bg-gray-100",
      borderColor: "border-gray-700",
    },
    {
      title: "Total Teachers",
      value: school?.stats?.totalTeachers || 0,
      icon: GraduationCap,
      bgColor: "bg-red-100",
      borderColor: "border-red-700",
    },
    {
      title: "Active Classes",
      value: school?.stats?.totalClasses || 0,
      icon: BookOpen,
      bgColor: "bg-gray-100",
      borderColor: "border-gray-700",
    },
    {
      title: "Monthly Revenue",
      value: formatCurrency(school?.stats?.monthlyRevenue || 0),
      icon: IndianRupee,
      bgColor: "bg-red-100",
      borderColor: "border-red-700",
    },
    {
      title: "Transport Routes",
      value: school?.stats?.transportRoutes || 0,
      icon: Bus,
      bgColor: "bg-gray-100",
      borderColor: "border-gray-700",
    },
    {
      title: "Avg Attendance",
      value: `${school?.stats?.avgAttendance || 0}%`,
      icon: Target,
      bgColor: "bg-red-100",
      borderColor: "border-red-700",
    },
  ];
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Key Metrics</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;

          return !loading ? (
            <Card
              key={index}
              className={`hover:shadow-xl transition-shadow duration-200 ${stat.bgColor} ${stat.borderColor} border-2 text-gray-900`}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-5 w-5 text-red-700" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-2">{stat.value}</div>
              </CardContent>
            </Card>
          ) : (
            <SkeletonShade key={index}/>
          );
        })}
      </div>
    </div>
  );
};

const SkeletonShade = () => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">
        <Skeleton className={"w-40 h-7 bg-red-100"} />
      </CardTitle>
      <Skeleton className="h-10 w-10 bg-red-100" />
    </CardHeader>
    <CardContent>
      <Skeleton className={"w-30 h-7 bg-red-100"} />
    </CardContent>
  </Card>
);

export default StatCards;
