import {
  Bell,
  BookAlertIcon,
  Calendar,
  CheckCheck,
  Coins,
  Home,
  List,
  Pen,
  Settings,
} from "lucide-react";

export const studentMenuItems = [
  // DASHBOARD
  {
    title: "Dashboard",
    icon: Home,
    subItems: [],
  },
  // ATTENDANCE
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [{ title: "See Attendance", url: "/student/attendance" }],
  },
  // LEAVE
  {
    title: "Leave / Half-Day",
    icon: Calendar,
    subItems: [{ title: "Apply & Status", url: "/student/leave" }],
  },
  // CLASSROOM (Subjects, Quizzes, Homework & Assignments)
  {
    title: "Classroom",
    icon: BookAlertIcon,
    subItems: [
      { title: "All Subjects", url: "/student/classroom" },
      { title: "Quizzes", url: "/student/classroom/quizzes" },
      { title: "Homework & Assignments", url: "/student/classroom/tasks" },
    ],
  },
  // EXAMINATIONS
  {
    title: "Examination",
    icon: Pen,
    subItems: [
      { title: "View Examinations", url: "/student/examinations" },
      { title: "View Results", url: "/student/results" },
      { title: "View Performance", url: "/student/results/performance" },
    ],
  },
  // FEES
  {
    title: "Fees",
    icon: Coins,
    subItems: [{ title: "View Fees", url: "/student/fees" }],
  },
  // SCHEDULES
  {
    title: "Calendar",
    icon: List,
    subItems: [{ title: "View Calendar", url: "/student/calendar" }],
  },
  // NOTICES
  {
    title: "Notices",
    icon: Bell,
    subItems: [{ title: "View Notices", url: "/student/notices" }],
  },
  // SETTINGS
  {
    title: "Settings",
    icon: Settings,
    subItems: [{ title: "Profile", url: "/student/settings/profile" }],
  },
];
