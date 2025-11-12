// data/featuresData.js
import {
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  Bus,
  ClipboardCheck,
  Library,
  MessageSquare,
  UserCheck,
  BarChart,
} from "lucide-react";

export const featuresData = [
  {
    id: "student-management",
    slug: "student-management",
    icon: Users,
    title: "Student Management",
    subtitle: "Complete Student Information System",
    category: "administrative",
    description:
      "Manage all aspects of student information from admission to graduation with our comprehensive student management system. Track academic progress, attendance, behavior, health records, and more in one centralized platform.",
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
          "Track academic, behavioral, and medical history throughout student journey.",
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
      "Academic history tracking",
      "Attendance records",
      "Behavior management",
      "Health records",
      "Document storage",
      "Parent information",
      "Sibling linking",
      "Custom fields",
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
          "Track student academic progress, attendance patterns, and behavioral trends over time.",
      },
      {
        title: "Parent Communication",
        description:
          "Keep parents informed with real-time updates on their child's academic and behavioral status.",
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
    id: "academic-management",
    slug: "academic-management",
    icon: BookOpen,
    title: "Academic Management",
    subtitle: "Comprehensive Academic Administration",
    category: "academic",
    description:
      "Streamline your entire academic workflow from curriculum planning to result processing. Manage courses, timetables, examinations, and academic calendar with ease.",
    gradient: "from-purple-500 to-purple-700",
    benefits: [
      {
        title: "Curriculum Planning",
        description:
          "Create and manage comprehensive curriculum plans aligned with educational standards.",
      },
      {
        title: "Timetable Management",
        description:
          "Generate conflict-free timetables automatically with intelligent scheduling.",
      },
      {
        title: "Assignment Tracking",
        description:
          "Track homework, assignments, and project submissions digitally.",
      },
      {
        title: "Grade Management",
        description:
          "Record, calculate, and publish grades with built-in gradebook functionality.",
      },
    ],
    keyFeatures: [
      "Course management",
      "Curriculum planning",
      "Timetable generation",
      "Class scheduling",
      "Assignment management",
      "Lesson planning",
      "Syllabus tracking",
      "Academic calendar",
      "Subject allocation",
      "Grade calculation",
      "Result processing",
      "Progress reports",
    ],
    useCases: [
      {
        title: "Course Planning",
        description:
          "Plan and organize courses for the entire academic year with subject-wise syllabi.",
      },
      {
        title: "Exam Management",
        description:
          "Schedule examinations, assign invigilators, and process results efficiently.",
      },
      {
        title: "Performance Analysis",
        description:
          "Analyze student performance trends and identify areas for improvement.",
      },
    ],
    testimonial: {
      text: "Academic management has never been easier. From timetable creation to result processing, everything is automated!",
      author: "Prof. Rajesh Kumar",
      role: "Academic Director, Cambridge School",
      rating: 5,
    },
  },
  {
    id: "fee-management",
    slug: "fee-management",
    icon: DollarSign,
    title: "Fee Management",
    subtitle: "Complete Financial Management Solution",
    category: "finance",
    description:
      "Simplify fee collection, invoicing, and financial reporting with our comprehensive fee management system. Support for online payments, automatic reminders, and detailed financial tracking.",
    gradient: "from-green-500 to-green-700",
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
    id: "attendance-tracking",
    slug: "attendance-tracking",
    icon: Calendar,
    title: "Attendance Tracking",
    subtitle: "Real-time Attendance Management",
    category: "administrative",
    description:
      "Track student and staff attendance in real-time with automated alerts, reports, and biometric integration support. Monitor attendance patterns and identify trends.",
    gradient: "from-orange-500 to-orange-700",
    benefits: [
      {
        title: "Real-time Tracking",
        description:
          "Mark and track attendance instantly with mobile app support.",
      },
      {
        title: "Automated Alerts",
        description:
          "Automatic SMS/email alerts to parents for absences.",
      },
      {
        title: "Biometric Integration",
        description:
          "Support for biometric devices for accurate attendance marking.",
      },
      {
        title: "Detailed Reports",
        description:
          "Generate comprehensive attendance reports and analytics.",
      },
    ],
    keyFeatures: [
      "Daily attendance marking",
      "Biometric integration",
      "Mobile app support",
      "Automated alerts",
      "Leave management",
      "Attendance reports",
      "Pattern analysis",
      "Late coming tracking",
      "Bulk attendance",
      "Parent notifications",
      "Teacher dashboard",
      "Export to Excel",
    ],
    useCases: [
      {
        title: "Daily Attendance",
        description:
          "Mark daily attendance quickly through mobile app or web interface.",
      },
      {
        title: "Absence Monitoring",
        description:
          "Monitor student absences and notify parents immediately.",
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
        description:
          "Optimize routes for efficiency and reduced travel time.",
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
        description:
          "Generate and distribute digital report cards instantly.",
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
    id: "library-management",
    slug: "library-management",
    icon: Library,
    title: "Library Management",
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
        description:
          "Track book issues, returns, and reservations digitally.",
      },
      {
        title: "Fine Management",
        description:
          "Automated fine calculation for overdue books.",
      },
      {
        title: "E-Resources",
        description:
          "Provide access to digital books and online resources.",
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
        description:
          "One-on-one communication between teachers and parents.",
      },
      {
        title: "Group Announcements",
        description:
          "Send announcements to entire classes or parent groups.",
      },
      {
        title: "Progress Updates",
        description:
          "Share academic progress and behavioral updates in real-time.",
      },
      {
        title: "Meeting Scheduler",
        description:
          "Schedule and manage parent-teacher meetings online.",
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
    id: "staff-management",
    slug: "staff-management",
    icon: UserCheck,
    title: "Staff Management",
    subtitle: "Complete HR Solution",
    category: "administrative",
    description:
      "Manage all aspects of staff administration including employee records, payroll, attendance, leave management, and performance tracking.",
    gradient: "from-violet-500 to-violet-700",
    benefits: [
      {
        title: "Employee Database",
        description:
          "Centralized database for all staff information and documents.",
      },
      {
        title: "Payroll Management",
        description:
          "Automated salary calculation with tax and deduction management.",
      },
      {
        title: "Leave Tracking",
        description:
          "Digital leave application and approval workflow.",
      },
      {
        title: "Performance Reviews",
        description:
          "Conduct and track staff performance evaluations.",
      },
    ],
    keyFeatures: [
      "Employee profiles",
      "Document management",
      "Payroll processing",
      "Salary slip generation",
      "Leave management",
      "Attendance tracking",
      "Performance reviews",
      "Training records",
      "Department allocation",
      "Shift management",
      "Resignation processing",
      "Reports & analytics",
    ],
    useCases: [
      {
        title: "HR Operations",
        description:
          "Streamline all HR operations from hiring to exit management.",
      },
      {
        title: "Payroll Processing",
        description:
          "Process monthly payroll with automated calculations and slip generation.",
      },
      {
        title: "Performance Management",
        description:
          "Track staff performance and conduct regular evaluations.",
      },
    ],
    testimonial: {
      text: "HR management is now paperless and efficient. Payroll processing that took days now completes in hours!",
      author: "Sanjay Verma",
      role: "HR Manager, Springfield School",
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
        description:
          "Export reports in multiple formats (PDF, Excel, CSV).",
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
  return featuresData.slice(0, 5);
};


