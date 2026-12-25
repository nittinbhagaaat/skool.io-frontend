const SEGMENT_LABELS = {
  school: "Dashboard",
  teacher: "Dashboard",
  student: "Dashboard",
  admin: "Super Admin",
  frontdesk: "Front Desk",
  admission: "Student Admission",
  "edit-student": "Edit Student",
  "add-bulk-students": "Bulk Students",
  visitors: "Visitors",
  enquiry: "Enquiries",
  "website-contacts": "Website Contacts",
  hr: "HR",
  recruit: "Teacher Recruitment",
  "edit-teacher": "Edit Teacher",
  "add-bulk-teachers": "Bulk Teachers",
  classroom: "Classroom",
  operator: "Operator",
  subject: "Subject",
  quiz: "Quiz",
  tasks: "Student Tasks",
  quizzes: "Quizzes",
  submissions: "Submissions",
  create: "Create",
  leave: "Leave Management",
  accounts: "Accounts",
  payroll: "Payroll",
  salaries: "Salaries",
  fees: "Fees",
  income: "Income",
  expense: "Expenses",
  attendance: "Attendance",
  "self-attendance": "Self Attendance",
  "mark-attendance": "Mark & Edit Attendance",
  "see-attendance": "View Attendance",
  "user-management": "User Management",
  students: "Students",
  "students-status": "Students",
  teachers: "Teachers",
  "teachers-status": "Teachers",
  operators: "Operators",
  academics: "Academics",
  sessions: "Sessions",
  classes: "Classes",
  sections: "Sections",
  subjects: "Subjects",
  examinations: "Examinations",
  "create-datesheet": "Create Datesheet",
  "view-datesheet": "View Datesheet",
  datesheets: "Datesheets",
  promotions: "Promotions",
  notices: "Notices",
  timetable: "Timetable",
  schedules: "Create Schedule",
  "view-schedules": "View Schedules",
  periods: "Create Periods",
  "view-periods": "View Periods",
  calendar: "Calendar",
  results: "Results",
  "create-result": "Create Result",
  "see-result": "View Result",
  "view-result": "View Result",
  performance: "Performance",
  transport: "Transport",
  vehicles: "Vehicles",
  routes: "Routes",
  certificates: "Certificates",
  "transfer-certificate": "Transfer Certificate",
  "bonafide-certificate": "Bonafide Certificate",
  "id-cards": "ID Cards",
  designer: "ID Card Designer",
  reports: "Reports",
  settings: "Settings",
  "school-page": "School Page CMS",
  theme: "Theme Settings",
  rfid: "RFID Settings",
  profile: "Profile",
  query: "Support & Query",
  payments: "Payments",
  "my-tasks": "My Tasks",
  homework: "Homework",
  assignment: "Assignments",
  schools: "Schools",
  add: "Add School",
  edit: "Edit School",
  details: "Details",
  status: "Status",
  logs: "Activity Logs",
};

// Routes that have an actual page/index element in App.jsx (safe to render as <Link>)
const NAVIGABLE_PATHS = new Set([
  "/",
  "/school",
  "/school/frontdesk",
  "/school/frontdesk/admission",
  "/school/frontdesk/add-bulk-students",
  "/school/frontdesk/visitors",
  "/school/frontdesk/enquiry",
  "/school/frontdesk/website-contacts",
  "/school/hr",
  "/school/hr/recruit",
  "/school/hr/add-bulk-teachers",
  "/school/hr/tasks",
  "/school/hr/leave",
  "/school/accounts",
  "/school/accounts/payroll",
  "/school/accounts/salaries",
  "/school/accounts/fees",
  "/school/accounts/fees/create",
  "/school/accounts/income",
  "/school/accounts/expense",
  "/school/attendance/student",
  "/school/attendance/teacher",
  "/school/user-management/students",
  "/school/user-management/students-status",
  "/school/user-management/teachers",
  "/school/user-management/teachers-status",
  "/school/user-management/operators",
  "/school/user-management/operators/logs",
  "/school/students",
  "/school/teachers",
  "/school/academics/sessions",
  "/school/academics/classes",
  "/school/academics/sections",
  "/school/academics/subjects",
  "/school/academics/examinations",
  "/school/academics/examinations/create-datesheet",
  "/school/academics/examinations/view-datesheet",
  "/school/academics/promotions",
  "/school/academics/notices",
  "/school/timetable/schedules",
  "/school/timetable/view-schedules",
  "/school/timetable/periods",
  "/school/timetable/view-periods",
  "/school/timetable/calendar",
  "/school/results",
  "/school/results/create-result",
  "/school/results/view-result",
  "/school/results/performance",
  "/school/transport",
  "/school/transport/vehicles",
  "/school/transport/routes",
  "/school/certificates",
  "/school/certificates/transfer-certificate",
  "/school/certificates/bonafide-certificate",
  "/school/id-cards",
  "/school/id-cards/designer",
  "/school/id-cards/students",
  "/school/id-cards/teachers",
  "/school/reports",
  "/school/reports/students",
  "/school/reports/teachers",
  "/school/reports/accounts",
  "/school/reports/fees",
  "/school/reports/payroll",
  "/school/reports/attendance",
  "/school/reports/transport",
  "/school/settings/school-page",
  "/school/settings/theme",
  "/school/settings/rfid",
  "/school/settings/profile",
  "/school/settings/query",
  "/teacher",
  "/teacher/attendance",
  "/teacher/attendance/self-attendance",
  "/teacher/attendance/mark-attendance",
  "/teacher/attendance/see-attendance",
  "/teacher/academics",
  "/teacher/academics/tasks",
  "/teacher/academics/my-tasks",
  "/teacher/academics/quizzes",
  "/teacher/academics/quizzes/create",
  "/teacher/examinations",
  "/teacher/examinations/datesheets",
  "/teacher/examinations/results/create-result",
  "/teacher/examinations/results/see-result",
  "/teacher/examinations/results/performance",
  "/teacher/calendar",
  "/teacher/payroll",
  "/teacher/notices",
  "/teacher/leave",
  "/teacher/settings/profile",
  "/student",
  "/student/settings/profile",
  "/student/attendance",
  "/student/leave",
  "/student/classroom",
  "/student/classroom/quizzes",
  "/student/classroom/tasks",
  "/student/examinations",
  "/student/results",
  "/student/results/performance",
  "/student/fees",
  "/student/calendar",
  "/student/notices",
  "/admin",
  "/admin/schools/add",
]);

