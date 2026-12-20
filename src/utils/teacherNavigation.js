import {
  Bell,
  BookOpen,
  CheckCheck,
  Coins,
  Home,
  List,
  Pen,
  Calendar,
} from "lucide-react";

export const teacherMenuItems = [
  {
    title: "Profile",
    icon: Home,
    subItems: [],
  },
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [
      { title: "Self Attendance", url: "/teacher/attendance/self-attendance" },
      { title: "Mark & Edit Attendance", url: "/teacher/attendance/mark-attendance" },
      { title: "See Attendance", url: "/teacher/attendance/see-attendance" },
    ],
  },
  {
    title: "Academics",
    icon: BookOpen,
    subItems: [
      { title: "Student Tasks", url: "/teacher/academics/tasks" },
      { title: "Manage Quizzes", url: "/teacher/academics/quizzes" },
      { title: "My Tasks", url: "/teacher/academics/my-tasks" },
    ],
  },
  {
    title: "Examinations",
    icon: Pen,
    subItems: [
      { title: "See Examinations", url: "/teacher/examinations" },
      { title: "Create Result", url: "/teacher/examinations/results/create-result" },
      { title: "See and Edit Result", url: "/teacher/examinations/results/see-result" },
      { title: "Student Performance", url: "/teacher/examinations/results/performance" },
    ],
  },
  {
    title: "Payroll",
    icon: Coins,
    subItems: [
      { title: "View Payroll", url: "/teacher/payroll" },
    ],
  },
  {
    title: "Calendar",
    icon: List,
    subItems: [{ title: "View Calendar", url: "/teacher/calendar" }],
  },
  {
    title: "Leave Management",
    icon: Calendar,
    subItems: [{ title: "Leave & Half-Day", url: "/teacher/leave" }],
  },
  {
    title: "Notices",
    icon: Bell,
    subItems: [{ title: "View Notices", url: "/teacher/notices" }],
  },
  // {
  //   title: "Settings",
  //   icon: Settings,
  //   subItems: [
  //     { title: "Profile", url: "/teacher/profile" },
  //   ],
  // },
];
