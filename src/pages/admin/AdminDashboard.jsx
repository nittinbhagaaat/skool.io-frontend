import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Users,
  UserPlus,
  GraduationCap,
  BookOpen,
  Plus,
  FileText,
  Calendar,
  SearchSlashIcon,
  IndianRupee,
  Cake,
  Bus,
  Target,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { getSchool } from "@/services/school.service";
import { useEffect, useState } from "react";
import AdminEditSession from "@/components/admin/dashboard/AdminEditSession";
import { getAllSessions, updateSession } from "@/services/session.service";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { SCHOOL_PATH } from "@/utils/constants";

export function AdminDashboard() {
  const [school, setSchool] = useState(null);
  const [date, setDate] = useState(new Date());
  const navigate = useNavigate();

  const todayBirthdays = school?.birthdays || [];

  // ✅ Get revenue data from API
  const revenueData = school?.revenue?.chartData || [];
  const lastMonthRevenue = school?.revenue?.lastMonth || 0;
  const currentMonthRevenue = school?.revenue?.currentMonth || 0;
  const percentageChange = school?.revenue?.percentageChange || 0;
  const isPositive = percentageChange >= 0;

  // Get dynamic month names
  const currentDate = new Date();
  const currentMonthName = currentDate.toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const lastMonthDate = new Date(currentDate);
  lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
  const lastMonthName = lastMonthDate.toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  // Quick Actions Data
  const quickActions = [
    {
      title: "Add Student",
      description: "Register new student",
      icon: UserPlus,
      color: "bg-red-700 hover:bg-red-800",
      action: "/school/front-desk/admission",
    },
    {
      title: "Create Class",
      description: "Setup new class",
      icon: Plus,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "/school/classes",
    },
    {
      title: "Schedule Event",
      description: "Add to calendar",
      icon: Calendar,
      color: "bg-red-700 hover:bg-red-800",
      action: "/school/timetable/schedules",
    },
    {
      title: "Generate IDs",
      description: "Create Student ID Cards",
      icon: FileText,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "/school/id-cards/students",
    },
    {
      title: "Manage Fees",
      description: "Fees handling",
      icon: IndianRupee,
      color: "bg-red-700 hover:bg-red-800",
      action: "/school/accounts/fees",
    },
    {
      title: "Manage Payrolls",
      description: "Payroll handling",
      icon: SearchSlashIcon,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "/school/accounts/payroll",
    },
  ];

  const handleQuickAction = (action) => {
    navigate(action);
  };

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

  async function getSchoolData() {
    let school = await getSchool();
    setSchool(school || {});
  }

  async function handleEditSession(session) {
    try {
      let isUpdated = await updateSession({ session });
      if (isUpdated) {
        await getSchoolData();
      }
    } catch (err) {
      console.log(err);
    }
  }

  // Format currency
  const formatCurrency = (value) => {
    return `₹${value.toLocaleString("en-IN")}`;
  };

  useEffect(() => {
    getSchoolData();
  }, []);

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
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="px-6 py-4 md:py-6 lg:py-8">
          {/* Header */}
          <div className="mb-8 shadow-sm p-6 rounded-2xl outline outline-red-700">
            <div className="flex flex-col lg:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                  {school?.name ? (
                    <div className="flex items-center gap-3">
                      <img
                        src={`${SCHOOL_PATH}/${
                          school?.logo ||
                          "studentImage-1764665530923-749694668-1764665530923-94411078.png"
                        }`}
                        alt=""
                        className="h-12 w-12 rounded-full shadow-xl border-2 border-red-200"
                      />
                      <p className="text-red-800 [text-shadow:1px_1px_0px_rgba(255,200,0,0.8)]">
                        {school?.name}
                      </p>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-12 w-12 rounded-full bg-red-200" />
                      <Skeleton
                        className={
                          "h-10 w-70 sm:w-100 lg:w-150 rounded-xl bg-red-200"
                        }
                      />
                    </div>
                  )}
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="border-red-700 text-red-700 flex-1"
                >
                  Session:{" "}
                  <span
                    className={`font-bold ${
                      school?.session ? "text-green-600" : "text-blue-600"
                    }`}
                  >
                    {school?.session || "Create session"}
                  </span>
                  <AdminEditSession
                    fetchSessions={getAllSessions}
                    session={school?.session}
                    handleEditSession={handleEditSession}
                  />
                </Badge>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Card
                    key={index}
                    className="cursor-pointer hover:shadow-xl transition-all duration-200 border-gray-200 hover:border-red-700 group"
                    onClick={() => handleQuickAction(action.action)}
                  >
                    <CardContent className="p-4 text-center">
                      <div
                        className={`inline-flex p-3 rounded-lg text-white mb-3 ${action.color} group-hover:scale-105 group-hover:rotate-25 transition-transform duration-200`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="font-medium text-sm text-gray-900 mb-1">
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

          {/* Stats Cards - Enhanced 6 Cards */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Key Metrics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {statsData.map((stat, index) => {
                const Icon = stat.icon;

                return (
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
                      <div className="text-2xl font-bold mb-2">
                        {stat.value}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* User Distribution & Revenue Chart Section */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* User Distribution Chart */}
            <Card className="border-gray-200 col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Users className="h-5 w-5 text-gray-600" />
                  User Distribution
                </CardTitle>
                <CardDescription>
                  Total users:{" "}
                  <span className="text-red-600 font-bold">
                    {totalUsers || 0}
                  </span>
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
                            <Icon
                              className="h-5 w-5"
                              style={{ color: item.color }}
                            />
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
                          <div className="text-xs text-gray-500 font-medium">
                            users
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* ✅ Revenue Chart with Real API Data */}
            <Card className="border-gray-200 col-span-2 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-green-600" />
                  Monthly Revenue Comparison
                </CardTitle>
                <CardDescription>
                  Comparing {lastMonthName} vs {currentMonthName} revenue trends
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Line Chart */}
                {revenueData.length > 0 ? (
                  <>
                    <div className="w-full h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={revenueData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#e5e7eb"
                          />
                          <XAxis
                            dataKey="day"
                            label={{
                              value: "Day of Month",
                              position: "insideBottom",
                              offset: -5,
                            }}
                            tick={{ fontSize: 12 }}
                          />
                          <YAxis
                            label={{
                              value: "Revenue (₹)",
                              angle: -90,
                              position: "insideLeft",
                            }}
                            tick={{ fontSize: 12 }}
                            tickFormatter={(value) =>
                              `₹${(value / 1000).toFixed(0)}k`
                            }
                          />
                          <Tooltip
                            formatter={(value) => [formatCurrency(value), ""]}
                            labelFormatter={(label) => `Day ${label}`}
                            contentStyle={{
                              backgroundColor: "white",
                              border: "1px solid #e5e7eb",
                              borderRadius: "8px",
                            }}
                          />
                          <Legend
                            wrapperStyle={{ paddingTop: "20px" }}
                            iconType="line"
                          />
                          <Line
                            type="monotone"
                            dataKey="lastMonth"
                            stroke="#94a3b8"
                            strokeWidth={2}
                            name={lastMonthName}
                            dot={{ fill: "#94a3b8", r: 3 }}
                            activeDot={{ r: 5 }}
                            className={"mt-5"}
                          />
                          <Line
                            type="monotone"
                            dataKey="currentMonth"
                            stroke="#16a34a"
                            strokeWidth={2}
                            name={currentMonthName}
                            dot={{ fill: "#16a34a", r: 3 }}
                            activeDot={{ r: 5 }}
                            className={"mt-5"}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Revenue Statistics Cards */}
                    <div className="grid sm:grid-cols-2 gap-3">
                      {/* Last Month Revenue */}
                      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between px-4 py-3 rounded-lg border-2 transition-all hover:shadow-md bg-gray-50 border-gray-200">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-full bg-gray-200">
                            <Calendar className="h-5 w-5 text-gray-500" />
                          </div>
                          <div>
                            <div className="font-semibold text-base text-gray-900">
                              Last Month
                            </div>
                            <div className="text-sm text-gray-600">
                              {lastMonthName}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-gray-600">
                            {formatCurrency(lastMonthRevenue)}
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            revenue
                          </div>
                        </div>
                      </div>

                      {/* Current Month Revenue */}
                      <div className="flex xl:items-center flex-col xl:flex-row xl:justify-between px-4 py-3 rounded-lg border-2 transition-all hover:shadow-md bg-green-50 border-green-200">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 rounded-full bg-green-200">
                            <Calendar className="h-5 w-5 text-green-600" />
                          </div>
                          <div>
                            <div className="font-semibold text-base text-gray-900">
                              Current Month
                            </div>
                            <div className="text-sm text-gray-600">
                              {currentMonthName}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-green-600">
                            {formatCurrency(currentMonthRevenue)}
                          </div>
                          <div className="text-xs text-gray-500 font-medium">
                            revenue
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Growth Indicator */}
                    <div
                      className={`flex xl:items-center flex-col xl:flex-row xl:justify-between px-4 py-3 rounded-lg border-2 ${
                        isPositive
                          ? "bg-green-50 border-green-200"
                          : "bg-red-50 border-red-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`p-2.5 rounded-full ${
                            isPositive ? "bg-green-100" : "bg-red-100"
                          }`}
                        >
                          {isPositive ? (
                            <TrendingUp className="h-5 w-5 text-green-600" />
                          ) : (
                            <TrendingDown className="h-5 w-5 text-red-600" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-base text-gray-900">
                            Month-over-Month Growth
                          </div>
                          <div className="text-sm text-gray-600">
                            {isPositive ? "Increase" : "Decrease"} from last
                            month
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`text-3xl font-bold ${
                            isPositive ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {isPositive ? "+" : ""}
                          {percentageChange}%
                        </div>
                        <div className="text-xs text-gray-500 font-medium">
                          {formatCurrency(
                            Math.abs(currentMonthRevenue - lastMonthRevenue)
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-64 text-gray-500">
                    <div className="text-center">
                      <IndianRupee className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p className="text-sm">No revenue data available</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Bottom Section with Birthdays & Calendar */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Today's Birthdays */}
            <Card className="border-gray-200 col-span-2 lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cake className="h-5 w-5 text-pink-500" />
                  Today's Birthdays 🎉
                </CardTitle>
                <CardDescription>
                  {todayBirthdays.length} birthday
                  {todayBirthdays.length !== 1 ? "s" : ""} today
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayBirthdays.length > 0 ? (
                    todayBirthdays.map((person) => (
                      <div
                        key={person.id}
                        className="flex items-center space-x-3 p-3 rounded-lg border border-pink-200 bg-pink-50 hover:bg-pink-100 transition-colors duration-200"
                      >
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-pink-400 to-red-500 flex items-center justify-center text-white font-bold">
                          {person.age || 40}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-gray-900">
                            {person.name}
                          </p>
                          <p className="text-xs text-gray-600">{person.info}</p>
                        </div>
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            person.type === "student"
                              ? "border-blue-500 text-blue-700"
                              : "border-green-500 text-green-700"
                          }`}
                        >
                          {person.type}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Cake className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                      <p className="text-sm">No birthdays today</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Calendar */}
            <Card className="border-gray-200 col-span-2 lg:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-700" />
                  Calendar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 h-full">
                <div className="flex items-center justify-center p-2 bg-linear-to-br from-red-50 to-gray-50 rounded-lg border border-red-100 h-full">
                  <CalendarComponent
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
