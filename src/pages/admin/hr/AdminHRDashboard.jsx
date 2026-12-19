import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Briefcase,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  GraduationCap,
  IndianRupee,
  RefreshCw,
  UserCheck,
  UserPlus,
  Users,
  XCircle,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePermissions } from "@/hooks/usePermissions";
import { getAdminAllLeaves, reviewLeave } from "@/services/leave.service";
import { getAllPayrolls } from "@/services/payroll.service";
import { getAllSalaries } from "@/services/salary.service";
import { getTeachersWithQuery } from "@/services/teacher.service";
import { getAllTeacherTasks } from "@/services/teacherTask.service";
import { colors } from "@/theme";

const LEAVE_COLORS = colors.leaveStatus;

const QUICK_ACTIONS = [
  {
    title: "Recruit Teacher",
    description: "Add new faculty profile",
    url: "/school/hr/recruit",
    icon: UserPlus,
    accent: "bg-red-50 text-red-700 border-red-100",
    requiresAdd: true,
  },
  {
    title: "Bulk Upload Teachers",
    description: "Import via Excel sheet",
    url: "/school/hr/add-bulk-teachers",
    icon: FileSpreadsheet,
    accent: "bg-blue-50 text-blue-700 border-blue-100",
    requiresAdd: true,
  },
  {
    title: "Assign Tasks",
    description: "Delegate & track staff work",
    url: "/school/hr/tasks",
    icon: ClipboardList,
    accent: "bg-amber-50 text-amber-700 border-amber-100",
  },
  {
    title: "Leave & Half-Day",
    description: "Review all leave applications",
    url: "/school/hr/leave",
    icon: CalendarDays,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
];

export default function AdminHRDashboard() {
  const navigate = useNavigate();
  const { canAdd, canEdit } = usePermissions("hr");
  const { canRead: canReadAccounts } = usePermissions("accounts");
  const { canRead: canReadTeachers } = usePermissions("teachers");

  const [teachers, setTeachers] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [reviewingLeaveId, setReviewingLeaveId] = useState(null);

  const fetchDashboardData = useCallback(
    async ({ silent = false } = {}) => {
      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      try {
        const requests = [
          canReadTeachers ? getTeachersWithQuery() : Promise.resolve([]),
          getAdminAllLeaves(),
          getAllTeacherTasks(),
          canReadAccounts ? getAllPayrolls() : Promise.resolve([]),
          canReadAccounts ? getAllSalaries() : Promise.resolve([]),
        ];

        const [
          teachersRes,
          leavesRes,
          tasksRes,
          payrollsRes,
          salariesRes,
        ] = await Promise.allSettled(requests);

        setTeachers(
          teachersRes.status === "fulfilled" && Array.isArray(teachersRes.value)
            ? teachersRes.value
            : []
        );
        setLeaves(
          leavesRes.status === "fulfilled" && Array.isArray(leavesRes.value)
            ? leavesRes.value
            : []
        );
        setTasks(
          tasksRes.status === "fulfilled" && Array.isArray(tasksRes.value)
            ? tasksRes.value
            : []
        );
        setPayrolls(
          payrollsRes.status === "fulfilled" && Array.isArray(payrollsRes.value)
            ? payrollsRes.value
            : []
        );
        setSalaries(
          salariesRes.status === "fulfilled" && Array.isArray(salariesRes.value)
            ? salariesRes.value
            : []
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [canReadAccounts, canReadTeachers]
  );

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleQuickLeaveAction = async (leaveId, status) => {
    try {
      setReviewingLeaveId(leaveId);
      const updated = await reviewLeave(leaveId, { status });
      if (updated) {
        setLeaves((prev) =>
          prev.map((l) => (l._id === leaveId ? { ...l, status } : l))
        );
      }
    } finally {
      setReviewingLeaveId(null);
    }
  };

  const stats = useMemo(() => {
    const activeTeachers = teachers.filter(
      (t) => !t.status || t.status === "active"
    ).length;

    const avgExperience =
      teachers.length > 0
        ? (
            teachers.reduce((sum, t) => sum + (Number(t.experience) || 0), 0) /
            teachers.length
          ).toFixed(1)
        : "0.0";

    const pendingLeaves = leaves.filter((l) => l.status === "pending");
    const pendingTeacherLeaves = pendingLeaves.filter(
      (l) => l.applicantType === "teacher"
    ).length;
    const approvedLeaves = leaves.filter((l) => l.status === "approved").length;
    const rejectedLeaves = leaves.filter((l) => l.status === "rejected").length;

    const completedTasks = tasks.filter(
      (t) => String(t.status || "").toLowerCase() === "completed"
    ).length;
    const pendingTasks = tasks.length - completedTasks;

    const pendingPayrollAmount = payrolls
      .filter((p) => !p.isPaid && p.status !== "paid")
      .reduce((sum, p) => sum + (Number(p.amount) || 0), 0);

    return {
      totalTeachers: teachers.length,
      activeTeachers,
      avgExperience,
      pendingLeaves,
      pendingLeavesCount: pendingLeaves.length,
      pendingTeacherLeaves,
      approvedLeaves,
      rejectedLeaves,
      totalTasks: tasks.length,
      completedTasks,
      pendingTasks,
      salaryTemplatesCount: salaries.length,
      pendingPayrollAmount,
    };
  }, [teachers, leaves, tasks, payrolls, salaries]);

  const leavePieData = useMemo(
    () =>
      [
        {
          name: "Pending",
          value: stats.pendingLeavesCount,
          color: LEAVE_COLORS.pending,
        },
        {
          name: "Approved",
          value: stats.approvedLeaves,
          color: LEAVE_COLORS.approved,
        },
        {
          name: "Rejected",
          value: stats.rejectedLeaves,
          color: LEAVE_COLORS.rejected,
        },
      ].filter((item) => item.value > 0),
    [stats]
  );

  const experienceBuckets = useMemo(() => {
    const buckets = [
      { range: "0–2 yrs", count: 0 },
      { range: "3–5 yrs", count: 0 },
      { range: "6–10 yrs", count: 0 },
      { range: "10+ yrs", count: 0 },
    ];
    teachers.forEach((t) => {
      const yrs = Number(t.experience) || 0;
      if (yrs <= 2) buckets[0].count += 1;
      else if (yrs <= 5) buckets[1].count += 1;
      else if (yrs <= 10) buckets[2].count += 1;
      else buckets[3].count += 1;
    });
    return buckets;
  }, [teachers]);

  const recentTeachers = useMemo(
    () =>
      [...teachers]
        .sort(
          (a, b) =>
            new Date(b.createdAt || b.joiningDate || 0) -
            new Date(a.createdAt || a.joiningDate || 0)
        )
        .slice(0, 5),
    [teachers]
  );

  const recentTasks = useMemo(
    () =>
      [...tasks]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 5),
    [tasks]
  );

  const visibleActions = QUICK_ACTIONS.filter(
    (action) => !action.requiresAdd || canAdd
  );

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title="HR Dashboard"
          description="Monitor faculty strength, pending leaves, staff tasks, and HR operations"
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={() => fetchDashboardData({ silent: true })}
              disabled={refreshing}
              className="border-gray-200 bg-white hover:bg-gray-50"
            >
              <RefreshCw
                className={`h-4 w-4 mr-1.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>,
            ...(canAdd
              ? [
                  <Button
                    key="recruit"
                    size="sm"
                    onClick={() => navigate("/school/hr/recruit")}
                    className="bg-red-700 hover:bg-red-800 text-white"
                  >
                    <UserPlus className="h-4 w-4 mr-1.5" />
                    Recruit Teacher
                  </Button>,
                ]
              : []),
          ]}
        />

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.url}
                type="button"
                onClick={() => navigate(action.url)}
                className="group bg-white border border-gray-200/80 hover:border-red-200 rounded-xl p-4 text-left shadow-2xs hover:shadow-md transition-all flex items-center gap-3.5 cursor-pointer"
              >
                <div
                  className={`h-11 w-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${action.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 group-hover:text-red-700 transition-colors truncate">
                    {action.title}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-red-50 text-red-700">
                  <Users className="h-5 w-5" />
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
                  {stats.activeTeachers} Active
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500">Total Faculty</p>
              <h3 className="text-2xl font-bold text-gray-900 mt-0.5">
                {stats.totalTeachers}
              </h3>
              <p className="text-[11px] text-gray-500 mt-1">
                Avg experience: {stats.avgExperience} yrs
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-amber-50 text-amber-700">
                  <Clock className="h-5 w-5" />
                </div>
                <Badge className="bg-amber-50 text-amber-700 border-amber-200">
                  {stats.pendingTeacherLeaves} Staff
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500">
                Pending Leave Requests
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mt-0.5">
                {stats.pendingLeavesCount}
              </h3>
              <p className="text-[11px] text-gray-500 mt-1">
                {stats.approvedLeaves} approved • {stats.rejectedLeaves} rejected
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-blue-50 text-blue-700">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <Badge className="bg-blue-50 text-blue-700 border-blue-200">
                  {stats.pendingTasks} Open
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500">
                Assigned Staff Tasks
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mt-0.5">
                {stats.totalTasks}
              </h3>
              <p className="text-[11px] text-gray-500 mt-1">
                {stats.completedTasks} completed
              </p>
            </CardContent>
          </Card>

          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 rounded-lg bg-purple-50 text-purple-700">
                  {canReadAccounts ? (
                    <IndianRupee className="h-5 w-5" />
                  ) : (
                    <Briefcase className="h-5 w-5" />
                  )}
                </div>
                <Badge className="bg-purple-50 text-purple-700 border-purple-200">
                  {canReadAccounts
                    ? `${stats.salaryTemplatesCount} Grades`
                    : "Faculty"}
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500">
                {canReadAccounts
                  ? "Pending Payroll Dues"
                  : "Experienced Staff (6+ yrs)"}
              </p>
              <h3 className="text-2xl font-bold text-gray-900 mt-0.5">
                {canReadAccounts
                  ? `₹${stats.pendingPayrollAmount.toLocaleString("en-IN")}`
                  : experienceBuckets[2].count + experienceBuckets[3].count}
              </h3>
              <p className="text-[11px] text-gray-500 mt-1">
                {canReadAccounts
                  ? `${payrolls.length} total payroll records`
                  : "Senior educators on staff"}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardHeader className="border-b border-gray-100 py-4 px-5">
              <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-red-700" />
                Faculty Experience Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              {teachers.length === 0 ? (
                <div className="h-56 flex flex-col items-center justify-center text-gray-400 text-sm">
                  <GraduationCap className="h-10 w-10 mb-2 text-gray-300" />
                  No faculty data available yet
                </div>
              ) : (
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={experienceBuckets}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="range" tick={{ fontSize: 12 }} />
                      <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Bar
                        dataKey="count"
                        name="Teachers"
                        fill={colors.chart.seriesPrimary}
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardHeader className="border-b border-gray-100 py-4 px-5">
              <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-red-700" />
                Leave Applications Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              {leavePieData.length === 0 ? (
                <div className="h-56 flex flex-col items-center justify-center text-gray-400 text-sm">
                  <CalendarDays className="h-10 w-10 mb-2 text-gray-300" />
                  No leave requests recorded yet
                </div>
              ) : (
                <div className="h-56 flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full sm:w-1/2 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={leavePieData}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={75}
                          paddingAngle={3}
                        >
                          {leavePieData.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="w-full sm:w-1/2 space-y-2.5">
                    {leavePieData.map((entry) => (
                      <div
                        key={entry.name}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 border border-gray-100"
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: entry.color }}
                          />
                          <span className="text-xs font-semibold text-gray-700">
                            {entry.name}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-gray-900">
                          {entry.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Pending Leaves & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Leaves Queue */}
          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardHeader className="border-b border-gray-100 py-4 px-5 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-600" />
                Pending Leave Approvals ({stats.pendingLeavesCount})
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/school/hr/leave")}
                className="text-xs text-red-700 hover:bg-red-50"
              >
                View All
              </Button>
            </CardHeader>
            <CardContent className="p-5">
              {stats.pendingLeaves.length === 0 ? (
                <div className="py-8 text-center text-sm text-gray-500">
                  All caught up — no pending leave requests.
                </div>
              ) : (
                <div className="space-y-3">
                  {stats.pendingLeaves.slice(0, 5).map((leave) => {
                    const applicantName =
                      leave.applicantType === "teacher"
                        ? leave.applicantTeacher?.name || "Teacher"
                        : leave.applicantStudent?.name || "Student";
                    return (
                      <div
                        key={leave._id}
                        className="p-3 rounded-xl border border-gray-200/80 bg-gray-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-gray-900 truncate">
                              {applicantName}
                            </p>
                            <Badge
                              variant="outline"
                              className="text-[10px] capitalize bg-white"
                            >
                              {leave.applicantType}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 truncate mt-0.5">
                            {leave.subject}
                          </p>
                        </div>
                        {canEdit && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={reviewingLeaveId === leave._id}
                              onClick={() =>
                                handleQuickLeaveAction(leave._id, "approved")
                              }
                              className="h-7 px-2.5 text-xs border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={reviewingLeaveId === leave._id}
                              onClick={() =>
                                handleQuickLeaveAction(leave._id, "rejected")
                              }
                              className="h-7 px-2.5 text-xs border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <XCircle className="h-3.5 w-3.5 mr-1" />
                              Reject
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Faculty & Staff Tasks */}
          <Card className="border-gray-200/80 shadow-2xs bg-white p-0">
            <CardHeader className="border-b border-gray-100 py-4 px-5 flex flex-row items-center justify-between">
              <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-red-700" />
                Recent Faculty & Staff Tasks
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/school/user-management/teachers")}
                className="text-xs text-red-700 hover:bg-red-50"
              >
                All Teachers
              </Button>
            </CardHeader>
            <CardContent className="p-5 space-y-5">
              {/* Recent Teachers */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2.5">
                  Faculty Directory ({stats.totalTeachers})
                </p>
                {recentTeachers.length === 0 ? (
                  <p className="text-xs text-gray-500">
                    No teachers onboarded yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {recentTeachers.map((teacher) => (
                      <button
                        key={teacher._id}
                        type="button"
                        onClick={() =>
                          navigate(
                            `/school/user-management/teachers/profile/${teacher._id}`
                          )
                        }
                        className="w-full flex items-center justify-between p-2.5 rounded-lg border border-gray-100 hover:border-red-200 hover:bg-red-50/30 transition-colors text-left"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {teacher.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {teacher.qualification || "Faculty"} •{" "}
                            {teacher.experience || 0} yrs exp
                          </p>
                        </div>
                        <Badge
                          className={
                            teacher.status === "inactive"
                              ? "bg-gray-100 text-gray-700"
                              : "bg-emerald-50 text-emerald-700"
                          }
                        >
                          {teacher.status || "active"}
                        </Badge>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Recent Tasks */}
              <div className="pt-3 border-t border-gray-100">
                <div className="flex items-center justify-between mb-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Recent Staff Tasks ({stats.totalTasks})
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/school/hr/tasks")}
                    className="h-6 px-2 text-xs text-red-700 hover:bg-red-50"
                  >
                    Manage
                  </Button>
                </div>
                {recentTasks.length === 0 ? (
                  <p className="text-xs text-gray-500">
                    No staff tasks assigned yet.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {recentTasks.map((task) => (
                      <div
                        key={task._id}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 border border-gray-100 gap-2"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">
                            {task.description}
                          </p>
                          <p className="text-[11px] text-gray-500 truncate">
                            Assigned to: {task.teacher?.name || "Staff"}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className="text-[10px] capitalize bg-white shrink-0"
                        >
                          {task.status || "pending"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
