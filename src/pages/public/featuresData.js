// data/featuresData.js
import {
  Users,
  BookOpen,
  Calendar,
  Bus,
  ClipboardCheck,
  Library,
  MessageSquare,
  UserCheck,
  BarChart,
  IndianRupee,
  LayoutDashboard,
  UserCog,
  Briefcase,
  Wallet,
  DollarSign,
  GraduationCap,
  UserSquare,
  Settings,
  Grid3x3,
  FileText,
  Bell,
  CalendarCheck,
  Trophy,
  IdCard,
  FileSpreadsheet,
  ClipboardList,
  CalendarDays,
  FolderOpen,
  CheckSquare,
} from "lucide-react";

export const featuresData = [
  {
    id: "dashboards",
    slug: "dashboards",
    icon: LayoutDashboard,
    title: "Smart Dashboards",
    subtitle: "Centralized Command Center",
    category: "core",
    description:
      "Get a comprehensive view of your entire institution with role-based dashboards. Monitor key metrics, track finance, and access critical information at a glance with interactive visualizations.",
    gradient: "from-slate-500 to-slate-700",
    benefits: [
      {
        title: "Role-Based Views",
        description:
          "Customized dashboards for administrators, teachers and students.",
      },
      {
        title: "Real-Time Data",
        description: "Live updates on attendance, fees, academics, and more.",
      },
      {
        title: "Quick Actions",
        description:
          "Access frequently used functions directly from the dashboard.",
      },
      {
        title: "Visual Analytics",
        description:
          "Charts, graphs, and widgets for easy data interpretation.",
      },
    ],
    keyFeatures: [
      "Admin dashboard",
      "Teacher dashboard",
      "Student dashboard",
      "Real-time metrics",
      "Interactive charts",
      "Quick action buttons",
      "Recent activity feed",
      "Mobile responsive",
      "Export capabilities",
    ],
    useCases: [
      {
        title: "Overview",
        description:
          "Start your day with attendance summary, pending tasks, and important announcements.",
      },
      {
        title: "Performance Monitoring",
        description:
          "Track finances, fee collection, and operational metrics in real-time.",
      },
      {
        title: "Quick Decision Making",
        description:
          "Access critical information instantly for faster, informed decisions.",
      },
    ],
    testimonial: {
      text: "The dashboard gives me everything I need in one place. No more switching between multiple systems!",
      author: "Dr. Anjali Mehta",
      role: "Principal, Global Academy",
      rating: 5,
    },
  },

  {
    id: "teacher-management",
    slug: "teacher-management",
    icon: GraduationCap,
    title: "Teacher Management",
    subtitle: "Faculty Administration System",
    category: "academic",
    description:
      "Comprehensive teacher management system covering profiles, qualifications, subject allocation, workload management, and performance tracking. Empower your teaching staff.",
    gradient: "from-indigo-500 to-indigo-700",
    benefits: [
      {
        title: "Teacher Profiles",
        description:
          "Maintain detailed teacher profiles with qualifications and experience.",
      },
      {
        title: "Subject Allocation",
        description: "Assign subjects to teachers efficiently.",
      },
      {
        title: "Tasks Management",
        description: "Assign specific tasks to teachers with due date..",
      },
      {
        title: "Feedback Tracking",
        description: "Monitor teacher performance and student feedback.",
      },
    ],
    keyFeatures: [
      "Teacher profiles",
      "Qualification management",
      "Subject allocation",
      "Class assignment",
      "Timetable access",
      "Workload tracking",
      "Performance reviews",
      "Salary information",
      "Document storage",
      "Teacher portal",
    ],
    useCases: [
      {
        title: "Subject Allocation",
        description:
          "Assign subjects to teachers based on expertise and availability.",
      },
      {
        title: "Performance Review",
        description:
          "Conduct regular performance reviews with student and peer feedback.",
      },
      {
        title: "Professional Development",
        description:
          "Track training programs and professional development activities.",
      },
    ],
    testimonial: {
      text: "Teacher management is streamlined. Subject allocation and workload tracking saves us hours during planning!",
      author: "Vikram Singh",
      role: "Academic Coordinator, Modern School",
      rating: 5,
    },
  },

  {
    id: "student-management",
    slug: "student-management",
    icon: Users,
    title: "Student Management",
    subtitle: "Complete Student Information System",
    category: "academic",
    description:
      "Manage all aspects of student information from admission to graduation with our comprehensive student management system. Track academic progress, attendance, results, and more in one centralized platform.",
    gradient: "from-blue-500 to-blue-700",
    benefits: [
      {
        title: "Centralized Database",
        description:
          "Store all student information in one secure, easily accessible location.",
      },
      {
        title: "Complete History Tracking",
        description:
          "Track academic, attendance, and results throughout student journey.",
      },
      {
        title: "Easy Search & Filter",
        description:
          "Quickly find student records with powerful search and filtering tools.",
      },
      {
        title: "Automated Updates",
        description:
          "Automatic notifications for important updates and milestones.",
      },
    ],
    keyFeatures: [
      "Student profile management",
      "Admission & enrollment",
      "Academic tracking",
      "Attendance records",
      "Document storage",
      "Parent information",
      "Bulk operations",
      "Advanced reporting",
    ],
    useCases: [
      {
        title: "Admission Process",
        description:
          "Streamline student admissions with online forms, document upload, and automated workflows.",
      },
      {
        title: "Progress Monitoring",
        description:
          "Track student academic progress, attendance patterns, and results over time.",
      },
      {
        title: "Parent Communication",
        description:
          "Keep parents informed with real-time updates on their child's academic status.",
      },
    ],
    testimonial: {
      text: "The student management system has transformed how we handle student records. Everything is now paperless and accessible in seconds!",
      author: "Dr. Priya Sharma",
      role: "Principal, Delhi Public School",
      rating: 5,
    },
  },

  {
    id: "homework-assignment",
    slug: "homework-assignment",
    icon: ClipboardList,
    title: "Homework & Assignment Management",
    subtitle: "Digital Assignment Platform",
    category: "academic",
    description:
      "Manage homework and assignments digitally with online submission, grading, and feedback. Support for attachments, deadlines, and plagiarism checking.",
    gradient: "from-amber-500 to-amber-700",
    benefits: [
      {
        title: "Digital Submission",
        description:
          "Students submit assignments online with file attachments.",
      },
      {
        title: "Auto Reminders",
        description:
          "Automatic reminders for pending assignments before deadlines.",
      },
      {
        title: "Online Grading",
        description: "Grade assignments online with comments and feedback.",
      },
      {
        title: "Plagiarism Check",
        description: "Built-in plagiarism detection for submitted work.",
      },
    ],
    keyFeatures: [
      "Assignment creation",
      "File attachments",
      "Deadline management",
      "Online submission",
      "Status tracking",
      "Grading system",
      "Feedback comments",
      "Plagiarism detection",
      "Resubmission option",
      "Parent visibility",
      "Performance analytics",
      "Archive system",
    ],
    useCases: [
      {
        title: "Daily Homework",
        description:
          "Post daily homework with instructions and submission deadlines.",
      },
      {
        title: "Project Work",
        description:
          "Manage long-term projects with milestone tracking and feedback.",
      },
      {
        title: "Online Assessment",
        description:
          "Create and grade assignments as part of continuous assessment.",
      },
    ],
    testimonial: {
      text: "Homework management is paperless and efficient. Parents can see assignments and help their kids stay on track!",
      author: "Sneha Reddy",
      role: "Teacher, Wisdom Academy",
      rating: 5,
    },
  },

  {
    id: "comprehensive-reports",
    slug: "comprehensive-reports",
    icon: FileSpreadsheet,
    title: "Comprehensive Reports",
    subtitle: "Advanced Reporting & Analytics",
    category: "administrative",
    description:
      "Generate detailed reports for every module with export capabilities in PDF, Excel, and CSV formats. Customizable report templates with scheduled delivery.",
    gradient: "from-emerald-500 to-emerald-700",
    benefits: [
      {
        title: "Report Library",
        description: "Extensive library of pre-built reports for all modules.",
      },
      {
        title: "Custom Reports",
        description:
          "Create custom reports with flexible filters and grouping.",
      },
      {
        title: "Export Options",
        description: "Export reports in PDF, Excel, CSV, and print formats.",
      },
      {
        title: "Scheduled Reports",
        description:
          "Schedule reports to be generated and emailed automatically.",
      },
    ],
    keyFeatures: [
      "Student reports",
      "Academic reports",
      "Financial reports",
      "Attendance reports",
      "Fee reports",
      "Payroll reports",
      "Transport reports",
      "Custom report builder",
      "Export to PDF/Excel",
      "Scheduled delivery",
      "Report templates",
      "Data visualization",
    ],
    useCases: [
      {
        title: "Academic Analysis",
        description:
          "Generate comprehensive academic performance reports by class, section, or student.",
      },
      {
        title: "Financial Reporting",
        description:
          "Create detailed financial reports for management and auditors.",
      },
      {
        title: "Compliance Reports",
        description:
          "Generate statutory reports for government compliance requirements.",
      },
    ],
    testimonial: {
      text: "The reporting system is powerful and flexible. We can generate any report we need in minutes!",
      author: "CA Ramesh Iyer",
      role: "Finance Director, Global School",
      rating: 5,
    },
  },

  {
    id: "certificates-generation",
    slug: "certificates-generation",
    icon: FileText,
    title: "Certificates Generation",
    subtitle: "Digital Certificate Management",
    category: "administrative",
    description:
      "Generate professional certificates for various purposes including transfer, bonafide, character, achievement, and participation. Customizable templates with digital signatures.",
    gradient: "from-lime-500 to-lime-700",
    benefits: [
      {
        title: "Template Library",
        description: "Pre-designed templates for all common certificate types.",
      },
      {
        title: "Custom Design",
        description: "Create custom certificate designs with school branding.",
      },
      {
        title: "Digital Signatures",
        description: "Support for digital signatures and verification codes.",
      },
      {
        title: "Bulk Generation",
        description:
          "Generate certificates in bulk for entire classes or batches.",
      },
    ],
    keyFeatures: [
      "Template designer",
      "Transfer certificates",
      "Bonafide certificates",
      "Character certificates",
      "Achievement certificates",
      "Participation certificates",
      "Custom fields",
      "Digital signatures",
      "QR code verification",
      "Bulk generation",
      "Print management",
      "Certificate tracking",
    ],
    useCases: [
      {
        title: "Student Certificates",
        description: "Generate transfer and bonafide certificates on demand.",
      },
      {
        title: "Achievement Recognition",
        description:
          "Create achievement certificates for academic and extracurricular excellence.",
      },
      {
        title: "Event Participation",
        description:
          "Generate participation certificates for events and competitions.",
      },
    ],
    testimonial: {
      text: "Certificate generation is instant. Parents no longer have to wait days for simple certificates!",
      author: "Lakshmi Narayan",
      role: "Admin Officer, Victory School",
      rating: 5,
    },
  },

  {
    id: "front-desk-management",
    slug: "front-desk-management",
    icon: UserCog,
    title: "Front Desk Management",
    subtitle: "Visitor & Inquiry Management",
    category: "administrative",
    description:
      "Streamline front office operations with visitor management, inquiry tracking, appointment scheduling, and reception desk automation. Create a professional first impression.",
    gradient: "from-amber-500 to-amber-700",
    benefits: [
      {
        title: "Visitor Tracking",
        description:
          "Digital visitor log with photo capture and badge printing.",
      },
      {
        title: "Inquiry Management",
        description:
          "Track admission inquiries from first contact to enrollment.",
      },
      {
        title: "Appointment Scheduler",
        description: "Book and manage appointments with staff and management.",
      },
      {
        title: "Call Log",
        description: "Record and track all incoming and outgoing calls.",
      },
    ],
    keyFeatures: [
      "Visitor registration",
      "Photo capture",
      "Badge printing",
      "Inquiry tracking",
      "Admission follow-ups",
      "Appointment booking",
      "Call log management",
      "Gate pass generation",
      "Complaint registration",
      "Postal dispatch",
      "Reception dashboard",
      "SMS/Email integration",
    ],
    useCases: [
      {
        title: "Visitor Management",
        description:
          "Register visitors, print badges, and notify concerned staff automatically.",
      },
      {
        title: "Admission Inquiries",
        description:
          "Track prospective students from inquiry to admission with follow-up reminders.",
      },
      {
        title: "Appointment Coordination",
        description:
          "Schedule meetings with teachers, principal, or counselors efficiently.",
      },
    ],
    testimonial: {
      text: "Front desk operations are now systematic. We never miss a follow-up and visitors appreciate the professional setup.",
      author: "Priya Sharma",
      role: "Reception Manager, Sunrise School",
      rating: 5,
    },
  },

  {
    id: "human-resource-management",
    slug: "human-resource-management",
    icon: Briefcase,
    title: "Human Resource Management",
    subtitle: "Complete HR Solution",
    category: "administrative",
    description:
      "Comprehensive HR management covering recruitment, onboarding, employee records, performance reviews, training, and exit management. Automate your entire HR workflow.",
    gradient: "from-violet-500 to-violet-700",
    benefits: [
      {
        title: "Employee Database",
        description:
          "Centralized repository for all employee information and documents.",
      },
      {
        title: "Recruitment Pipeline",
        description:
          "Manage job postings, applications, interviews, and hiring decisions.",
      },
      {
        title: "Performance Management",
        description:
          "Conduct appraisals, set goals, and track employee development.",
      },
      {
        title: "Training Management",
        description:
          "Schedule training programs and track employee skill development.",
      },
    ],
    keyFeatures: [
      "Employee profiles",
      "Recruitment management",
      "Onboarding workflows",
      "Document management",
      "Contract management",
      "Performance appraisals",
      "Training & development",
      "Promotion tracking",
      "Disciplinary records",
      "Exit management",
      "Employee self-service",
      "HR analytics",
    ],
    useCases: [
      {
        title: "Hiring Process",
        description:
          "Post jobs, screen candidates, schedule interviews, and onboard new hires seamlessly.",
      },
      {
        title: "Performance Reviews",
        description:
          "Conduct periodic reviews, set KPIs, and track employee growth.",
      },
      {
        title: "Training Programs",
        description:
          "Plan and execute staff training with attendance and feedback tracking.",
      },
    ],
    testimonial: {
      text: "HR processes are completely automated. From hiring to exit, everything is documented and tracked efficiently.",
      author: "Rajesh Kumar",
      role: "HR Head, National Public School",
      rating: 5,
    },
  },

  {
    id: "income-expense-management",
    slug: "income-expense-management",
    icon: Wallet,
    title: "Income & Expense Management",
    subtitle: "Financial Accounting Made Simple",
    category: "finance",
    description:
      "Track all income and expenses with detailed categorization, voucher management, and comprehensive financial reporting. Maintain complete financial transparency.",
    gradient: "from-emerald-500 to-emerald-700",
    benefits: [
      {
        title: "Income Tracking",
        description:
          "Record all income sources including fees, donations, and grants.",
      },
      {
        title: "Expense Management",
        description: "Track expenses by category with approval workflows.",
      },
      {
        title: "Voucher System",
        description:
          "Digital voucher creation and management with audit trail.",
      },
      {
        title: "Financial Reports",
        description:
          "Generate profit & loss, balance sheet, and cash flow statements.",
      },
    ],
    keyFeatures: [
      "Income recording",
      "Expense tracking",
      "Voucher management",
      "Receipt generation",
      "Payment approvals",
      "Category management",
      "Budget allocation",
      "Vendor management",
      "Bank reconciliation",
      "Financial reports",
      "Tax calculations",
      "Audit trail",
    ],
    useCases: [
      {
        title: "Daily Transactions",
        description:
          "Record daily income and expenses with proper categorization and documentation.",
      },
      {
        title: "Budget Monitoring",
        description:
          "Track spending against budgets and receive alerts for overruns.",
      },
      {
        title: "Financial Reporting",
        description:
          "Generate comprehensive financial statements for management and auditors.",
      },
    ],
    testimonial: {
      text: "Financial tracking is transparent and accurate. Month-end closing that took weeks now happens in days!",
      author: "CA Suresh Patel",
      role: "Finance Manager, Wisdom School",
      rating: 5,
    },
  },

  {
    id: "payroll-management",
    slug: "payroll-management",
    icon: DollarSign,
    title: "Payroll Management",
    subtitle: "Automated Salary Processing",
    category: "finance",
    description:
      "Automate salary calculation with support for complex salary structures, deductions, taxes, and statutory compliances. Generate payslips and process payments efficiently.",
    gradient: "from-green-600 to-green-800",
    benefits: [
      {
        title: "Automated Calculation",
        description:
          "Calculate salaries automatically based on attendance and leaves.",
      },
      {
        title: "Salary Components",
        description:
          "Support for allowances, deductions, bonuses, and overtime.",
      },
      {
        title: "Tax Management",
        description:
          "Automatic tax calculation with TDS and IT declaration support.",
      },
      {
        title: "Payslip Generation",
        description: "Generate and email payslips to employees automatically.",
      },
    ],
    keyFeatures: [
      "Salary structure setup",
      "Attendance integration",
      "Allowance management",
      "Deduction management",
      "Tax calculations (TDS)",
      "PF/ESI management",
      "Bonus processing",
      "Overtime calculation",
      "Payslip generation",
      "Bank file generation",
      "Form 16 generation",
      "Payroll reports",
    ],
    useCases: [
      {
        title: "Monthly Payroll",
        description:
          "Process monthly salaries with automatic calculation of all components.",
      },
      {
        title: "Statutory Compliance",
        description:
          "Manage PF, ESI, and tax deductions with compliance reports.",
      },
      {
        title: "Increment Processing",
        description:
          "Process annual increments and revise salary structures efficiently.",
      },
    ],
    testimonial: {
      text: "Payroll processing is now error-free and fast. Employees receive payslips on time every month!",
      author: "Neha Desai",
      role: "Accounts Head, St. Mary's School",
      rating: 5,
    },
  },

  {
    id: "fee-management",
    slug: "fee-management",
    icon: IndianRupee,
    title: "Fee Management",
    subtitle: "Complete Financial Management Solution",
    category: "finance",
    description:
      "Simplify fee collection, invoicing, and financial reporting with our comprehensive fee management system. Support for online payments, automatic reminders, and detailed financial tracking.",
    gradient: "from-green-400 to-green-500",
    benefits: [
      {
        title: "Online Payments",
        description:
          "Accept payments online through multiple payment gateways securely.",
      },
      {
        title: "Automated Invoicing",
        description:
          "Generate and send invoices automatically based on fee schedules.",
      },
      {
        title: "Payment Tracking",
        description:
          "Track all payments, dues, and generate financial reports in real-time.",
      },
      {
        title: "Reminder System",
        description:
          "Automated reminders for pending payments via SMS and email.",
      },
    ],
    keyFeatures: [
      "Fee structure management",
      "Online payment gateway",
      "Invoice generation",
      "Payment tracking",
      "Late fee calculation",
      "Discount management",
      "Payment reminders",
      "Receipt generation",
      "Financial reports",
      "Refund management",
      "Multi-currency support",
      "Custom fee categories",
    ],
    useCases: [
      {
        title: "Fee Collection",
        description:
          "Collect fees online with automated payment tracking and receipt generation.",
      },
      {
        title: "Financial Reporting",
        description:
          "Generate detailed financial reports for better decision making.",
      },
      {
        title: "Payment Reconciliation",
        description:
          "Automatically reconcile payments and identify pending dues.",
      },
    ],
    testimonial: {
      text: "Fee collection has become hassle-free. Parents love the online payment option and we save hours in reconciliation!",
      author: "Meera Iyer",
      role: "Finance Head, Greenwood International",
      rating: 5,
    },
  },

  {
    id: "operator-management",
    slug: "operator-management",
    icon: UserSquare,
    title: "Operator Management",
    subtitle: "System User Administration",
    category: "administrative",
    description:
      "Manage system operators with role-based access control, permission management, and activity tracking. Ensure secure and controlled system access for all users.",
    gradient: "from-rose-500 to-rose-700",
    comingSoon: true,
    benefits: [
      {
        title: "Role-Based Access",
        description:
          "Define roles with specific permissions and access levels.",
      },
      {
        title: "User Management",
        description:
          "Create and manage operator accounts with custom permissions.",
      },
      {
        title: "Activity Logging",
        description:
          "Track all user activities for security and audit purposes.",
      },
      {
        title: "Multi-Level Access",
        description:
          "Support for multiple user types with hierarchical permissions.",
      },
    ],
    keyFeatures: [
      "User account creation",
      "Role definition",
      "Permission management",
      "Access control",
      "Activity logs",
      "Login history",
      "Password management",
      "Two-factor authentication",
      "Session management",
      "Bulk user operations",
      "User reports",
      "Security settings",
    ],
    useCases: [
      {
        title: "Staff Access",
        description:
          "Provide controlled system access to administrative staff based on their roles.",
      },
      {
        title: "Security Management",
        description:
          "Monitor user activities and manage security with activity logs.",
      },
      {
        title: "Permission Control",
        description:
          "Define granular permissions for different user roles and departments.",
      },
    ],
    testimonial: {
      text: "Role-based access ensures data security. We can control exactly what each user can see and do!",
      author: "Anil Gupta",
      role: "IT Manager, Cambridge International",
      rating: 5,
    },
  },

  {
    id: "classes-management",
    slug: "classes-management",
    icon: Grid3x3,
    title: "Classes Management",
    subtitle: "Academic Class Organization",
    category: "academic",
    description:
      "Organize and manage classes efficiently with support for multiple sections, class teachers, student capacity, and academic configurations. Structure your academic hierarchy.",
    gradient: "from-cyan-500 to-cyan-700",
    benefits: [
      {
        title: "Class Hierarchy",
        description:
          "Create structured class levels from nursery to senior secondary.",
      },
      {
        title: "Section Management",
        description:
          "Divide classes into multiple sections with separate management.",
      },
      {
        title: "Teacher Assignment",
        description: "Assign class teachers and subject teachers efficiently.",
      },
      {
        title: "Capacity Planning",
        description: "Set student capacity limits and monitor enrollment.",
      },
    ],
    keyFeatures: [
      "Class creation",
      "Section division",
      "Class teacher assignment",
      "Student capacity",
      "Academic year mapping",
      "Promotion management",
      "Class strength tracking",
      "Room allocation",
      "Fee structure linking",
      "Subject mapping",
      "Bulk operations",
      "Class reports",
    ],
    useCases: [
      {
        title: "Academic Structure",
        description:
          "Set up complete academic structure with classes and sections for the year.",
      },
      {
        title: "Student Allocation",
        description:
          "Assign students to appropriate classes and sections based on criteria.",
      },
      {
        title: "Annual Promotion",
        description:
          "Promote students to next class level at year-end efficiently.",
      },
    ],
    testimonial: {
      text: "Class management is organized and systematic. Student allocation and promotion processes are now automated!",
      author: "Deepa Krishnan",
      role: "Academic Head, Rainbow School",
      rating: 5,
    },
  },

  {
    id: "subjects-management",
    slug: "subjects-management",
    icon: BookOpen,
    title: "Subjects Management",
    subtitle: "Curriculum & Subject Administration",
    category: "academic",
    description:
      "Manage subjects, syllabus, subject combinations, and curriculum mapping. Support for elective subjects, practical/theory divisions, and subject prerequisites.",
    gradient: "from-purple-500 to-purple-700",
    benefits: [
      {
        title: "Subject Catalog",
        description:
          "Maintain comprehensive subject database with codes and descriptions.",
      },
      {
        title: "Curriculum Mapping",
        description: "Map subjects to classes with detailed syllabus coverage.",
      },
      {
        title: "Subject Groups",
        description: "Create subject groups and manage elective combinations.",
      },
      {
        title: "Credit System",
        description:
          "Support for credit-based systems and weightage management.",
      },
    ],
    keyFeatures: [
      "Subject creation",
      "Subject codes",
      "Syllabus management",
      "Theory/Practical division",
      "Elective subjects",
      "Subject groups",
      "Prerequisites",
      "Credit allocation",
      "Teacher mapping",
      "Chapter tracking",
      "Learning outcomes",
      "Subject reports",
    ],
    useCases: [
      {
        title: "Curriculum Planning",
        description:
          "Plan and organize subjects for each class with complete syllabus details.",
      },
      {
        title: "Elective Management",
        description:
          "Manage elective subject options and student selections efficiently.",
      },
      {
        title: "Syllabus Tracking",
        description:
          "Track syllabus completion and ensure curriculum coverage.",
      },
    ],
    testimonial: {
      text: "Subject management with syllabus tracking helps us ensure complete curriculum coverage throughout the year.",
      author: "Prof. Ramesh Nair",
      role: "Curriculum Head, Elite Academy",
      rating: 5,
    },
  },

  {
    id: "section-management",
    slug: "section-management",
    icon: Settings,
    title: "Section Management",
    subtitle: "Class Division Administration",
    category: "academic",
    description:
      "Create and manage class sections efficiently. Divide classes into multiple sections, assign section teachers, and manage student distribution across sections.",
    gradient: "from-teal-500 to-teal-700",
    benefits: [
      {
        title: "Section Creation",
        description:
          "Create multiple sections for each class with unique identifiers.",
      },
      {
        title: "Student Distribution",
        description:
          "Distribute students evenly across sections or by criteria.",
      },
      {
        title: "Section Teachers",
        description: "Assign dedicated section teachers for better management.",
      },
      {
        title: "Capacity Control",
        description: "Set and monitor student capacity for each section.",
      },
    ],
    keyFeatures: [
      "Section creation",
      "Section naming",
      "Student allocation",
      "Section strength",
      "Teacher assignment",
      "Room allocation",
      "Section merging",
      "Student transfer",
      "Capacity limits",
      "Section reports",
      "Attendance tracking",
      "Performance comparison",
    ],
    useCases: [
      {
        title: "Section Setup",
        description:
          "Create sections for new academic year with appropriate naming and capacity.",
      },
      {
        title: "Student Distribution",
        description:
          "Distribute students across sections based on various criteria.",
      },
      {
        title: "Section Reorganization",
        description:
          "Reorganize sections mid-year if needed with student transfers.",
      },
    ],
    testimonial: {
      text: "Section management is flexible and efficient. We can easily reorganize sections as per requirements.",
      author: "Kavita Joshi",
      role: "Vice Principal, Orchids School",
      rating: 5,
    },
  },

  {
    id: "examination-management",
    slug: "examination-management",
    icon: ClipboardCheck,
    title: "Examination Management",
    subtitle: "End-to-end Exam Administration",
    category: "academic",
    description:
      "Plan, conduct, and manage examinations with automated grading, result processing, and report card generation. Support for online assessments and question banks.",
    gradient: "from-red-500 to-red-700",
    benefits: [
      {
        title: "Exam Scheduling",
        description:
          "Create conflict-free exam schedules with automated timetables.",
      },
      {
        title: "Online Assessments",
        description:
          "Conduct online exams with built-in question banks and auto-grading.",
      },
      {
        title: "Result Processing",
        description:
          "Process results automatically with grade calculation and rank generation.",
      },
      {
        title: "Report Cards",
        description: "Generate and distribute digital report cards instantly.",
      },
    ],
    keyFeatures: [
      "Exam scheduling",
      "Question bank management",
      "Online assessments",
      "OMR integration",
      "Auto grading",
      "Result processing",
      "Grade calculation",
      "Rank generation",
      "Report card design",
      "Bulk printing",
      "Performance analytics",
      "Parent portal access",
    ],
    useCases: [
      {
        title: "Exam Planning",
        description:
          "Plan entire exam cycle from scheduling to result publication.",
      },
      {
        title: "Online Testing",
        description:
          "Conduct secure online exams with proctoring and time limits.",
      },
      {
        title: "Result Analysis",
        description:
          "Analyze results to identify subject-wise strengths and weaknesses.",
      },
    ],
    testimonial: {
      text: "Exam management is completely automated now. Result processing that took weeks now happens in minutes!",
      author: "Dr. Kavita Singh",
      role: "Exam Controller, Vidya Bharti School",
      rating: 5,
    },
  },

  {
    id: "notifications-module",
    slug: "notifications-module",
    icon: Bell,
    title: "Notifications Module",
    subtitle: "Multi-Channel Communication",
    category: "communication",
    description:
      "Send instant notifications via SMS, email, push notifications, and in-app messages. Automated alerts for attendance, fees, results, and important announcements.",
    gradient: "from-orange-500 to-orange-700",
    benefits: [
      {
        title: "Multi-Channel Delivery",
        description:
          "Send notifications via SMS, email, push, and in-app messages.",
      },
      {
        title: "Automated Alerts",
        description:
          "Automatic notifications for attendance, fees, results, and events.",
      },
      {
        title: "Template Management",
        description: "Pre-defined templates for common notification scenarios.",
      },
      {
        title: "Delivery Tracking",
        description: "Track notification delivery status and read receipts.",
      },
    ],
    keyFeatures: [
      "SMS notifications",
      "Email notifications",
      "Push notifications",
      "In-app messages",
      "Template library",
      "Scheduled sending",
      "Bulk notifications",
      "Personalization",
      "Delivery reports",
      "Failed retry",
      "Notification history",
      "Opt-in management",
    ],
    useCases: [
      {
        title: "Attendance Alerts",
        description:
          "Automatically notify parents when students are absent from school.",
      },
      {
        title: "Fee Reminders",
        description:
          "Send automated reminders for pending fee payments before due dates.",
      },
      {
        title: "Event Announcements",
        description:
          "Broadcast important announcements and event information to all stakeholders.",
      },
    ],
    testimonial: {
      text: "Communication is instant and effective. Parents receive all important updates immediately on their phones!",
      author: "Sunita Rao",
      role: "Communication Head, Silver Oak School",
      rating: 5,
    },
  },

  {
    id: "student-attendance",
    slug: "student-attendance",
    icon: CalendarCheck,
    title: "Student Attendance Management",
    subtitle: "Real-time Attendance Tracking",
    category: "administrative",
    description:
      "Track student attendance in real-time with automated alerts, reports, and biometric integration support. Monitor attendance patterns and identify trends with comprehensive analytics.",
    gradient: "from-blue-600 to-blue-800",
    benefits: [
      {
        title: "Real-time Tracking",
        description:
          "Mark and track attendance instantly with mobile app support.",
      },
      {
        title: "Automated Alerts",
        description: "Automatic SMS/email alerts to parents for absences.",
      },
      {
        title: "Biometric Integration",
        description:
          "Support for biometric devices for accurate attendance marking.",
      },
      {
        title: "Detailed Reports",
        description: "Generate comprehensive attendance reports and analytics.",
      },
    ],
    keyFeatures: [
      "Daily attendance marking",
      "Period-wise attendance",
      "Biometric integration",
      "Mobile app support",
      "Automated alerts",
      "Leave management",
      "Attendance reports",
      "Pattern analysis",
      "Late coming tracking",
      "Bulk attendance",
      "Parent notifications",
      "Export capabilities",
    ],
    useCases: [
      {
        title: "Daily Attendance",
        description:
          "Mark daily attendance quickly through mobile app or web interface.",
      },
      {
        title: "Absence Monitoring",
        description: "Monitor student absences and notify parents immediately.",
      },
      {
        title: "Attendance Analysis",
        description:
          "Analyze attendance patterns to identify chronic absenteeism.",
      },
    ],
    testimonial: {
      text: "Attendance tracking is now instant. Parents receive notifications immediately and we can identify patterns early.",
      author: "Suresh Patel",
      role: "Vice Principal, Modern Academy",
      rating: 5,
    },
  },

  {
    id: "teacher-attendance",
    slug: "teacher-attendance",
    icon: UserCheck,
    title: "Teacher Attendance Management",
    subtitle: "Staff Attendance Tracking",
    category: "administrative",
    description:
      "Monitor teacher attendance with biometric integration, leave management, and substitute teacher allocation. Track working hours and generate payroll-ready reports.",
    gradient: "from-indigo-600 to-indigo-800",
    comingSoon: true,
    benefits: [
      {
        title: "Biometric Integration",
        description:
          "Integrate with biometric devices for accurate time tracking.",
      },
      {
        title: "Leave Management",
        description: "Manage leave applications and approvals digitally.",
      },
      {
        title: "Substitute Allocation",
        description:
          "Automatically assign substitute teachers for absent staff.",
      },
      {
        title: "Payroll Integration",
        description:
          "Generate attendance reports ready for payroll processing.",
      },
    ],
    keyFeatures: [
      "Check-in/Check-out",
      "Biometric integration",
      "Leave applications",
      "Leave approvals",
      "Substitute management",
      "Working hours tracking",
      "Overtime calculation",
      "Shift management",
      "Attendance reports",
      "Payroll integration",
      "Mobile attendance",
      "Geo-tagging",
    ],
    useCases: [
      {
        title: "Daily Attendance",
        description: "Track teacher attendance with check-in/check-out times.",
      },
      {
        title: "Leave Management",
        description:
          "Process leave requests and manage substitute teacher allocation.",
      },
      {
        title: "Payroll Processing",
        description:
          "Generate attendance-based salary reports for payroll processing.",
      },
    ],
    testimonial: {
      text: "Teacher attendance is accurately tracked. Leave management and substitute allocation save us hours of manual work!",
      author: "Amit Sharma",
      role: "HR Manager, Horizon School",
      rating: 5,
    },
  },

  {
    id: "timetable-management",
    slug: "timetable-management",
    icon: Calendar,
    title: "Timetable Management",
    subtitle: "Intelligent Schedule Creation",
    category: "academic",
    description:
      "Create conflict-free timetables automatically with intelligent scheduling. Manage teacher workload, room allocation, and subject distribution efficiently.",
    gradient: "from-pink-500 to-pink-700",
    benefits: [
      {
        title: "Auto Generation",
        description:
          "Automatically generate conflict-free timetables based on constraints.",
      },
      {
        title: "Drag & Drop",
        description:
          "Easy manual adjustments with intuitive drag-and-drop interface.",
      },
      {
        title: "Conflict Detection",
        description:
          "Automatic detection and resolution of scheduling conflicts.",
      },
      {
        title: "Multiple Views",
        description: "View timetables by class, teacher, room, or subject.",
      },
    ],
    keyFeatures: [
      "Automatic generation",
      "Manual editing",
      "Conflict detection",
      "Teacher workload",
      "Room allocation",
      "Period distribution",
      "Break management",
      "Substitute assignment",
      "Multiple timetables",
      "Print formats",
      "Mobile access",
      "Import/Export",
    ],
    useCases: [
      {
        title: "Academic Year Planning",
        description:
          "Create complete timetables for all classes at the start of academic year.",
      },
      {
        title: "Dynamic Adjustments",
        description:
          "Make quick adjustments for teacher absences or schedule changes.",
      },
      {
        title: "Workload Balancing",
        description:
          "Ensure balanced workload distribution across teaching staff.",
      },
    ],
    testimonial: {
      text: "Timetable creation that used to take weeks now happens in minutes! The system handles all conflicts automatically.",
      author: "Dr. Preeti Gupta",
      role: "Academic Coordinator, Scholars Academy",
      rating: 5,
    },
  },

  {
    id: "schedules-calendar",
    slug: "schedules-calendar",
    icon: CalendarDays,
    title: "Schedules & Calendar",
    subtitle: "Academic Calendar Management",
    category: "administrative",
    description:
      "Manage academic calendar with events, holidays, exam schedules, and important dates. Share calendars with students, parents, and staff for better planning.",
    gradient: "from-fuchsia-500 to-fuchsia-700",
    benefits: [
      {
        title: "Academic Calendar",
        description:
          "Create comprehensive academic calendar with all important dates.",
      },
      {
        title: "Event Management",
        description:
          "Plan and manage school events with RSVP and participation tracking.",
      },
      {
        title: "Holiday Management",
        description: "Mark holidays and notify all stakeholders in advance.",
      },
      {
        title: "Reminders",
        description:
          "Automatic reminders for upcoming events and important dates.",
      },
    ],
    keyFeatures: [
      "Calendar creation",
      "Event planning",
      "Holiday marking",
      "Exam schedules",
      "Activity planning",
      "Meeting scheduler",
      "Room booking",
      "RSVP management",
      "Reminder system",
      "Multiple calendars",
      "Calendar sharing",
      "iCal sync",
    ],
    useCases: [
      {
        title: "Academic Planning",
        description:
          "Plan entire academic year with terms, exams, and holidays.",
      },
      {
        title: "Event Coordination",
        description:
          "Organize school events with venue booking and participant management.",
      },
      {
        title: "Meeting Scheduling",
        description:
          "Schedule meetings and book rooms with conflict detection.",
      },
    ],
    testimonial: {
      text: "The calendar system keeps everyone on the same page. No more confusion about events and important dates!",
      author: "Ritu Kapoor",
      role: "Event Coordinator, Blooming Buds School",
      rating: 5,
    },
  },

  {
    id: "results-module",
    slug: "results-module",
    icon: Trophy,
    title: "Results Module",
    subtitle: "Comprehensive Result Processing",
    category: "academic",
    description:
      "Process examination results with automated grade calculation, rank generation, and report card creation. Support for various grading systems and detailed analytics.",
    gradient: "from-yellow-500 to-yellow-700",
    benefits: [
      {
        title: "Grade Calculation",
        description:
          "Automatic calculation of grades, GPA, and overall percentages.",
      },
      {
        title: "Rank Generation",
        description: "Generate class and subject-wise ranks automatically.",
      },
      {
        title: "Report Cards",
        description:
          "Create customizable report cards with remarks and signatures.",
      },
      {
        title: "Result Analysis",
        description: "Comprehensive analytics for performance evaluation.",
      },
    ],
    keyFeatures: [
      "Marks entry",
      "Grade calculation",
      "GPA computation",
      "Rank generation",
      "Report card design",
      "Remark system",
      "Progress tracking",
      "Comparison reports",
      "Performance analytics",
      "Subject analysis",
      "Bulk operations",
      "Result publication",
    ],
    useCases: [
      {
        title: "Result Processing",
        description:
          "Enter marks and process results with automatic grade calculation.",
      },
      {
        title: "Report Card Generation",
        description:
          "Create and print report cards with complete academic details.",
      },
      {
        title: "Performance Analysis",
        description: "Analyze student performance across subjects and terms.",
      },
    ],
    testimonial: {
      text: "Result processing is fast and error-free. Report card generation that took days now completes in hours!",
      author: "Prof. Anjana Reddy",
      role: "Exam Head, Meridian School",
      rating: 5,
    },
  },

  {
    id: "transport-management",
    slug: "transport-management",
    icon: Bus,
    title: "Transport Management",
    subtitle: "Complete Fleet & Route Management",
    category: "administrative",
    description:
      "Manage school transportation with GPS tracking, route optimization, driver management, and real-time vehicle monitoring. Ensure student safety with comprehensive tracking.",
    gradient: "from-cyan-500 to-cyan-700",
    benefits: [
      {
        title: "GPS Tracking",
        description:
          "Real-time vehicle tracking with GPS integration for parent peace of mind.",
      },
      {
        title: "Route Optimization",
        description: "Optimize routes for efficiency and reduced travel time.",
      },
      {
        title: "Driver Management",
        description:
          "Manage driver information, licenses, and performance tracking.",
      },
      {
        title: "Safety Alerts",
        description:
          "Automatic alerts for delays, route changes, and emergencies.",
      },
    ],
    keyFeatures: [
      "Route planning",
      "GPS tracking",
      "Vehicle management",
      "Driver profiles",
      "Student allocation",
      "Pick-up/drop schedules",
      "Real-time notifications",
      "Maintenance tracking",
      "Fuel management",
      "Parent app access",
      "Emergency alerts",
      "Transport reports",
    ],
    useCases: [
      {
        title: "Route Planning",
        description:
          "Plan optimal routes considering student locations and traffic patterns.",
      },
      {
        title: "Real-time Tracking",
        description:
          "Parents can track bus location in real-time through mobile app.",
      },
      {
        title: "Safety Management",
        description:
          "Ensure student safety with driver verification and vehicle monitoring.",
      },
    ],
    testimonial: {
      text: "Parents feel secure knowing they can track the bus in real-time. Route optimization has reduced our fuel costs significantly!",
      author: "Amit Desai",
      role: "Transport In-charge, Silver Oaks School",
      rating: 5,
    },
  },

  {
    id: "id-cards-module",
    slug: "id-cards-module",
    icon: IdCard,
    title: "ID Cards Module",
    subtitle: "Professional ID Card Generation",
    category: "administrative",
    description:
      "Design and print professional ID cards for students and staff with barcode/QR code support. Multiple templates and bulk printing capabilities.",
    gradient: "from-sky-500 to-sky-700",
    benefits: [
      {
        title: "Custom Design",
        description: "Create custom ID card designs matching school branding.",
      },
      {
        title: "Barcode/QR Support",
        description: "Include barcodes or QR codes for quick identification.",
      },
      {
        title: "Photo Integration",
        description:
          "Automatically integrate student/staff photos from database.",
      },
      {
        title: "Bulk Printing",
        description: "Print ID cards in bulk with professional layouts.",
      },
    ],
    keyFeatures: [
      "Card designer",
      "Student ID cards",
      "Staff ID cards",
      "Photo integration",
      "Barcode generation",
      "QR code support",
      "Multiple templates",
      "Custom fields",
      "Batch printing",
      "Front/Back design",
      "Plastic card printing",
      "Card tracking",
    ],
    useCases: [
      {
        title: "New Admissions",
        description:
          "Generate ID cards for new students with photos and details.",
      },
      {
        title: "Annual Renewal",
        description:
          "Print ID cards for all students at the start of academic year.",
      },
      {
        title: "Staff Cards",
        description:
          "Create and manage ID cards for teaching and non-teaching staff.",
      },
    ],
    testimonial: {
      text: "ID card generation is professional and quick. We can print cards for the entire school in a day!",
      author: "Mahesh Kumar",
      role: "Admin Head, Pioneer School",
      rating: 5,
    },
  },

  {
    id: "sessions-management",
    slug: "sessions-management",
    icon: CalendarDays,
    title: "Sessions Management",
    subtitle: "Academic Year Administration",
    category: "academic",
    description:
      "Manage multiple academic sessions with configuration for terms, holidays, and fee structures. Easy session switching and data archival for historical records.",
    gradient: "from-violet-500 to-violet-700",
    benefits: [
      {
        title: "Multi-Session Support",
        description: "Manage multiple academic years simultaneously.",
      },
      {
        title: "Term Configuration",
        description: "Define terms/semesters with start and end dates.",
      },
      {
        title: "Data Archival",
        description: "Archive old session data while keeping it accessible.",
      },
      {
        title: "Easy Switching",
        description: "Switch between sessions without data loss or confusion.",
      },
    ],
    keyFeatures: [
      "Session creation",
      "Term management",
      "Holiday calendar",
      "Fee structure setup",
      "Student promotion",
      "Data migration",
      "Archive access",
      "Session comparison",
      "Active session toggle",
      "Historical reports",
      "Bulk operations",
      "Session cloning",
    ],
    useCases: [
      {
        title: "New Academic Year",
        description:
          "Create new session and configure all parameters for the academic year.",
      },
      {
        title: "Student Promotion",
        description:
          "Promote students from one session to another efficiently.",
      },
      {
        title: "Historical Data",
        description: "Access archived session data for reports and reference.",
      },
    ],
    testimonial: {
      text: "Session management makes year-end transitions smooth. All historical data is preserved and accessible!",
      author: "Dr. Vinod Kumar",
      role: "Principal, Pinnacle School",
      rating: 5,
    },
  },

  {
    id: "teacher-tasks",
    slug: "teacher-tasks",
    icon: CheckSquare,
    title: "Teacher Tasks Management",
    subtitle: "Staff Task Assignment & Tracking",
    category: "administrative",
    description:
      "Assign and track tasks for teaching and non-teaching staff. Monitor completion status, set priorities, and ensure accountability with comprehensive task management.",
    gradient: "from-rose-500 to-rose-700",
    benefits: [
      {
        title: "Task Assignment",
        description:
          "Assign tasks to teachers with clear instructions and deadlines.",
      },
      {
        title: "Progress Tracking",
        description: "Track task completion status in real-time.",
      },
      {
        title: "Priority Management",
        description: "Set task priorities and get alerts for overdue items.",
      },
      {
        title: "Collaboration",
        description: "Enable team collaboration on shared tasks.",
      },
    ],
    keyFeatures: [
      "Task creation",
      "Staff assignment",
      "Deadline setting",
      "Priority levels",
      "Status tracking",
      "Comments & notes",
      "File attachments",
      "Reminder system",
      "Task categories",
      "Completion reports",
      "Dashboard view",
      "Mobile notifications",
    ],
    useCases: [
      {
        title: "Administrative Tasks",
        description:
          "Assign administrative tasks like report submission and documentation.",
      },
      {
        title: "Event Planning",
        description: "Coordinate event-related tasks among staff members.",
      },
      {
        title: "Academic Duties",
        description:
          "Track academic responsibilities like syllabus completion and assessment.",
      },
    ],
    testimonial: {
      text: "Task management ensures nothing falls through the cracks. Everyone knows their responsibilities and deadlines!",
      author: "Geeta Sharma",
      role: "Admin Head, Excellence School",
      rating: 5,
    },
  },

  {
    id: "documents-management",
    slug: "documents-management",
    icon: FolderOpen,
    title: "Documents Management",
    subtitle: "Digital Document Repository",
    category: "administrative",
    description:
      "Centralized document storage and management system for all school documents. Secure storage with version control, access permissions, and easy retrieval.",
    gradient: "from-blue-500 to-blue-700",
    benefits: [
      {
        title: "Centralized Storage",
        description: "Store all documents in one secure, organized location.",
      },
      {
        title: "Access Control",
        description:
          "Set permissions to control who can view, edit, or delete documents.",
      },
      {
        title: "Version Control",
        description: "Track document versions and maintain revision history.",
      },
      {
        title: "Quick Search",
        description:
          "Find documents instantly with powerful search capabilities.",
      },
    ],
    keyFeatures: [
      "Document upload",
      "Folder organization",
      "Access permissions",
      "Version control",
      "Document sharing",
      "Preview functionality",
      "Advanced search",
      "Tags & categories",
      "Bulk operations",
      "Download tracking",
      "Storage analytics",
      "Archive system",
    ],
    useCases: [
      {
        title: "Policy Documents",
        description:
          "Store and manage school policies, circulars, and official documents.",
      },
      {
        title: "Student Records",
        description:
          "Maintain digital copies of admission forms, certificates, and records.",
      },
      {
        title: "Staff Documents",
        description:
          "Organize employee contracts, certificates, and compliance documents.",
      },
    ],
    testimonial: {
      text: "Document management has gone completely digital. We can find any document in seconds instead of hours!",
      author: "Arjun Patel",
      role: "Document Controller, Heritage School",
      rating: 5,
    },
  },

  {
    id: "library-management",
    slug: "library-management",
    icon: Library,
    title: "Library Management",
    comingSoon: true,
    subtitle: "Digital Library Administration",
    category: "administrative",
    description:
      "Manage library operations with book cataloging, issue/return tracking, fine management, and digital resources. Barcode scanning support for quick operations.",
    gradient: "from-indigo-500 to-indigo-700",
    benefits: [
      {
        title: "Book Cataloging",
        description:
          "Comprehensive book database with ISBN, categories, and search.",
      },
      {
        title: "Digital Tracking",
        description: "Track book issues, returns, and reservations digitally.",
      },
      {
        title: "Fine Management",
        description: "Automated fine calculation for overdue books.",
      },
      {
        title: "E-Resources",
        description: "Provide access to digital books and online resources.",
      },
    ],
    keyFeatures: [
      "Book cataloging",
      "Barcode scanning",
      "Issue/return tracking",
      "Reservation system",
      "Fine calculation",
      "E-book library",
      "Member management",
      "Inventory management",
      "Reports & analytics",
      "OPAC system",
      "Bulk operations",
      "Mobile app access",
    ],
    useCases: [
      {
        title: "Book Management",
        description:
          "Maintain comprehensive book database with easy search and categorization.",
      },
      {
        title: "Circulation Control",
        description:
          "Track all book movements from issue to return efficiently.",
      },
      {
        title: "Resource Access",
        description:
          "Provide students access to physical and digital library resources.",
      },
    ],
    testimonial: {
      text: "Our library is now completely digital. Students can search and reserve books online, saving so much time!",
      author: "Ramesh Iyer",
      role: "Librarian, St. Xavier's School",
      rating: 5,
    },
  },

  {
    id: "parent-communication",
    slug: "parent-communication",
    icon: MessageSquare,
    title: "Parent Communication",
    subtitle: "Seamless Parent Engagement",
    category: "communication",
    description:
      "Enable effective communication between school, teachers, and parents with messaging, announcements, and real-time updates on student progress.",
    gradient: "from-teal-500 to-teal-700",
    benefits: [
      {
        title: "Direct Messaging",
        description: "One-on-one communication between teachers and parents.",
      },
      {
        title: "Group Announcements",
        description: "Send announcements to entire classes or parent groups.",
      },
      {
        title: "Progress Updates",
        description:
          "Share academic progress and behavioral updates in real-time.",
      },
      {
        title: "Meeting Scheduler",
        description: "Schedule and manage parent-teacher meetings online.",
      },
    ],
    keyFeatures: [
      "Direct messaging",
      "Group chat",
      "Announcements",
      "Notifications",
      "Progress reports",
      "Complaint management",
      "Meeting scheduler",
      "Event invitations",
      "Media sharing",
      "Translation support",
      "Read receipts",
      "Mobile app",
    ],
    useCases: [
      {
        title: "Daily Updates",
        description:
          "Share daily classroom activities and homework with parents.",
      },
      {
        title: "Emergency Alerts",
        description:
          "Send urgent notifications during emergencies or school closures.",
      },
      {
        title: "Parent Meetings",
        description:
          "Schedule and conduct virtual or in-person parent-teacher meetings.",
      },
    ],
    testimonial: {
      text: "Communication with parents is now instant. They appreciate receiving daily updates and can reach out easily.",
      author: "Neha Kapoor",
      role: "Class Teacher, Rainbow School",
      rating: 5,
    },
  },

  {
    id: "analytics-reports",
    slug: "analytics-reports",
    icon: BarChart,
    title: "Analytics & Reports",
    subtitle: "Data-Driven Insights",
    category: "administrative",
    description:
      "Powerful analytics dashboards with real-time insights, trends analysis, and comprehensive reporting for informed decision-making.",
    gradient: "from-emerald-500 to-emerald-700",
    benefits: [
      {
        title: "Real-time Dashboards",
        description:
          "Visual dashboards with key metrics and performance indicators.",
      },
      {
        title: "Custom Reports",
        description:
          "Create custom reports with flexible filters and parameters.",
      },
      {
        title: "Trend Analysis",
        description:
          "Identify trends and patterns in academic and operational data.",
      },
      {
        title: "Export Options",
        description: "Export reports in multiple formats (PDF, Excel, CSV).",
      },
    ],
    keyFeatures: [
      "Interactive dashboards",
      "Custom report builder",
      "Academic analytics",
      "Financial reports",
      "Attendance analysis",
      "Performance metrics",
      "Comparative analysis",
      "Predictive insights",
      "Export functionality",
      "Scheduled reports",
      "Email delivery",
      "Mobile access",
    ],
    useCases: [
      {
        title: "Academic Performance",
        description:
          "Analyze student performance across subjects, classes, and terms.",
      },
      {
        title: "Financial Planning",
        description:
          "Track financial metrics for better budgeting and planning.",
      },
      {
        title: "Operational Efficiency",
        description:
          "Monitor operational metrics to improve school efficiency.",
      },
    ],
    testimonial: {
      text: "The analytics dashboard gives us insights we never had before. Decision-making is now data-driven!",
      author: "Dr. Arun Malhotra",
      role: "Director, Elite International School",
      rating: 5,
    },
  },
];

// Helper function to get feature by slug
export const getFeatureBySlug = (slug) => {
  return featuresData.find((feature) => feature.slug === slug);
};

// Helper function to get features by category
export const getFeaturesByCategory = (category) => {
  if (category === "all") return featuresData;
  return featuresData.filter((feature) => feature.category === category);
};

// Helper function to get features by category
export const getFewFeatures = () => {
  return featuresData.slice(0, 6);
};
