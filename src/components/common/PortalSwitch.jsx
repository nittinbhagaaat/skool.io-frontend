import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { GraduationCap, ShieldCheck } from "lucide-react";
import { isDualTeacherOperator } from "@/utils/operatorPermissions";

export default function PortalSwitch({ variant = "segmented" }) {
  const [syncVersion, setSyncVersion] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleSync = () => setSyncVersion((v) => v + 1);
    window.addEventListener("user-permissions-updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("user-permissions-updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  void syncVersion;

  let user = null;
  try {
    user = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    user = null;
  }

  if (!isDualTeacherOperator(user)) {
    return null;
  }

  const inOperatorPortal = location.pathname.startsWith("/school");

  if (variant === "sidebar") {
    const targetPath = inOperatorPortal ? "/teacher" : "/school";
    const Icon = inOperatorPortal ? GraduationCap : ShieldCheck;
    const label = inOperatorPortal
      ? "Switch to Teacher Portal"
      : "Switch to Operator Portal";

    return (
      <button
        type="button"
        onClick={() => navigate(targetPath)}
        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold border border-primary/30 bg-primary/10 text-primary hover:bg-primary hover:text-white! transition-all cursor-pointer"
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Portal Switcher"
      className="inline-flex items-center rounded-lg border border-gray-200 bg-gray-100/80 p-0.5 shrink-0"
    >
      <button
        type="button"
        aria-pressed={!inOperatorPortal}
        onClick={() => navigate("/teacher")}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
          !inOperatorPortal
            ? "bg-white text-red-700 shadow-2xs"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        <GraduationCap className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">Teacher Portal</span>
        <span className="sm:hidden">Teacher</span>
      </button>
      <button
        type="button"
        aria-pressed={inOperatorPortal}
        onClick={() => navigate("/school")}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
          inOperatorPortal
            ? "bg-white text-red-700 shadow-2xs"
            : "text-gray-600 hover:text-gray-900"
        }`}
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
        <span className="hidden sm:inline">Operator Portal</span>
        <span className="sm:hidden">Operator</span>
      </button>
    </div>
  );
}
