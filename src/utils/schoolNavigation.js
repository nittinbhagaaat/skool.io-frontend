import {
  Bell,
  Book,
  CardSim,
  CheckCheck,
  CopySlash,
  Group,
  Home,
  LampDesk,
  List,
  Pen,
  PersonStanding,
  Settings,
  TrendingUp,
  User,
} from "lucide-react";

export const schoolMenuItems = [
  {
    title: "Dashboard",
    icon: Home,
    subItems: [],
  },

  {
    title: "Front Desk",
    icon: LampDesk,
    subItems: [
      { title: "Dashboard", url: "/school/front-desk" },
      { title: "Admission", url: "/school/front-desk/admission" },
    ],
  },
  {
    title: "Human Resource",
    icon: PersonStanding,
    subItems: [
      { title: "Dashboard", url: "/school/hr" },
      { title: "Recruit Teacher", url: "/school/hr/recruit" },
    ],
  },

  {
    title: "User Management",
    icon: User,
    subItems: [
      { title: "Student", url: "/school/students" },
      { title: "Teacher", url: "/school/teachers" },
      { title: "Operator", url: "/school/operators" },
    ],
  },
  {
    title: "Classes",
    icon: Group,
    subItems: [{ title: "List Classes", url: "/school/classes" }],
  },
  {
    title: "Subjects",
    icon: Book,
    subItems: [
      { title: "List Subjects", url: "/school/subjects" },
      // { title: "Date sheet", url: "/school/subjects" },
      // { title: "Results", url: "/school/subjects" },
    ],
  },
  {
    title: "Examination",
    icon: Pen,
    subItems: [
      { title: "Manage Examinations", url: "/school/examinations" },
      // { title: "Date sheet", url: "/school/examination/notifications" },
      // { title: "Results", url: "/school/examination/notifications" },
    ],
  },
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [
      { title: "Student Attendance", url: "/school/attendance/student" },
      { title: "Teacher Attendance", url: "/school/attendance/teacher" },
    ],
  },
  {
    title: "Schedule",
    icon: List,
    subItems: [{ title: "Current Schedule", url: "/school/schedule" }],
  },
  {
    title: "Fees Management",
    icon: CardSim,
    subItems: [{ title: "Manage Fees", url: "/school/fees" }],
  },
  {
    title: "Payroll",
    icon: CopySlash,
    subItems: [
      { title: "Manage Payroll", url: "/school/payroll" },
      { title: "Manage Salaries", url: "/school/payroll/salaries" },
    ],
  },
  {
    title: "Notices",
    icon: Bell,
    subItems: [{ title: "List Notices", url: "/school/notices" }],
  },
  {
    title: "Promotions",
    icon: TrendingUp,
    subItems: [{ title: "Promote Students", url: "/school/promotions" }],
  },
  {
    title: "Settings",
    icon: Settings,
    subItems: [
      { title: "Profile", url: "/school/profile" },
      { title: "Contact for Query", url: "/school/profile/query" },
    ],
  },
];
