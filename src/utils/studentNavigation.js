import { Bell, BookAlertIcon, CheckCheck, Coins, Home, List, Pen } from "lucide-react";

export const studentMenuItems = [
  // DASHBOARD
  {
    title: "Profile",
    icon: Home,
    subItems: [],
  },
  // ATTENDANCE
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [{ title: "See Attendance", url: "/student/attendance" }],
  },
  // TASKS
  {
    title: "Tasks",
    icon: BookAlertIcon,
    subItems: [{ title: "See Tasks", url: "/student/tasks" }],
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
    subItems: [
      { title: "View Fees", url: "/student/fees" },
    ],
  },
  // SCHEDULES
  {
    title: "Calendar",
    icon: List,
    subItems: [
      { title: "View Calendar", url: "/student/calendar" },
    ],
  },
  // NOTICES
  {
    title: "Notices",
    icon: Bell,
    subItems: [{ title: "View Notices", url: "/student/notices" }],
  },
  // SETTINGS
  // {
  //   title: "Settings",
  //   icon: Settings,
  //   subItems: [
  //     { title: "Profile", url: "/student/profile" },
  //   ],
  // },
];