const isObjectIdLike = (segment) => /^[0-9a-fA-F]{24}$/.test(segment);

const formatFallbackLabel = (segment) => {
  if (!segment) return "";
  return segment
    .split("-")
    .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ""))
    .join(" ");
};

const getSegmentLabel = (segment, prevSegment, rootSegment) => {
  if (segment === "create" && prevSegment === "fees") {
    return "Fee & Discount Structure";
  }
  if (rootSegment === "admin" && isObjectIdLike(segment)) {
    return "School Details";
  }
  if (SEGMENT_LABELS[segment]) {
    return SEGMENT_LABELS[segment];
  }
  if (isObjectIdLike(segment)) {
    return null;
  }
  return formatFallbackLabel(segment);
};

export function buildBreadcrumbs(pathname = "/", { title, items } = {}) {
  if (Array.isArray(items) && items.length > 0) {
    return items.map((item, idx) => ({
      ...item,
      isCurrent: idx === items.length - 1,
    }));
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return [{ label: title || "Home", to: "/", isCurrent: true, isHome: true }];
  }

  const rootSegment = segments[0];
  const crumbs = [];

  segments.forEach((seg, index) => {
    const pathUpToHere = `/${segments.slice(0, index + 1).join("/")}`;
    const prevSeg = index > 0 ? segments[index - 1] : "";
    const isLast = index === segments.length - 1;

    // Skip non-descriptive raw ObjectId segments if they are followed by another action like "edit"
    if (isObjectIdLike(seg) && !isLast && rootSegment !== "admin") {
      return;
    }

    // For /admin/schools/:id/edit, link intermediate /admin/schools/:id to School Details
    const isAdminSchoolDetailsIntermediate =
      rootSegment === "admin" &&
      prevSeg === "schools" &&
      isObjectIdLike(seg) &&
      !isLast;

    let label = getSegmentLabel(seg, prevSeg, rootSegment);
    if (isLast && title && title.trim()) {
      label = title.trim();
    }
    if (!label) {
      if (isLast) {
        label = title?.trim() || "Details";
      } else {
        return;
      }
    }

    const mappedSchoolPath = pathUpToHere.startsWith("/teacher/operator/")
      ? `/school/${pathUpToHere.slice("/teacher/operator/".length)}`
      : null;

    const canNavigate =
      !isLast &&
      (NAVIGABLE_PATHS.has(pathUpToHere) ||
        Boolean(mappedSchoolPath && NAVIGABLE_PATHS.has(mappedSchoolPath)) ||
        isAdminSchoolDetailsIntermediate);

    crumbs.push({
      label,
      to: canNavigate ? pathUpToHere : null,
      isCurrent: isLast,
      isHome: index === 0,
    });
  });

  // Avoid duplicate adjacent label (e.g., if title matches root crumb)
  if (
    crumbs.length > 1 &&
    crumbs[crumbs.length - 1].label === crumbs[crumbs.length - 2].label
  ) {
    crumbs.pop();
    crumbs[crumbs.length - 1].isCurrent = true;
    crumbs[crumbs.length - 1].to = null;
  }

  return crumbs;
}
