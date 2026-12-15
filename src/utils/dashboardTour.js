import { driver } from "driver.js";
import "driver.js/dist/driver.css";

const normalizeTourRole = (role) => {
  const upper = String(role || "").toUpperCase();
  if (upper === "SUPER_ADMIN") return "super_admin";
  if (upper === "SCHOOL" || upper === "OPERATOR" || upper === "ADMIN") {
    return "admin";
  }
  if (upper === "TEACHER") return "teacher";
  if (upper === "STUDENT") return "student";
  return "";
};

export const getDashboardTourStorageKey = (role) => {
  const normalized = normalizeTourRole(role);
  return `karvidya_dashboard_tour_${normalized || "user"}`;
};

export const hasCompletedDashboardTour = (role) => {
  const normalized = normalizeTourRole(role);
  if (!normalized || normalized === "super_admin") return true;
  try {
    return localStorage.getItem(getDashboardTourStorageKey(normalized)) === "true";
  } catch {
    return false;
  }
};

export const markDashboardTourCompleted = (role) => {
  const normalized = normalizeTourRole(role);
  if (!normalized || normalized === "super_admin") return;
  try {
    localStorage.setItem(getDashboardTourStorageKey(normalized), "true");
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions)
  }
};

const isElementVisible = (selector) => {
  if (!selector || typeof document === "undefined") return false;
  const el = document.querySelector(selector);
  if (!el) return false;
  const style = window.getComputedStyle(el);
  if (style.display === "none" || style.visibility === "hidden") return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
};

