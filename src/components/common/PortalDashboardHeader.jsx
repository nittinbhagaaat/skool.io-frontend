import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CircleUserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import axios from "axios";
import { API_URL } from "@/utils/constants";

export default function PortalDashboardHeader({
  role = "teacher",
  school = null,
  onNoticeClick,
  onProfileClick,
}) {
  const navigate = useNavigate();
  const [schoolMeta, setSchoolMeta] = useState(school);

  useEffect(() => {
    if (school) {
      setSchoolMeta(school);
      return;
    }

    let cancelled = false;
    async function loadSchoolMeta() {
      try {
        const res = await axios.get(`${API_URL}/school/theme`);
        if (!cancelled && res.data?.success && res.data.data) {
          setSchoolMeta((prev) => ({
            ...(prev || {}),
            name: res.data.data.schoolName || prev?.name,
          }));
        }
      } catch {
        // Optional metadata; avoid showing error toasts on dashboard header
      }
    }
    loadSchoolMeta();
    return () => {
      cancelled = true;
    };
  }, [school]);

  const isTeacher = role === "teacher";
  const defaultNoticePath = isTeacher ? "/teacher/notices" : "/student/notices";
  const defaultProfilePath = isTeacher
    ? "/teacher/settings/profile"
    : "/student/settings/profile";

  const rightControls = (
    <div className="flex items-center gap-2">
      <div className="hidden sm:flex items-center gap-2 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Session:
        </span>
        <Badge
          variant="outline"
          className="bg-white border-gray-200 text-gray-900 font-bold px-2.5 py-0.5 text-xs flex items-center gap-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>{schoolMeta?.session || "2026-27"}</span>
        </Badge>
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="relative h-8 w-8 border border-gray-200 rounded-lg hover:bg-gray-100"
        onClick={onNoticeClick || (() => navigate(defaultNoticePath))}
        title="Notices"
        aria-label="Notices"
      >
        <Bell className="h-4 w-4 text-gray-600" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 border border-gray-200 rounded-lg hover:bg-gray-100"
        onClick={onProfileClick || (() => navigate(defaultProfilePath))}
        title="Profile Settings"
        aria-label="Profile Settings"
      >
        <CircleUserRound className="h-4 w-4 text-gray-600" />
      </Button>
    </div>
  );

  return (
    <CommonHeader
      title={isTeacher ? "Teacher Dashboard" : "Student Dashboard"}
      description={
        schoolMeta?.name
          ? `${schoolMeta.name}${schoolMeta.board ? ` • ${schoolMeta.board}` : ""}`
          : undefined
      }
      elements={[rightControls]}
    />
  );
}
