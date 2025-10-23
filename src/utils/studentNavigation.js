import { Bell, BookAlertIcon, CheckCheck, Home, List, Pen, Settings } from "lucide-react";

export const studentMenuItems = [
  {
    title: "Dashboard",
    icon: Home,
    subItems: [],
  },
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [{ title: "See Attendance", url: "/student/attendance" }],
  },
  {
    title: "Tasks",
    icon: BookAlertIcon,
    subItems: [{ title: "See Tasks", url: "/student/tasks" }],
  },
  {
    title: "Examination",
    icon: Pen,
    subItems: [
      { title: "View Examinations", url: "/student/examinations" },
      // { title: "Date sheet", url: "/student/examination/notifications" },
      // { title: "Results", url: "/student/examination/notifications" },
    ],
  },
  {
    title: "Schedule",
    icon: List,
    subItems: [
      { title: "View Schedule", url: "/student/schedule" },
    ],
  },
  {
    title: "Notices",
    icon: Bell,
    subItems: [{ title: "View Notices", url: "/student/notices" }],
  },
  {
    title: "Settings",
    icon: Settings,
    subItems: [
      { title: "Profile", url: "/student/profile" },
      // { title: "Account", url: "/student/settings/account" },
    ],
  },
];
