import {
  BadgeSwissFranc,
  Bell,
  Book,
  CheckCheck,
  Coins,
  Home,
  List,
  Pen,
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
