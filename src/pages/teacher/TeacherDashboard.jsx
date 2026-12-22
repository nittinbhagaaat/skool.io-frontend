import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  Compass,
  CreditCard,
  GraduationCap,
  IndianRupee,
  ListTodo,
  Mail,
  Phone,
  Settings,
  User,
  UserCheck,
} from "lucide-react";
import { getTeacherProfile } from "@/services/teacher.service";
import { getTeacherNotices } from "@/services/notice.service";
import { getTeacherOwnLeaves } from "@/services/leave.service";
import { getTeacherQuizzes } from "@/services/quiz.service";
import { getMyTasks } from "@/services/teacherTask.service";
import { TEACHER_PATH, getImageUrl } from "@/utils/constants";
import LoadingComponent from "@/components/common/LoadingComponent";
import PortalDashboardHeader from "@/components/common/PortalDashboardHeader";
import { hasCompletedDashboardTour, startDashboardTour } from "@/utils/dashboardTour";
import { formatDisplayDate, formatInr, getSectionLabel } from "@/utils/profileFormatters";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function getPeriodLiveStatus(startTime, endTime, isToday) {
  if (!isToday || !startTime || !endTime) return "Scheduled";
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(
    now.getMinutes()
  ).padStart(2, "0")}`;
  if (hhmm > endTime) return "Completed";
  if (hhmm >= startTime && hhmm <= endTime) return "In Progress";
  return "Upcoming";
}

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [notices, setNotices] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [myTasks, setMyTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const tourRef = useRef(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    if (loading || !teacher || hasCompletedDashboardTour("TEACHER")) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      tourRef.current?.destroy();
      tourRef.current = startDashboardTour({ role: "TEACHER" });
    }, 500);

    return () => {
      window.clearTimeout(timerId);
      tourRef.current?.destroy();
      tourRef.current = null;
    };
  }, [loading, teacher]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [profileRes, noticesRes, leavesRes, quizzesRes, tasksRes] =
        await Promise.allSettled([
          getTeacherProfile(),
          getTeacherNotices(),
          getTeacherOwnLeaves(),
          getTeacherQuizzes(),
          getMyTasks(),
        ]);

      if (profileRes.status === "fulfilled" && profileRes.value) {
        setTeacher(profileRes.value);
      }
      if (noticesRes.status === "fulfilled" && Array.isArray(noticesRes.value)) {
        setNotices(noticesRes.value);
      }
      if (leavesRes.status === "fulfilled" && Array.isArray(leavesRes.value)) {
        setLeaves(leavesRes.value);
      }
      if (quizzesRes.status === "fulfilled" && Array.isArray(quizzesRes.value)) {
        setQuizzes(quizzesRes.value);
      }
      if (tasksRes.status === "fulfilled" && Array.isArray(tasksRes.value)) {
        setMyTasks(tasksRes.value);
      }
    } catch (error) {
      console.error("Error loading teacher dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const todayName = WEEKDAYS[new Date().getDay()];
  const summary = teacher?.profileSummary || {};
  const weeklySchedule = summary.weeklySchedule || [];

  const todaySchedule = useMemo(
    () => weeklySchedule.filter((p) => p.day === todayName),
    [weeklySchedule, todayName]
  );

  const displayedSchedule =
    todaySchedule.length > 0 ? todaySchedule : weeklySchedule.slice(0, 6);
  const showingToday = todaySchedule.length > 0;

  if (loading) {
    return <LoadingComponent />;
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border border-[var(--color-border)]">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-[var(--color-primary)] mx-auto mb-3" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Dashboard Unavailable
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Could not load your faculty dashboard details.
            </p>
            <Button variant="primary" onClick={fetchDashboardData}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const attendance = summary.attendance || {};
  const payroll = summary.payroll || {};
  const classTeacherOf = summary.classTeacherOf || [];
  const assignedSubjects = summary.assignedSubjects || [];
  const pendingTasks = myTasks.filter((t) => t.status !== "completed");
  const pendingLeavesCount = leaves.filter((l) => l.status === "pending").length;

  const initials = (teacher.name || "T")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const statCards = [
    {
      label: "Subjects & Periods",
      value: teacher.totalSubjects ?? assignedSubjects.length,
      sub: `${summary.periodsCount ?? weeklySchedule.length} period(s) / week`,
      icon: BookOpen,
      iconBg: "bg-blue-50 text-blue-700",
      to: "/teacher/calendar",
    },
    {
      label: "My Attendance",
      value: `${attendance.ratePercent ?? 0}%`,
      sub: `${attendance.present ?? 0}/${attendance.totalMarked ?? 0} marked days`,
      icon: UserCheck,
      iconBg: "bg-emerald-50 text-emerald-700",
      to: "/teacher/attendance/self-attendance",
    },
    {
      label: "Quizzes & Tasks",
      value: `${quizzes.length} / ${pendingTasks.length}`,
      sub: `${quizzes.length} quiz(zes) • ${pendingTasks.length} pending task(s)`,
      icon: ClipboardList,
      iconBg: "bg-violet-50 text-violet-700",
      to: "/teacher/academics/quizzes",
    },
    {
      label: "Payroll & Leaves",
      value: formatInr(payroll.latestAmount ?? teacher.salary),
      sub: `${pendingLeavesCount} pending leave(s) • ${
        payroll.latestStatus ? `Pay: ${payroll.latestStatus}` : "Monthly base"
      }`,
      icon: IndianRupee,
      iconBg: "bg-amber-50 text-amber-700",
      to: "/teacher/payroll",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <PortalDashboardHeader role="teacher" school={summary.school} />

        {/* Welcome Hero Card */}
        <Card
          data-tour="teacher-welcome"
          className="border border-[var(--color-border)] bg-white shadow-sm overflow-hidden p-0"
        >
          <div className="h-2 bg-[var(--color-primary)]" />
          <CardContent className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-gray-200 bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center font-bold text-xl shrink-0">
                {teacher.teacherImage ? (
                  <img
                    src={getImageUrl(teacher.teacherImage, TEACHER_PATH)}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Welcome back, {teacher.name}
                  </h1>
                  <Badge
                    variant="outline"
                    className="bg-gray-50 text-gray-700 font-mono text-xs"
                  >
                    <CreditCard className="h-3 w-3 mr-1 text-[var(--color-primary)]" />
                    {teacher.rfidCardId ? `RFID: ${teacher.rfidCardId}` : "RFID Unassigned"}
                  </Badge>
                </div>

                <p className="text-xs sm:text-sm text-gray-600">
                  {teacher.designation || teacher.qualification || "Faculty Member"} • ID:{" "}
                  <span className="font-mono font-semibold text-gray-800">
                    {teacher.username}
                  </span>
                </p>

                {classTeacherOf.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {classTeacherOf.map((cls) => {
                      const sec = getSectionLabel(cls.section);
                      return (
                        <Badge
                          key={cls._id}
                          variant="outline"
                          className="bg-red-50 text-[var(--color-primary)] border-red-200 text-xs"
                        >
                          Class Teacher: {cls.className}
                          {sec ? ` (${sec})` : ""}
                        </Badge>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/teacher/attendance/self-attendance")}
              >
                <UserCheck className="h-4 w-4" />
                My Attendance
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate("/teacher/attendance/mark-attendance")}
              >
                <CheckCheck className="h-4 w-4" />
                Mark Student Attendance
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Real Faculty KPI Strip */}
        <div
          data-tour="teacher-stats"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.label}
                onClick={() => navigate(stat.to)}
                className="cursor-pointer border border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]/40 hover:shadow-md transition-all p-0 rounded-xl group"
              >
                <CardContent className="p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-extrabold text-gray-900 mt-1">
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-500 mt-1 truncate">
                      {stat.sub}
                    </p>
                  </div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Workspace Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Rail: Profile Card & Shortcuts */}
          <div data-tour="teacher-profile-card" className="space-y-5">
            <Card className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl">
              <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <User className="h-4 w-4 text-[var(--color-primary)]" />
                  Faculty Summary
                </CardTitle>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate("/teacher/settings/profile")}
                  className="h-7 text-xs gap-1"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Profile
                </Button>
              </CardHeader>
              <CardContent className="p-5 space-y-3 text-sm">
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                  <span className="truncate">{teacher.email || "Not specified"}</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                  <span>{teacher.phone || "Not specified"}</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Award className="h-4 w-4 text-gray-400 shrink-0" />
                  <span>
                    {teacher.qualification || "N/A"} • {teacher.experience || 0} yrs exp
                  </span>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                    Assigned Subjects ({assignedSubjects.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {assignedSubjects.length > 0 ? (
                      assignedSubjects.map((sub) => (
                        <Badge
                          key={sub._id}
                          variant="outline"
                          className="bg-gray-50 text-gray-800 text-xs"
                        >
                          {sub.subjectName}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-gray-500">
                        No subjects assigned yet
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl">
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-sm font-bold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4 grid grid-cols-2 gap-2">
                {[
                  { label: "Student Tasks", url: "/teacher/academics/tasks", Icon: BookOpen },
                  { label: "Manage Quizzes", url: "/teacher/academics/quizzes", Icon: ClipboardList },
                  { label: "Examinations", url: "/teacher/examinations", Icon: GraduationCap },
                  { label: "Apply Leave", url: "/teacher/leave", Icon: Calendar },
                ].map(({ label, url, Icon }) => (
                  <Button
                    key={url}
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(url)}
                    className="h-10 justify-start gap-2 text-xs"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
                    <span className="truncate">{label}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Rail: Today's Schedule + Pending Tasks & Notices */}
          <div className="lg:col-span-2 space-y-5">
            <Card
              data-tour="teacher-schedule"
              className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl"
            >
              <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Clock className="h-4 w-4 text-[var(--color-primary)]" />
                    {showingToday
                      ? `Today's Classes (${todayName})`
                      : "Weekly Teaching Timetable"}
                  </CardTitle>
                  <CardDescription className="text-xs mt-0.5">
                    {showingToday
                      ? `${todaySchedule.length} period(s) scheduled today`
                      : weeklySchedule.length > 0
                      ? `No classes scheduled on ${todayName} — showing weekly slots`
                      : "Your class timetable slots"}
                  </CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate("/teacher/calendar")}
                  className="h-8 text-xs gap-1"
                >
                  Full Calendar <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </CardHeader>
              <CardContent className="p-5 space-y-2.5">
                {displayedSchedule.length > 0 ? (
                  displayedSchedule.map((slot) => {
                    const liveStatus = getPeriodLiveStatus(
                      slot.startTime,
                      slot.endTime,
                      showingToday
                    );
                    return (
                      <div
                        key={slot._id}
                        className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/60 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-gray-900 truncate">
                            {slot.subject?.subjectName || "Subject"}{" "}
                            <span className="font-normal text-gray-500">
                              — {slot.class?.className || "Class"}
                            </span>
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {slot.day} • {slot.startTime} – {slot.endTime}
                          </p>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            liveStatus === "In Progress"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : liveStatus === "Completed"
                              ? "bg-gray-100 text-gray-600"
                              : "bg-white text-[var(--color-primary)] border-red-200"
                          }
                        >
                          {liveStatus}
                        </Badge>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-gray-500 text-center py-8 border border-dashed rounded-xl">
                    No timetable slots assigned yet.
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Assigned Tasks */}
              <Card className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl">
                <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <ListTodo className="h-4 w-4 text-[var(--color-primary)]" />
                    My Assigned Tasks ({pendingTasks.length})
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/teacher/academics/my-tasks")}
                    className="h-7 text-xs gap-1"
                  >
                    Open <ArrowRight className="h-3 w-3" />
                  </Button>
                </CardHeader>
                <CardContent className="p-4 space-y-2.5">
                  {myTasks.length > 0 ? (
                    myTasks.slice(0, 4).map((task) => (
                      <div
                        key={task._id}
                        className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate">
                            {task.title || task.description || "Assigned Task"}
                          </p>
                          {task.dueDate && (
                            <p className="text-gray-500">
                              Due {formatDisplayDate(task.dueDate)}
                            </p>
                          )}
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            task.status === "completed"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }
                        >
                          {task.status === "completed" ? (
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                          ) : null}
                          {task.status || "pending"}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500 text-center py-6">
                      No tasks assigned by admin.
                    </p>
                  )}
                </CardContent>
              </Card>

              {/* School Notices */}
              <Card className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl">
                <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[var(--color-primary)]" />
                    Latest Notices ({notices.length})
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/teacher/notices")}
                    className="h-7 text-xs gap-1"
                  >
                    All Notices <ArrowRight className="h-3 w-3" />
                  </Button>
                </CardHeader>
                <CardContent className="p-4 space-y-2.5">
                  {notices.length > 0 ? (
                    notices.slice(0, 4).map((notice) => (
                      <div
                        key={notice._id}
                        className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 space-y-1 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-gray-900 truncate">
                            {notice.title}
                          </p>
                          <Badge variant="outline" className="text-[10px] capitalize bg-white shrink-0">
                            {notice.priority || "normal"}
                          </Badge>
                        </div>
                        <p className="text-gray-500">
                          {formatDisplayDate(notice.createdAt || notice.updatedAt)}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500 text-center py-6">
                      No school notices right now.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          tourRef.current?.destroy();
          tourRef.current = startDashboardTour({ role: "TEACHER", force: true });
        }}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2"
        title="Replay Dashboard Tour"
      >
        <Compass className="h-4 w-4" />
        <span>Take Tour</span>
      </button>
    </div>
  );
}
