import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Legend,
  Line,
} from "recharts";
import {
  FileText,
  CalendarDays,
  UserCheck,
  DoorOpen,
  IndianRupee,
  UserPlus,
  Plus,
  Users,
  PersonStanding,
  ArrowLeft,
  TrendingUp,
  Clock,
  Activity,
  RefreshCw,
  Download,
  Bell,
  Calendar,
  BarChart2,
} from "lucide-react";
import { getDashboardData } from "@/services/frontdesk.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import LoadingComponent from "@/components/common/LoadingComponent";
import { useNavigate } from "react-router-dom";

const STATUS_COLORS = {
  active: "#10b981",
  inactive: "#ef4444",
  pending: "#f59e0b",
  admitted: "#3b82f6",
};

const GENDER_COLORS = ["#3b82f6", "#ec4899", "#8b5cf6", "#10b981"];

// Quick Actions Data
const quickActions = [
  {
    title: "New Admission",
    description: "Register student",
    icon: UserPlus,
    color: "bg-red-700",
    action: "/school/front-desk/admission",
  },
  {
    title: "Add Visitor",
    description: "Log new visitor",
    icon: Plus,
    color: "bg-gray-700",
    action: "/school/front-desk/visitors",
  },
  {
    title: "New Enquiry",
    description: "Record enquiry",
    icon: Bell,
    color: "bg-red-700",
    action: "/school/front-desk/enquiry",
  },
  {
    title: "View Students",
    description: "All students",
    icon: PersonStanding,
    color: "bg-gray-700",
    action: "/school/students",
  },
];

