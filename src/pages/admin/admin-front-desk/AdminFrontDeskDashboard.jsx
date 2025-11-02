import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  FileText,
  CalendarDays,
  UserCheck,
  DoorOpen,
  IndianRupee,
  UserPlus,
  Plus,
  Calendar,
  AlarmSmoke,
  PhoneIncoming,
} from "lucide-react";
import { getDashboardData } from "@/services/frontdesk.service";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const STATUS_COLORS = ["#fbbf24", "#3b82f6", "#34d399", "#ef4444"];

// Quick Actions Data
const quickActions = [
  {
    title: "Admission",
    description: "Register new student",
    icon: UserPlus,
    color: "bg-red-700 hover:bg-red-800",
    action: "add-student",
  },
  {
    title: "Visitor",
    description: "New visitor",
    icon: Plus,
    color: "bg-gray-700 hover:bg-gray-800",
    action: "create-class",
  },
  {
    title: "Enquiry",
    description: "New enquiry",
    icon: AlarmSmoke,
    color: "bg-red-700 hover:bg-red-800",
    action: "schedule-event",
  },
  {
    title: "Calls",
    description: "New call",
    icon: PhoneIncoming,
    color: "bg-gray-700 hover:bg-gray-800",
    action: "schedule-event",
  },
];

export default function AdminFrontDeskDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    getDashboardData()
      .then((data) => {
        if (isMounted) setDashboardData(data || {});
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => {
      isMounted = false;
    };
  }, []);

  const handleQuickAction = () => {};

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
        <svg
          className="animate-spin h-9 w-9 text-indigo-600 mb-3"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
        <span className="text-lg text-indigo-800 font-medium">
          Loading Dashboard...
        </span>
      </div>
    );
  }

  const kpis = dashboardData?.kpis || {};
  const admissionsByClass = dashboardData?.admissionsByClass || [];
  const countByGender = dashboardData?.countByGender || [];
  const recentAdmissions = dashboardData?.recentAdmissions || [];
  const recentVisitors = dashboardData?.recentVisitors || {};
  const avgVisitorDuration = dashboardData?.avgVisitorDuration || {};

  return (
    <div className="p-6 bg-gray-50 min-h-screen space-y-8">
      {/* Header KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card className={"p-0 hover:shadow-2xl cursor-pointer"}>
          <CardContent className="flex items-center gap-4 pt-6 pb-6">
            <FileText className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-lg font-semibold">
                {kpis?.totalAdmissionsMonth ?? 0}
              </div>
              <div className="text-sm text-gray-600">Admissions (Month)</div>
            </div>
          </CardContent>
        </Card>
        <Card className={"p-0 hover:shadow-2xl cursor-pointer"}>
          <CardContent className="flex items-center gap-4 pt-6 pb-6">
            <CalendarDays className="w-8 h-8 text-green-600" />
            <div>
              <div className="text-lg font-semibold">
                {kpis?.liveEnquiries ?? 0}
              </div>
              <div className="text-sm text-gray-600">
                {" "}
                {kpis?.liveEnquiries > 1 ? "Enquiries Live" : "Enquiry Live"}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={"p-0 hover:shadow-2xl cursor-pointer"}>
          <CardContent className="flex items-center gap-4 pt-6 pb-6">
            <IndianRupee className="w-8 h-8 text-yellow-600" />
            <div>
              <div className="text-lg font-semibold">
                ₹{(kpis?.totalFeesCollectedMonth || 0).toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">
                Collected Fees (Month)
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={"p-0 hover:shadow-2xl cursor-pointer"}>
          <CardContent className="flex items-center gap-4 pt-6 pb-6">
            <UserCheck className="w-8 h-8 text-purple-600" />
            <div>
              <div className="text-lg font-semibold">
                {kpis?.activeVisitorsNow || 0}
              </div>
              <div className="text-sm text-gray-600">Active Visitors Now</div>
            </div>
          </CardContent>
        </Card>
        <Card className={"p-0 hover:shadow-2xl cursor-pointer"}>
          <CardContent className="flex items-center gap-4 pt-6 pb-6">
            <DoorOpen className="w-8 h-8 text-red-600" />
            <div>
              <div className="text-lg font-semibold">
                {kpis?.totalVisitorsToday ?? 0}
              </div>
              <div className="text-sm text-gray-600">Total Visitors Today</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Card
                key={index}
                className="cursor-pointer hover:shadow-lg transition-all duration-200 border-gray-200 hover:border-red-700 group"
                onClick={() => handleQuickAction(action.action)}
              >
                <CardContent className="p-4 text-center">
                  <div
                    className={`inline-flex p-3 rounded-lg text-white mb-3 ${action.color} group-hover:scale-110 transition-transform duration-200`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-medium text-sm text-gray-900 mb-1">
                    {action.title}
                  </h3>
                  <p className="text-xs text-gray-600">{action.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Admissions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total students */}
        <Card className="hover:shadow-xl p-6 shadow-sm transition-all duration-300 cursor-pointer">
          <CardContent className="flex flex-col items-start justify-center space-y-3">
            <h3 className="text-sm font-medium text-gray-600 uppercase tracking-wide">
              Total Students
            </h3>
            <p className="text-4xl font-bold text-blue-700">
              {kpis?.totalStudents || 0}
            </p>
          </CardContent>
        </Card>

        {/* Admissions by Class - Bar Chart */}
        <Card className={"hover:shadow-xl cursor-pointer"}>
          <CardContent>
            <h3 className="text-lg font-semibold mb-4">Admissions by Class</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={admissionsByClass}
                margin={{ left: 20, right: 20 }}
              >
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        {/* Admissions Status - Pie Chart */}
        <Card className={"hover:shadow-xl cursor-pointer"}>
          <CardContent>
            <h3 className="text-lg font-semibold mb-4">Admissions Status</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={countByGender}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {countByGender.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={STATUS_COLORS[index % STATUS_COLORS.length]}
                    />
                  ))}
                  <Tooltip />
                  <Legend />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Admissions */}
      <div className="grid grid-cols-1 gap-6">
        <Card className="md:col-span-2 overflow-x-auto">
          <CardContent>
            <h3 className="text-lg font-semibold mb-4">Recent Admissions</h3>
            <Table className="w-full border-collapse border border-gray-300 text-left">
              <TableHeader className={"bg-gray-200"}>
                <TableRow>
                  <TableHead className="border border-gray-300 px-3 py-2">Name</TableHead>
                  <TableHead className="border border-gray-300 px-3 py-2">Class</TableHead>
                  <TableHead className="border border-gray-300 px-3 py-2">Date</TableHead>
                  <TableHead className="border border-gray-300 px-3 py-2">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentAdmissions.map(
                  ({ name, class: cls, date, status }, index) => (
                    <TableRow key={index}>
                      <TableCell className="border border-gray-300 px-3 py-2">
                        {name}
                      </TableCell>
                      <TableCell className="border border-gray-300 px-3 py-2">
                        {cls}
                      </TableCell>
                      <TableCell className="border border-gray-300 px-3 py-2">
                        {date}
                      </TableCell>
                      <TableCell className="border border-gray-300 px-3 py-2">
                        <span
                          className={
                            status === "active"
                              ? "text-green-600 font-semibold"
                              : status === "inactive"
                              ? "text-red-600 font-semibold"
                              : ""
                          }
                        >
                          {String(status[0]).toUpperCase() +
                            String(status).slice(1)}
                        </span>
                      </TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Recent Visitors Table */}
      <Card>
        <CardContent className={" overflow-auto"}>
          <h3 className="text-lg font-semibold mb-4">Recent Visitors</h3>
          <Table className="w-full border-collapse border border-gray-300 text-left">
            <TableHeader className={"bg-gray-200"}>
              <TableRow>
                <TableHead className="border border-gray-300 px-3 py-2">Name</TableHead>
                <TableHead className="border border-gray-300 px-3 py-2">Date</TableHead>
                <TableHead className="border border-gray-300 px-3 py-2">Purpose</TableHead>
                <TableHead className="border border-gray-300 px-3 py-2">In</TableHead>
                <TableHead className="border border-gray-300 px-3 py-2">Out</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(recentVisitors || []).map(
                ({ name, date, purpose, checkin, checkout }) => (
                  <TableRow key={name}>
                    <TableCell className="border border-gray-300 px-3 py-2">{name}</TableCell>
                    <TableCell className="border border-gray-300 px-3 py-2">{date}</TableCell>
                    <TableCell className="border border-gray-300 px-3 py-2">
                      {purpose}
                    </TableCell>
                    <TableCell className="border border-gray-300 px-3 py-2">
                      {checkin || "-"}
                    </TableCell>
                    <TableCell className="border border-gray-300 px-3 py-2">
                      {checkout || "-"}
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Visitor Duration */}
      <Card>
        <CardContent>
          <div className="text-center text-lg font-semibold">
            Average Visitor Duration
          </div>
          <div className="text-4xl font-bold text-indigo-600 text-center mt-2">
            {avgVisitorDuration.formatted || "--"}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
