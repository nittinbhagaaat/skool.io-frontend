import {
  Car,
  CheckCheck,
  CreditCard,
  Dock,
  GraduationCap,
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
  UsersRound,
} from "lucide-react";

export const schoolMenuItems = [
  // DASHBOARD
  {
    title: "Dashboard",
    icon: Home,
    subItems: [],
  },
  // FRONTDESK
  {
    title: "Front Desk",
    icon: LampDesk,
    subItems: [
      { title: "Dashboard", url: "/school/frontdesk" },
      { title: "Admission", url: "/school/frontdesk/admission" },
      {
        title: "Add Bulk Students",
        url: "/school/frontdesk/add-bulk-students",
      },
      { title: "Visitors", url: "/school/frontdesk/visitors" },
      { title: "Enquiry", url: "/school/frontdesk/enquiry" },
    ],
  },
  // HUMAN RESOURCE
  {
    title: "Human Resource",
    icon: PersonStanding,
    subItems: [
      { title: "Recruit Teacher", url: "/school/hr/recruit" },
      { title: "Add Bulk Teachers", url: "/school/hr/add-bulk-teachers" },
      { title: "Assign Task", url: "/school/hr/tasks" },
    ],
  },
  // ACCOUNTS
  {
    title: "Accounts",
    icon: HandCoins,
    subItems: [
      { title: "Dashboard", url: "/school/accounts" },
      { title: "Manage income", url: "/school/accounts/income" },
      { title: "Manage expense", url: "/school/accounts/expense" },
      { title: "Manage fees", url: "/school/accounts/fees" },
      { title: "Manage payrolls", url: "/school/accounts/payroll" },
    ],
  },
  // USER MANAGEMENT
  {
    title: "User Management",
    icon: User,
    subItems: [
      { title: "Student", url: "/school/user-management/students" },
      { title: "Teacher", url: "/school/user-management/teachers" },
      { title: "Operator", url: "/school/user-management/operators" },
    ],
  },
  // ACADEMICS
  {
    title: "Academics",
    icon: School2,
    subItems: [
      { title: "Manage Sessions", url: "/school/academics/sessions" },
      { title: "Manage Classes", url: "/school/academics/classes" },
      { title: "Manage Sections", url: "/school/academics/sections" },
      { title: "Manage Subjects", url: "/school/academics/subjects" },
      { title: "Manage Examinations", url: "/school/academics/examinations" },
      { title: "Promotions", url: "/school/academics/promotions" },
      { title: "Notices", url: "/school/academics/notices" },
    ],
  },
  // STUDENTS
  {
    title: "Students",
    icon: GraduationCap,
    subItems: [
      { title: "Active Students", url: "/school/students/active" },
      { title: "Inactive Students", url: "/school/students/inactive" },
      { title: "Withdrawn Students", url: "/school/students/withdrawn" },
      { title: "Passout Students", url: "/school/students/passout" },
      { title: "Transferred Students", url: "/school/students/transferred" },
    ],
  },
  // TEACHERS
  {
    title: "Teachers",
    icon: UsersRound,
    subItems: [
      { title: "Active Teachers", url: "/school/teachers/active" },
      { title: "Inactive Teachers", url: "/school/teachers/inactive" },
    ],
  },
  // ATTENDANCE
  {
    title: "Attendance",
    icon: CheckCheck,
    subItems: [
      { title: "Student Attendance", url: "/school/attendance/student" },
      // { title: "Teacher Attendance", url: "/school/attendance/teacher" },
    ],
  },
  // TIME TABLE
  {
    title: "Time Table",
    icon: List,
    subItems: [
      { title: "Schedules", url: "/school/timetable/schedules" },
      { title: "Periods", url: "/school/timetable/periods" },
      { title: "Calendar", url: "/school/timetable/calendar" },
    ],
  },
  // RESULTS
  {
    title: "Results",
    icon: TicketPercentIcon,
    subItems: [
      { title: "Create Result", url: "/school/results/create-result" },
      { title: "View and Edit Result", url: "/school/results/view-result" },
      { title: "Student Performance", url: "/school/results/performance" },
    ],
  },
  // TRANSPORT
  {
    title: "Transport",
    icon: Car,
    subItems: [{ title: "List Transports", url: "/school/transport" }],
  },
  // CERTIFICATES
  {
    title: "Certificates",
    icon: CreditCard,
    subItems: [
      {
        title: "Transfer Certificate",
        url: "/school/certificates/transfer-certificate",
      },
      {
        title: "Bonafide Certificate",
        url: "/school/certificates/bonafide-certificate",
      },
    ],
  },
  // ID CARDS
  {
    title: "Id Cards",
    icon: IdCardLanyardIcon,
    subItems: [
      {
        title: "Generate Student Ids",
        url: "/school/id-cards/students",
      },
      {
        title: "Generate Teacher Ids",
        url: "/school/id-cards/teachers",
      },
    ],
  },
  // REPORTS
  {
    title: "Reports",
    icon: Dock,
    subItems: [
      // { title: "Coming soon", url: "/school/reports" },
      { title: "Students Report", url: "/school/reports/students" },
      { title: "Teachers Report", url: "/school/reports/teachers" },
      { title: "Accounts Report", url: "/school/reports/accounts" },
      { title: "Fees Report", url: "/school/reports/fees" },
      { title: "Payroll Report", url: "/school/reports/payroll" },
      { title: "Attendance Report", url: "/school/reports/attendance" },
      { title: "Transport Report", url: "/school/reports/transport" },
    ],
  },
  // SETTINGS
  {
    title: "Settings",
    icon: Settings,
    subItems: [
      // { title: "Payments", url: "/school/settings/payments" },
      { title: "Profile", url: "/school/settings/profile" },
      { title: "Contact for Query", url: "/school/settings/query" },
    ],
  },
];
