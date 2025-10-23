import {
  Bell,
  Book,
  CheckCheck,
  Group,
  Home,
  List,
  Pen,
  Settings,
  User,
} from "lucide-react";

export const teacherMenuItems = [
  {
    title: "Dashboard",
    icon: Home,
    subItems: [],
  },
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [
      { title: "Self Attendance", url: "/teacher/attendance/self-attendance" },
      { title: "Mark Attendance", url: "/teacher/attendance/mark-attendance" },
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
    title: "Examination",
    icon: Pen,
    subItems: [
      { title: "See Examinations", url: "/teacher/examinations" },
    ],
  },
  {
    title: "Schedule",
    icon: List,
    subItems: [{ title: "View Schedule", url: "/teacher/schedule" }],
  },
  {
    title: "Notices",
    icon: Bell,
    subItems: [{ title: "View Notices", url: "/teacher/notices" }],
  },
  {
    title: "Settings",
    icon: Settings,
    subItems: [
      { title: "Profile", url: "/teacher/profile" },
      // { title: "Account", url: "/teacher/settings/account" },
    ],
  },
];
