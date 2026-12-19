import { HomeIcon, InfoIcon, PhoneIcon, TrendingUpIcon } from "lucide-react";

export const publicMenuItems = [
  { title: "Home", path: "/", icon: HomeIcon },
  { title: "Features", path: "/features", icon: TrendingUpIcon },
  { title: "About", path: "/about", icon: InfoIcon },
  { title: "Contact", path: "/contact", icon: PhoneIcon },
];

export const PUBLIC_BRAND = {
  namePrefix: "Kar",
  nameAccent: "Vidya",
  fullName: "KarVidya",
  tagline: "School ERP & Academic Suite",
  supportEmail: "support@karvidya.in",
  contactEmail: "hello@karvidya.in",
  phone: "+91 91039 37527",
  phoneHref: "tel:+919103937527",
  hours: ["Mon - Fri: 9:00 AM - 6:00 PM IST", "Sat: 10:00 AM - 4:00 PM IST"],
  metrics: {
    schools: "500+",
    students: "50K+",
    teachers: "3.5K+",
    uptime: "99.9%",
  },
};

export function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getDashboardPath(user) {
  if (!user) return "/login";
  switch (user.role) {
    case "SUPER_ADMIN":
      return "/admin";
    case "SCHOOL":
    case "OPERATOR":
      return "/school";
    case "TEACHER":
      return "/teacher";
    case "STUDENT":
      return "/student";
    default:
      return "/school";
  }
}

export function isPublicNavActive(pathname, itemPath) {
  if (itemPath === "/") {
    return pathname === "/";
  }
  return pathname === itemPath || pathname.startsWith(`${itemPath}/`);
}