export default function AdminFrontDeskDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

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

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboard();
  };

  const handleQuickAction = (action) => {
    navigate(action);
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const kpis = dashboardData?.kpis || {};
  const admissionsByClass = dashboardData?.admissionsByClass || [];
  const countByGender = dashboardData?.countByGender || [];
  const recentAdmissions = dashboardData?.recentAdmissions || [];
  const recentVisitors = dashboardData?.recentVisitors || [];
  const avgVisitorDuration = dashboardData?.avgVisitorDuration || {};
  const visitorTrends = dashboardData?.visitorTrends || {};

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col sm:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Front Desk Dashboard
                  </h1>
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="backdrop-blur-sm"
                >
                  <RefreshCw
                    className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>
                <Button variant="outline" className="backdrop-blur-sm">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-red-700" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card
                  key={index}
                  className="p-0 cursor-pointer hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-red-400 group overflow-hidden"
                  onClick={() => handleQuickAction(action.action)}
                >
                  <CardContent className="p-6 text-center relative">
                    <div className="absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                    <div
                      className={`inline-flex p-3 rounded-lg text-white mb-4 ${action.color} group-hover:rotate-45 transition-transform duration-200 shadow-lg`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-base text-gray-900 mb-1">
                      {action.title}
                    </h3>
                    <p className="text-xs text-gray-600">
                      {action.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Enhanced KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Admissions This Month */}
          <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-blue-500 border-blue-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Admissions (Month)</p>
                <p className="text-3xl font-bold text-gray-900">
                  {kpis?.totalAdmissionsMonth ?? 0}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Live Enquiries */}
          <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-green-500 border-green-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <CalendarDays className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Live Enquiries</p>
                <p className="text-3xl font-bold text-gray-900">
                  {kpis?.liveEnquiries ?? 0}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Fees Collected This Month */}
          <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-yellow-500 border-yellow-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-yellow-100 rounded-xl">
                  <IndianRupee className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Fees (Collected This Month)
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹
                  {(kpis?.totalFeesCollectedMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pending Fees This Month */}
          <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-red-500 border-red-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-xl">
                  <IndianRupee className="w-6 h-6 text-red-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Fees (Pending This Month)
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹
                  {(kpis?.totalPendingFeesThisMonth || 0).toLocaleString(
                    "en-IN"
                  )}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Active Visitors */}
          <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-purple-500 border-purple-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <UserCheck className="w-6 h-6 text-purple-600" />
                </div>
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-700"></span>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Active Now</p>
                <p className="text-3xl font-bold text-gray-900">
                  {kpis?.activeVisitorsNow || 0}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Visitors Today */}
          <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-pink-500 border-pink-500">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-pink-100 rounded-xl">
                  <DoorOpen className="w-6 h-6 text-pink-600" />
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Visitors Today</p>
                <p className="text-3xl font-bold text-gray-900">
                  {kpis?.totalVisitorsToday ?? 0}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Total Students Card */}
          <Card className="p-0 lg:col-span-1 hover:shadow-xl transition-all duration-300 bg-linear-to-br from-red-700 to-red-800 text-white">
            <CardContent className="p-8">
              <div className="flex items-center justify-between mb-4">
                <Users className="h-12 w-12 opacity-80" />
                <TrendingUp className="h-6 w-6" />
              </div>
              <p className="text-blue-100 text-sm font-medium mb-2">
                TOTAL STUDENTS
              </p>
              <p className="text-5xl font-bold">{kpis?.totalStudents || 0}</p>
              <p className="text-blue-100 text-xs mt-4">
                Across all classes and sections
              </p>
            </CardContent>
          </Card>

          {/* Admissions by Class */}
          <Card className="hover:shadow-xl lg:col-span-2 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart2 className="h-5 w-5 text-red-700" />
                Admissions by Class
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={admissionsByClass}>
                  <XAxis dataKey="grade" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="count" fill="#C11A07" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Gender Distribution */}
          <Card className="hover:shadow-xl lg:col-span-1 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-red-700" />
                Gender Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={countByGender}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={3}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                  >
                    {countByGender.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={GENDER_COLORS[index % GENDER_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Visitor Activity - Exact Times */}
          <Card className="hover:shadow-xl lg:col-span-2 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <DoorOpen className="h-5 w-5 text-purple-600" />
                Visitor Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={visitorTrends}>
                  <XAxis
                    type="number"
                    dataKey="timestamp"
                    domain={[420, 1140]} // 7 AM to 7 PM in minutes
                    ticks={[
                      420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020,
                      1080, 1140,
                    ]}
                    tickFormatter={(minutes) => {
                      const hour = Math.floor(minutes / 60);
                      const period = hour >= 12 ? "PM" : "AM";
                      const displayHour =
                        hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
                      return `${displayHour} ${period}`;
                    }}
                    tick={{ fontSize: 12 }}
                    stroke="#9ca3af"
                  />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    stroke="#9ca3af"
                    allowDecimals={false}
                  />
                  <Tooltip
                    labelFormatter={(minutes) => {
                      const hour = Math.floor(minutes / 60);
                      const min = minutes % 60;
                      const period = hour >= 12 ? "PM" : "AM";
                      const displayHour =
                        hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
                      return `Time: ${displayHour}:${String(min).padStart(
                        2,
                        "0"
                      )} ${period}`;
                    }}
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="checkins"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: "#10b981", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Check-ins"
                  />
                  <Line
                    type="monotone"
                    dataKey="checkouts"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={{ fill: "#ef4444", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Check-outs"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Admissions Table */}
        <Card className="p-0 hover:shadow-xl transition-all duration-300 overflow-hidden">
          <CardHeader className="bg-gray-50 border-b pt-6">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                Recent Admissions
              </CardTitle>
              <Badge variant="outline">{recentAdmissions.length} Total</Badge>
            </div>
          </CardHeader>
          <CardContent className="p-0 pb-4">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50">
                    <TableHead className="font-semibold">#</TableHead>
                    <TableHead className="font-semibold">
                      Student Name
                    </TableHead>
                    <TableHead className="font-semibold">Class</TableHead>
                    <TableHead className="font-semibold">Section</TableHead>
                    <TableHead className="font-semibold">
                      Admission Date
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentAdmissions.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center py-12 text-gray-500"
                      >
                        <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                        <p>No recent admissions</p>
                      </TableCell>
                    </TableRow>
                  ) : (
                    recentAdmissions.map(
                      ({ name, class: cls, section, date, status }, index) => (
                        <TableRow
                          key={index}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <TableCell className="font-medium text-gray-500">
                            {index + 1}
                          </TableCell>
                          <TableCell className="font-medium">{name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{cls}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{section}</Badge>
                          </TableCell>
                          <TableCell>{date}</TableCell>
                          <TableCell className="text-center">
                            <Badge
                              style={{
                                backgroundColor:
                                  STATUS_COLORS[status] || "#6b7280",
                              }}
                              className="text-white"
                            >
                              {String(status[0]).toUpperCase() +
                                String(status).slice(1)}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      )
                    )
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Visitors & Duration */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Visitors */}
          <Card className="p-0 lg:col-span-2 hover:shadow-xl transition-all duration-300 overflow-hidden">
            <CardHeader className="bg-gray-50 border-b pt-6">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <DoorOpen className="h-5 w-5 text-purple-600" />
                  Recent Visitors
                </CardTitle>
                <Badge variant="outline">{recentVisitors.length} Total</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0 pb-4">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-gray-50">
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold w-8">#</TableHead>
                      <TableHead className="font-semibold">Name</TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold">Purpose</TableHead>
                      <TableHead className="font-semibold">Check-In</TableHead>
                      <TableHead className="font-semibold">Check-Out</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentVisitors.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={5}
                          className="text-center py-12 text-gray-500"
                        >
                          <DoorOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <p>No recent visitors</p>
                        </TableCell>
                      </TableRow>
                    ) : (
                      recentVisitors.map(
                        ({ name, date, purpose, checkin, checkout }, index) => (
                          <TableRow
                            key={index}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <TableCell className="font-medium">
                              {index}
                            </TableCell>
                            <TableCell className="font-medium">
                              {name}
                            </TableCell>
                            <TableCell>{date}</TableCell>
                            <TableCell>
                              {purpose?.length > 10
                                ? `${String(purpose).slice(0, 20)}...`
                                : purpose}
                            </TableCell>
                            <TableCell className="text-green-600 font-medium">
                              {checkin || "-"}
                            </TableCell>
                            <TableCell className="text-red-600 font-medium">
                              {checkout || "Active"}
                            </TableCell>
                          </TableRow>
                        )
                      )
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Average Duration */}
          <Card className="hover:shadow-xl max-h-72 transition-all duration-300 bg-linear-to-br from-red-700 to-red-800 text-white">
            <CardContent className="p-8 flex flex-col justify-center h-full">
              <div className="flex items-center justify-between mb-6">
                <Clock className="h-12 w-12 opacity-80" />
                <Activity className="h-6 w-6" />
              </div>
              <p className="text-indigo-100 text-sm font-medium mb-3">
                AVG. VISITOR DURATION
              </p>
              <p className="text-6xl font-bold mb-4">
                {avgVisitorDuration.formatted || "--"}
              </p>
              <p className="text-indigo-100 text-xs">
                Average time spent on campus
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
