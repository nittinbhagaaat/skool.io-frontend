import {
  BadgeSwissFranc,
  Bell,
  Book,
  CheckCheck,
  Coins,
  Home,
  List,
  Pen,
  TicketPercentIcon,
  Calendar,
  ClipboardList,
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
      { title: "Mark Attendance", url: "/teacher/attendance/mark-attendance" },
      { title: "Edit Attendance", url: "/teacher/attendance/edit-attendance" },
      { title: "See Attendance", url: "/teacher/attendance/see-attendance" },
    ],
  },
  {
    title: "Student tasks",
    icon: Book,
    subItems: [
      { title: "Upload Homework", url: "/teacher/tasks/homework" },
      { title: "Upload Assignment", url: "/teacher/tasks/assignment" },
    ],
  },
  {
    title: "Quizzes",
    icon: ClipboardList,
    subItems: [
      { title: "Manage Quizzes", url: "/teacher/quizzes" },
      { title: "Create Quiz", url: "/teacher/quizzes/create" },
    ],
  },
  {
    title: "My tasks",
    icon: BadgeSwissFranc,
    subItems: [
      { title: "List Tasks", url: "/teacher/my-tasks" },
    ],
  },
  {
    title: "Examination",
    icon: Pen,
    subItems: [
      { title: "See Examinations", url: "/teacher/examinations" },
    ],
  },
  {
    title: "Results",
    icon: TicketPercentIcon,
    subItems: [
      { title: "Create Result", url: "/teacher/results/create-result" },
      { title: "See and Edit Result", url: "/teacher/results/see-result" },
      { title: "Student Performance", url: "/teacher/results/performance" },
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
