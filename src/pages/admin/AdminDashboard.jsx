import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Users,
  UserPlus,
  GraduationCap,
  BookOpen,
  TrendingUp,
  TrendingDown,
  Plus,
  Eye,
  FileText,
  Settings,
  Calendar,
  DollarSign,
  Activity,
  Clock,
  AlertCircle,
  CheckCircle,
  SearchSlashIcon,
  IndianRupee,
  Cake,
  Bus,
  Award,
  Target,
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { getSchool } from "@/services/school.service";
import { useEffect, useState } from "react";
import AdminEditSession from "@/components/admin/dashboard/AdminEditSession";
import AdminCreateSession from "@/components/admin/dashboard/AdminCreateSession";
import AdminViewSession from "@/components/admin/dashboard/AdminViewSession";
import { getAllSessions, updateSession } from "@/services/session.service";

export function AdminDashboard() {
  const [school, setSchool] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState(new Date());

  // Dummy data for birthdays (use backend data if available)
  const todayBirthdays = school?.birthdays || [
    {
      id: 1,
      name: "Rahul Sharma",
      class: "Class 10-A",
      type: "student",
      age: 16,
    },
    {
      id: 2,
      name: "Priya Singh",
      class: "Class 8-B",
      type: "student",
      age: 14,
    },
    {
      id: 3,
      name: "Dr. Amit Kumar",
      department: "Mathematics",
      type: "teacher",
      age: 35,
    },
  ];

  async function fetchSessions() {
    setLoading(true);
    let fetchedSessions = await getAllSessions();
    console.log("Sessions", fetchedSessions);
    if (fetchedSessions) {
      setSessions(fetchedSessions);
    }
    setLoading(false);
  }

  // Quick Actions Data
  const quickActions = [
    {
      title: "Add Student",
      description: "Register new student",
      icon: UserPlus,
      color: "bg-red-700 hover:bg-red-800",
      action: "add-student",
    },
    {
      title: "Create Class",
      description: "Setup new class",
      icon: Plus,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "create-class",
    },
    {
      title: "Schedule Event",
      description: "Add to calendar",
      icon: Calendar,
      color: "bg-red-600 hover:bg-red-700",
      action: "schedule-event",
    },
    {
      title: "Generate Report",
      description: "Create reports",
      icon: FileText,
      color: "bg-gray-600 hover:bg-gray-700",
      action: "generate-report",
    },
    {
      title: "Manage Fees",
      description: "Payment handling",
      icon: IndianRupee,
      color: "bg-red-700 hover:bg-red-800",
      action: "manage-fees",
    },
    {
      title: "Session",
      description: "Create/Update session",
      icon: SearchSlashIcon,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "view-analytics",
    },
  ];

  // Recent Activities
  const recentActivities = school?.recentActivities || [
    {
      id: 1,
      title: "New student registration",
      description: "John Doe registered for Grade 10",
      time: "2 hours ago",
      icon: UserPlus,
      type: "success",
    },
    {
      id: 2,
      title: "Fee payment received",
      description: "Payment of ₹5000 from Alice Smith",
      time: "4 hours ago",
      icon: DollarSign,
      type: "success",
    },
    {
      id: 3,
      title: "Teacher leave request",
      description: "Ms. Johnson requested leave",
      time: "6 hours ago",
      icon: Clock,
      type: "warning",
    },
    {
      id: 4,
      title: "System maintenance",
      description: "Scheduled maintenance completed",
      time: "1 day ago",
      icon: Settings,
      type: "info",
    },
  ];

  const handleQuickAction = (action) => {
    console.log(`Executing action: ${action}`);
    // Implement your action handlers here
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case "success":
        return CheckCircle;
      case "warning":
        return AlertCircle;
      case "info":
        return Activity;
      default:
        return Activity;
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case "success":
        return "text-green-600";
      case "warning":
        return "text-yellow-600";
      case "info":
        return "text-blue-600";
      default:
        return "text-gray-600";
    }
  };

  const totalUsers = school?.stats?.totalUsers || 0;
  const userData = [
    {
      name: "Students",
      value: school?.stats?.totalStudents || 450,
      color: "#2563eb",
      icon: BookOpen,
      percentage: school?.stats?.totalUsers
        ? (
            (school?.stats?.totalStudents / (school?.stats?.totalUsers - 1)) *
            100
          ).toFixed(2)
        : "85.50",
    },
    {
      name: "Teachers",
      value: school?.stats?.totalTeachers || 75,
      color: "#dc2626",
      icon: GraduationCap,
      percentage: school?.stats?.totalUsers
        ? (
            (school?.stats?.totalTeachers / (school?.stats?.totalUsers - 1)) *
            100
          ).toFixed(2)
        : "14.50",
    },
  ];

  async function getSchoolData() {
    let school = await getSchool();
    setSchool(school);
    console.log(school);
  }

  async function handleEditSession(session) {
    try {
      let isUpdated = await updateSession({ session });
      if (isUpdated) {
        getSchoolData();
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getSchoolData();
  }, []);

  // Stats Data
  const statsData = [
    {
      title: "Total Students",
      value: school?.stats?.totalStudents || 450,
      change: "+12%",
      changeType: "increase",
      icon: Users,
      description: "Active students",
      progress: 85,
    },
    {
      title: "Total Teachers",
      value: school?.stats?.totalTeachers || 75,
      change: "+5%",
      changeType: "increase",
      icon: GraduationCap,
      description: "Faculty members",
      progress: 92,
    },
    {
      title: "Active Classes",
      value: school?.stats?.totalClasses || 24,
      change: "+8%",
      changeType: "increase",
      icon: BookOpen,
      description: "Running classes",
      progress: 78,
    },
    {
      title: "Monthly Revenue",
      value: school?.stats?.monthlyRevenue || "₹4.2L",
      change: "+15%",
      changeType: "increase",
      icon: DollarSign,
      description: "This month",
      progress: 75,
    },
    {
      title: "Transport Routes",
      value: school?.stats?.transportRoutes || 12,
      change: "+3%",
      changeType: "increase",
      icon: Bus,
      description: "Active routes",
      progress: 88,
    },
    {
      title: "Avg Attendance",
      value: school?.stats?.avgAttendance || "100000000%",
      change: "+9999999992%",
      changeType: "increase",
      icon: Target,
      description: "This week",
      progress: 94,
    },
  ];

  return (
    <div className="flex-1 min-h-screen bg-gray-50 overflow-x-hidden">
      <div className="w-full h-full">
        <div className="px-6 py-4 md:py-6 lg:py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Dashboard
                </h1>
                <p className="text-gray-600 mt-1">
                  Welcome back! Here's what's happening at your school.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="border-red-700 text-red-700 flex-1"
                >
                  Session:{" "}
                  <span className="font-bold">
                    {school?.session || "2025-2026"}
                  </span>
                  <AdminEditSession
                    sessions={sessions}
                    loading={loading}
                    session={school?.session}
                    handleEditSession={handleEditSession}
                  />
                </Badge>
                <div className="flex items-center flex-1 gap-2">
                  <AdminCreateSession fetchSessions={fetchSessions} />
                  <AdminViewSession
                    fetchSessions={fetchSessions}
                    sessions={sessions}
                    loading={loading}
                  />
                </div>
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
                const TrendIcon =
                  stat.changeType === "increase" ? TrendingUp : TrendingDown;

                return (
                  <Card
                    key={index}
                    className="hover:shadow-lg transition-shadow duration-200 border-gray-200"
                  >
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-gray-600">
                        {stat.title}
                      </CardTitle>
                      <Icon className="h-5 w-5 text-red-700" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-gray-900 mb-2">
                        {stat.value}
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                        <div className="flex items-center">
                          <TrendIcon
                            className={`h-3 w-3 mr-1 ${
                              stat.changeType === "increase"
                                ? "text-green-500"
                                : "text-red-500"
                            }`}
                          />
                          <span
                            className={
                              stat.changeType === "increase"
                                ? "text-green-500"
                                : "text-red-500"
                            }
                          >
                            {stat.change}
                          </span>
                          <span className="ml-1">from last month</span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>{stat.description}</span>
                          <span>{stat.progress}%</span>
                        </div>
                        <Progress value={stat.progress} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* User Distribution & Calendar Section - Improved Layout */}
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* User Distribution Chart */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Users className="h-5 w-5 text-gray-600" />
                  User Distribution
                </CardTitle>
                <CardDescription>
                  Total users:{" "}
                  <span className="text-red-600 font-bold">
                    {totalUsers || 526}
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Recharts Pie Chart */}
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
                <div className="grid sm:grid-cols-2 gap-3">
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
                              {item.percentage}% of total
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

            {/* Calendar with Enhanced Design */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-700" />
                  Calendar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Calendar Component */}
                <div className="flex items-center justify-center p-2 bg-gradient-to-br from-red-50 to-gray-50 rounded-lg border border-red-100">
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

          {/* Bottom Section with 4 Cards */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Activities */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Recent Activities</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-700 hover:text-red-800"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View All
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const Icon = activity.icon;
                    const ActivityIcon = getActivityIcon(activity.type);
                    return (
                      <div
                        key={activity.id}
                        className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                      >
                        <div
                          className={`p-2 rounded-full bg-gray-100 ${getActivityColor(
                            activity.type
                          )}`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm text-gray-900">
                            {activity.title}
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            {activity.description}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {activity.time}
                          </p>
                        </div>
                        <ActivityIcon
                          className={`h-4 w-4 ${getActivityColor(
                            activity.type
                          )}`}
                        />
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Today's Birthdays */}
            <Card className="border-gray-200">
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
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-red-500 flex items-center justify-center text-white font-bold">
                          {person.age}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm text-gray-900">
                            {person.name}
                          </p>
                          <p className="text-xs text-gray-600">
                            {person.type === "student"
                              ? person.class
                              : person.department}
                          </p>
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
                <Button className="w-full mt-4 bg-pink-500 hover:bg-pink-600 text-white">
                  <Cake className="h-4 w-4 mr-2" />
                  View All Birthdays
                </Button>
              </CardContent>
            </Card>

            {/* Performance Overview */}
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
                <CardDescription>Key metrics this month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Attendance Rate</span>
                      <span className="font-medium text-gray-900">
                        {school?.performance?.attendance || "94.2%"}
                      </span>
                    </div>
                    <Progress
                      value={
                        parseFloat(
                          school?.performance?.attendance?.replace("%", "")
                        ) || 94
                      }
                      className="h-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Fee Collection</span>
                      <span className="font-medium text-gray-900">
                        {school?.performance?.feeCollection || "87.5%"}
                      </span>
                    </div>
                    <Progress
                      value={
                        parseFloat(
                          school?.performance?.feeCollection?.replace("%", "")
                        ) || 87
                      }
                      className="h-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">
                        Academic Performance
                      </span>
                      <span className="font-medium text-gray-900">
                        {school?.performance?.academic || "91.8%"}
                      </span>
                    </div>
                    <Progress
                      value={
                        parseFloat(
                          school?.performance?.academic?.replace("%", "")
                        ) || 91
                      }
                      className="h-2"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Parent Engagement</span>
                      <span className="font-medium text-gray-900">
                        {school?.performance?.parentEngagement || "78.3%"}
                      </span>
                    </div>
                    <Progress
                      value={
                        parseFloat(
                          school?.performance?.parentEngagement?.replace(
                            "%",
                            ""
                          )
                        ) || 78
                      }
                      className="h-2"
                    />
                  </div>
                </div>

                <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 text-red-700 mr-2" />
                    <span className="text-sm font-medium text-red-700">
                      Overall improvement of 12% this quarter
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