const ROLE_TOUR_STEPS = {
  admin: [
    {
      popover: {
        title: "Welcome to Your School Dashboard",
        description:
          "Let's take a quick tour of your School Admin workspace so you can manage students, teachers, fees, and daily operations effortlessly.",
        side: "over",
        align: "center",
      },
    },
    {
      element: '[data-tour="sidebar-trigger"]',
      popover: {
        title: "Navigation Sidebar",
        description:
          "Toggle the sidebar here to access Academics, Attendance, Accounts & Fees, HR, Examinations, Transport, and Settings.",
        side: "bottom",
        align: "start",
      },
    },
    {
      element: '[data-tour="admin-header"]',
      popover: {
        title: "School Overview & Refresh",
        description:
          "View your school's profile status and refresh live dashboard metrics anytime from this header.",
        side: "bottom",
        align: "center",
      },
    },
    {
      element: '[data-tour="admin-quick-actions"]',
      popover: {
        title: "Quick Actions",
        description:
          "Jump straight into common tasks like admissions, attendance, fee collection, and notices in one click.",
        side: "bottom",
        align: "center",
      },
    },
    {
      element: '[data-tour="admin-stats"]',
      popover: {
        title: "Key School Metrics",
        description:
          "Monitor total students, teachers, staff, active classes, and revenue collection at a glance.",
        side: "top",
        align: "center",
      },
    },
    {
      element: '[data-tour="admin-charts"]',
      popover: {
        title: "User Distribution & Revenue",
        description:
          "Track campus user breakdown alongside monthly fee revenue trends with interactive charts.",
        side: "top",
        align: "center",
      },
    },
    {
      element: '[data-tour="admin-bottom-widgets"]',
      popover: {
        title: "Birthdays & School Calendar",
        description:
          "Stay on top of today's student/staff birthdays and upcoming school events. You can replay this tour anytime using the Take Tour button.",
        side: "top",
        align: "center",
      },
    },
  ],

  teacher: [
    {
      popover: {
        title: "Welcome to Your Teacher Portal",
        description:
          "Here is a quick walkthrough of your Teacher Dashboard to help you manage classes, attendance, schedules, and tasks.",
        side: "over",
        align: "center",
      },
    },
    {
      element: '[data-tour="sidebar-trigger"]',
      popover: {
        title: "Portal Navigation",
        description:
          "Open or collapse the sidebar to navigate to Attendance, Examinations, Tasks, Notices, Leave Management, and Payroll.",
        side: "bottom",
        align: "start",
      },
    },
    {
      element: '[data-tour="teacher-welcome"]',
      popover: {
        title: "Your Daily Workspace",
        description:
          "See your personalized greeting and profile snapshot right at the top of your dashboard.",
        side: "bottom",
        align: "center",
      },
    },
    {
      element: '[data-tour="teacher-stats"]',
      popover: {
        title: "Teaching Summary",
        description:
          "Quickly check your total students, classes scheduled today, attendance rate, and pending tasks.",
        side: "bottom",
        align: "center",
      },
    },
    {
      element: '[data-tour="teacher-profile-card"]',
      popover: {
        title: "Personal & Professional Info",
        description:
          "Review your contact details, qualification, experience, and joining records here.",
        side: "right",
        align: "start",
      },
    },
    {
      element: '[data-tour="teacher-schedule"]',
      popover: {
        title: "Today's Class Schedule",
        description:
          "Track completed, ongoing, and upcoming classes for the day. You can replay this tour anytime with the Take Tour button.",
        side: "top",
        align: "center",
      },
    },
  ],

  student: [
    {
      popover: {
        title: "Welcome to Your Student Portal",
        description:
          "Let's take a quick tour of your Student Dashboard to help you track attendance, fees, assignments, exams, and notices.",
        side: "over",
        align: "center",
      },
    },
    {
      element: '[data-tour="sidebar-trigger"]',
      popover: {
        title: "Portal Navigation",
        description:
          "Use the sidebar to open Attendance, Fees, Examinations, Results, Tasks, Notices, Calendar, and your Profile.",
        side: "bottom",
        align: "start",
      },
    },
    {
      element: '[data-tour="student-welcome"]',
      popover: {
        title: "Your Dashboard Home",
        description:
          "Your personalized student banner gives you a quick start every time you sign in.",
        side: "bottom",
        align: "center",
      },
    },
    {
      element: '[data-tour="student-stats"]',
      popover: {
        title: "Attendance, Fees & Assignments",
        description:
          "Keep track of your attendance percentage, fee payment status, and pending assignments at a glance.",
        side: "bottom",
        align: "center",
      },
    },
    {
      element: '[data-tour="student-info"]',
      popover: {
        title: "Personal & Guardian Info",
        description:
          "Verify your contact details, blood group, and registered guardian information here.",
        side: "left",
        align: "start",
      },
    },
    {
      element: '[data-tour="student-quick-actions"]',
      popover: {
        title: "Quick Actions",
        description:
          "Download your ID card or jump to your timetable and school calendar. Replay this tour anytime from the Take Tour button.",
        side: "top",
        align: "center",
      },
    },
  ],
};

export const startDashboardTour = ({ role, force = false, onDestroyed } = {}) => {
  const normalized = normalizeTourRole(role);
  if (!normalized || normalized === "super_admin") {
    return null;
  }

  if (!force && hasCompletedDashboardTour(normalized)) {
    return null;
  }

  const rawSteps = ROLE_TOUR_STEPS[normalized] || [];
  const activeSteps = rawSteps.filter(
    (step) => !step.element || isElementVisible(step.element)
  );

  if (activeSteps.length === 0) {
    return null;
  }

  const driverObj = driver({
    showProgress: true,
    animate: true,
    allowClose: true,
    smoothScroll: true,
    overlayOpacity: 0.6,
    stagePadding: 8,
    stageRadius: 12,
    popoverClass: "karvidya-tour-popover",
    nextBtnText: "Next →",
    prevBtnText: "← Back",
    doneBtnText: "Finish",
    progressText: "{{current}} of {{total}}",
    steps: activeSteps,
    onDestroyed: () => {
      markDashboardTourCompleted(normalized);
      if (typeof onDestroyed === "function") {
        onDestroyed();
      }
    },
  });

  driverObj.drive();
  return driverObj;
};
