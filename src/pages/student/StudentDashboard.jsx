import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  Calendar,
  CheckCheck,
  ClipboardList,
  Compass,
  GraduationCap,
  IndianRupee,
  Mail,
  Phone,
  Settings,
  User,
  UserCheck,
} from "lucide-react";
import { STUDENT_PATH, getImageUrl } from "@/utils/constants";
import LoadingComponent from "@/components/common/LoadingComponent";
import PortalDashboardHeader from "@/components/common/PortalDashboardHeader";
import { hasCompletedDashboardTour, startDashboardTour } from "@/utils/dashboardTour";
import { getStudentProfile } from "@/services/student.service";
import { getStudentExaminations } from "@/services/examination.service";
import { getStudentNotices } from "@/services/notice.service";
import { getStudentTasks } from "@/services/task.service";
import { getStudentQuizzes } from "@/services/quiz.service";
import { calculateStudentFeeBreakdown } from "@/utils/feeCalculator";
import { formatDisplayDate, formatInr, getSectionLabel } from "@/utils/profileFormatters";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [exams, setExams] = useState([]);
  const [notices, setNotices] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const tourRef = useRef(null);

  useEffect(() => {
    if (loading || !student || hasCompletedDashboardTour("STUDENT")) {
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      tourRef.current?.destroy();
      tourRef.current = startDashboardTour({ role: "STUDENT" });
    }, 500);

    return () => {
      window.clearTimeout(timerId);
      tourRef.current?.destroy();
      tourRef.current = null;
    };
  }, [loading, student]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    setLoading(true);
    try {
      const [studentRes, examsRes, noticesRes, tasksRes, quizzesRes] =
        await Promise.allSettled([
          getStudentProfile(),
          getStudentExaminations(),
          getStudentNotices(),
          getStudentTasks(),
          getStudentQuizzes(),
        ]);

      if (studentRes.status === "fulfilled" && studentRes.value) {
        setStudent(studentRes.value);
      }
      if (examsRes.status === "fulfilled" && Array.isArray(examsRes.value)) {
        setExams(examsRes.value);
      }
      if (noticesRes.status === "fulfilled" && Array.isArray(noticesRes.value)) {
        setNotices(noticesRes.value);
      }
      if (tasksRes.status === "fulfilled" && Array.isArray(tasksRes.value)) {
        setTasks(tasksRes.value);
      }
      if (quizzesRes.status === "fulfilled" && Array.isArray(quizzesRes.value)) {
        setQuizzes(quizzesRes.value);
      }
    } catch (error) {
      console.error("Error fetching student dashboard data:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <LoadingComponent />;
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border border-[var(--color-border)]">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-[var(--color-primary)] mx-auto mb-3" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Dashboard Unavailable
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Could not load your student dashboard details.
            </p>
            <Button variant="primary" onClick={fetchDashboardData}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const summary = student.profileSummary || {};
  const attendance = summary.attendance || {};
  const fees = summary.fees || {};
  const subjects = summary.subjects || [];
  const recentResults = summary.recentResults || [];
  const sectionLabel = getSectionLabel(student.section);
  const className = student.studentClass?.className || "Class";
  const classTeacherName = student.studentClass?.attendee?.name;
  const { netAmount: monthlyNetFee } = calculateStudentFeeBreakdown(student);

  const upcomingExams = exams.filter((exam) => {
    const endDate = new Date(exam.endDate || exam.startDate);
    endDate.setHours(23, 59, 59, 999);
    return !Number.isNaN(endDate.getTime()) && endDate >= new Date();
  });

  const liveQuizzes = quizzes.filter((q) => q.isPublished !== false && !q.submissionStatus);

  const initials = (student.name || "ST")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const statCards = [
    {
      label: "Attendance Rate",
      value: `${attendance.ratePercent ?? 0}%`,
      sub: `${attendance.present ?? 0}/${attendance.totalDays ?? 0} present days`,
      icon: UserCheck,
      iconBg: "bg-emerald-50 text-emerald-700",
      to: "/student/attendance",
    },
    {
      label: "Fee Balance",
      value:
        (fees.pendingAmount ?? 0) > 0
          ? formatInr(fees.pendingAmount)
          : "All Paid",
      sub: `Monthly Net: ${formatInr(monthlyNetFee)}`,
      icon: IndianRupee,
      iconBg:
        (fees.pendingAmount ?? 0) > 0
          ? "bg-red-50 text-[var(--color-primary)]"
          : "bg-emerald-50 text-emerald-700",
      to: "/student/fees",
    },
    {
      label: "Classroom Quizzes",
      value: quizzes.length,
      sub: `${subjects.length} subjects • ${liveQuizzes.length} available`,
      icon: ClipboardList,
      iconBg: "bg-violet-50 text-violet-700",
      to: "/student/classroom/quizzes",
    },
    {
      label: "Homework & Exams",
      value: `${tasks.length} / ${upcomingExams.length}`,
      sub: `${tasks.length} task(s) • ${upcomingExams.length} upcoming exam(s)`,
      icon: BookOpen,
      iconBg: "bg-blue-50 text-blue-700",
      to: "/student/classroom/tasks",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <PortalDashboardHeader role="student" school={student.school} />

        {/* Welcome Card */}
        <Card
          data-tour="student-welcome"
          className="border border-[var(--color-border)] bg-white shadow-sm overflow-hidden p-0"
        >
          <div className="h-2 bg-[var(--color-primary)]" />
          <CardContent className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-gray-200 bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center font-bold text-xl shrink-0">
                {student.studentImage ? (
                  <img
                    src={getImageUrl(student.studentImage, STUDENT_PATH)}
                    alt={student.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Welcome back, {student.name}
                  </h1>
                  <Badge
                    variant="outline"
                    className="bg-red-50 text-[var(--color-primary)] border-red-200 text-xs"
                  >
                    {className}
                    {sectionLabel ? ` (${sectionLabel})` : ""}
                  </Badge>
                </div>

                <p className="text-xs sm:text-sm text-gray-600">
                  Adm No:{" "}
                  <span className="font-mono font-semibold text-gray-800">
                    {student.admissionNumber || student.username}
                  </span>
                  {student.rollNo ? ` • Roll No: ${student.rollNo}` : ""}
                  {classTeacherName ? ` • Class Teacher: ${classTeacherName}` : ""}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/student/calendar")}
              >
                <Calendar className="h-4 w-4" />
                Timetable & Calendar
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate("/student/classroom")}
              >
                <BookOpen className="h-4 w-4" />
                Open Classroom
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Student KPI Cards */}
        <div
          data-tour="student-stats"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.label}
                onClick={() => navigate(stat.to)}
                className="cursor-pointer border border-[var(--color-border)] bg-white hover:border-[var(--color-primary)]/40 hover:shadow-md transition-all p-0 rounded-xl"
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

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Column: Info & Quick Actions */}
          <div className="space-y-5">
            <Card
              data-tour="student-info"
              className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl"
            >
              <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <User className="h-4 w-4 text-[var(--color-primary)]" />
                  Student & Guardian Info
                </CardTitle>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate("/student/settings/profile")}
                  className="h-7 text-xs gap-1"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Profile
                </Button>
              </CardHeader>
              <CardContent className="p-5 space-y-3 text-sm">
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                  <span className="truncate">{student.email || "Not specified"}</span>
                </div>
                <div className="flex items-center gap-2.5 text-gray-700">
                  <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                  <span>{student.phone || "Not specified"}</span>
                </div>
                {student.guardian?.name && (
                  <div className="pt-2 border-t border-gray-100 space-y-1 text-xs text-gray-600">
                    <p className="font-semibold text-gray-900">
                      Guardian: {student.guardian.name}
                    </p>
                    <p>
                      {student.guardian.relation || "Guardian"} •{" "}
                      {student.guardian.phone || "No phone"}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card
              data-tour="student-quick-actions"
              className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl"
            >
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-sm font-bold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4 grid grid-cols-2 gap-2">
                {[
                  { label: "Classroom", url: "/student/classroom", Icon: BookOpen },
                  { label: "Attendance", url: "/student/attendance", Icon: CheckCheck },
                  { label: "Fees & Pay", url: "/student/fees", Icon: IndianRupee },
                  { label: "Results", url: "/student/results", Icon: Award },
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

          {/* Right Column: Subjects, Exam Results, Upcoming Exams & Notices */}
          <div className="lg:col-span-2 space-y-5">
            {/* Enrolled Class Subjects */}
            <Card className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl">
              <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[var(--color-primary)]" />
                  My Class Subjects ({subjects.length})
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/student/classroom")}
                  className="h-7 text-xs gap-1"
                >
                  Open Classroom <ArrowRight className="h-3 w-3" />
                </Button>
              </CardHeader>
              <CardContent className="p-4">
                {subjects.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {subjects.map((sub) => (
                      <div
                        key={sub._id}
                        onClick={() => navigate(`/student/classroom/subject/${sub._id}`)}
                        className="cursor-pointer p-3.5 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-[var(--color-primary)]/40 transition-colors flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-gray-900 truncate">
                            {sub.subjectName}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            Teacher: {sub.attendee?.name || "Assigned Faculty"}
                          </p>
                        </div>
                        {sub.subjectCode && (
                          <Badge variant="outline" className="font-mono text-xs bg-white shrink-0">
                            {sub.subjectCode}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-6">
                    No subjects enrolled for your class yet.
                  </p>
                )}
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Examinations & Results */}
              <Card className="border border-[var(--color-border)] bg-white shadow-xs p-0 rounded-xl">
                <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                  <CardTitle className="text-sm font-bold flex items-center gap-2">
                    <Award className="h-4 w-4 text-[var(--color-primary)]" />
                    Exams & Results
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/student/examinations")}
                    className="h-7 text-xs gap-1"
                  >
                    View <ArrowRight className="h-3 w-3" />
                  </Button>
                </CardHeader>
                <CardContent className="p-4 space-y-2.5">
                  {recentResults.length > 0 ? (
                    recentResults.slice(0, 3).map((res) => (
                      <div
                        key={res._id}
                        className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-semibold text-gray-900">{res.examName}</p>
                          <p className="text-gray-500">
                            Score: {res.totalObtainedMarks ?? 0}/{res.totalMaxMarks ?? 0}
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-white font-semibold">
                          {res.percentage !== undefined ? `${res.percentage}%` : res.overallGrade || "Result"}
                        </Badge>
                      </div>
                    ))
                  ) : upcomingExams.length > 0 ? (
                    upcomingExams.slice(0, 3).map((ex) => (
                      <div
                        key={ex._id}
                        className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 flex items-center justify-between text-xs"
                      >
                        <p className="font-semibold text-gray-900">{ex.examName}</p>
                        <Badge variant="outline" className="bg-white">
                          {formatDisplayDate(ex.startDate)}
                        </Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500 text-center py-6">
                      No recent exam updates.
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
                    onClick={() => navigate("/student/notices")}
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
                      No notices available.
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
          tourRef.current = startDashboardTour({ role: "STUDENT", force: true });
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
