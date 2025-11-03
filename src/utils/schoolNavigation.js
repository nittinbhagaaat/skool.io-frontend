import {
  Car,
  CheckCheck,
  Dock,
  HandCoins,
  Home,
  IdCardLanyardIcon,
  LampDesk,
  List,
  PersonStanding,
  School2,
  Settings,
  TicketPercentIcon,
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
      { title: "Visitors", url: "/school/front-desk/visitors" },
      { title: "Enquiry", url: "/school/front-desk/enquiry" },
      // { title: "Calls", url: "/school/front-desk/calls" },
      // { title: "Feedback", url: "/school/front-desk/feedback" },
    ],
  },
  {
    title: "Human Resource",
    icon: PersonStanding,
    subItems: [
      { title: "Dashboard", url: "/school/hr" },
      { title: "Recruit Teacher", url: "/school/hr/recruit" },
      { title: "Assign Task", url: "/school/hr/tasks" },
    ],
  },
  {
    title: "Accounts",
    icon: HandCoins,
    subItems: [
      { title: "Manage income", url: "/school/accounts/income" },
      { title: "Manage expense", url: "/school/accounts/expense" },
      { title: "Manage fees", url: "/school/accounts/fees" },
      { title: "Manage payrolls", url: "/school/accounts/payroll" },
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
    title: "Academics",
    icon: School2,
    subItems: [
      { title: "Manage Classes", url: "/school/classes" },
      { title: "Manage Subjects", url: "/school/subjects" },
      { title: "Manage Examinations", url: "/school/examinations" },
      { title: "Promotions", url: "/school/promotions" },
      { title: "Notices", url: "/school/notices" },
    ],
  },
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [
      { title: "Student Attendance", url: "/school/attendance/student" },
      // { title: "Teacher Attendance", url: "/school/attendance/teacher" },
    ],
  },
  {
    title: "Time Table",
    icon: List,
    subItems: [
      { title: "Schedules", url: "/school/timetable/schedules" },
      { title: "Periods", url: "/school/timetable/periods" },
      { title: "Calendar", url: "/school/timetable/calendar" },
    ],
  },
  {
    title: "Results",
    icon: TicketPercentIcon,
    subItems: [
      { title: "Create Result", url: "/school/results/create-result" },
      { title: "View Result", url: "/school/results/view-result" },
    ],
  },
  {
    title: "Transport",
    icon: Car,
    subItems: [{ title: "List Transports", url: "/school/transport" }],
  },
  {
    title: "Certificates",
    icon: IdCardLanyardIcon,
    subItems: [
      {
        title: "Transfer Certificate",
        url: "/school/certificates/transfer-certificate",
      },
      {
        title: "Bonafide Certificate",
        url: "/school/certificates/bonafide-certificate",
      },
      {
        title: "DOB Certificate",
        url: "/school/certificates/dob-certificate",
      },
    ],
  },
  {
    title: "Reports",
    icon: Dock,
    subItems: [
      { title: "Students", url: "/school/reports/students" },
      { title: "Teachers", url: "/school/reports/students" },
      { title: "Fees", url: "/school/reports/fees" },
      { title: "Payroll", url: "/school/reports/payroll" },
    ],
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
