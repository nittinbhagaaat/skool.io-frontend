import React, { useEffect, useState } from "react";
import { getSchool } from "@/services/school.service";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CircleUserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";

export default function PortalDashboardHeader({
  role = "teacher",
  onNoticeClick,
  onProfileClick,
}) {
  const navigate = useNavigate();
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSchoolData() {
      try {
        setLoading(true);
        const data = await getSchool();
        setSchool(data || {});
      } catch (err) {
        console.error(
          "Error fetching school data in PortalDashboardHeader:",
          err
        );
      } finally {
        setLoading(false);
      }
    }
    fetchSchoolData();
  }, []);

  const isTeacher = role === "teacher";
  const defaultNoticePath = isTeacher ? "/teacher/notices" : "/student/notices";
  const defaultProfilePath = isTeacher ? "/teacher/profile" : "/student/profile";

  const rightControls = (
    <div className="flex items-center gap-2">
      {!loading ? (
        <div className="flex items-center gap-2 bg-gray-50/80 px-2.5 py-1 rounded-lg border border-gray-200/70">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            Session:
          </span>
          <Badge
            variant="outline"
            className="bg-white border-red-200 text-gray-900 font-bold px-2.5 py-0.5 text-xs shadow-2xs flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{school?.session || "2025-2026"}</span>
          </Badge>
        </div>
      ) : (
        <Skeleton className="h-8 w-36 bg-gray-100 rounded-lg" />
      )}

      <Button
        variant="ghost"
        size="icon"
        className="relative h-8 w-8 border border-gray-200 rounded-lg hover:bg-gray-100"
        onClick={onNoticeClick || (() => navigate(defaultNoticePath))}
        title="Notices"
      >
        <Bell className="h-4 w-4 text-gray-600" />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-600 rounded-full"></span>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 border border-gray-200 rounded-lg hover:bg-gray-100"
        onClick={onProfileClick || (() => navigate(defaultProfilePath))}
        title="Profile"
      >
        <CircleUserRound className="h-4 w-4 text-gray-600" />
      </Button>
    </div>
  );

  return (
    <div className="mb-4">
      <CommonHeader title="Dashboard" elements={[rightControls]} />
    </div>
  );
}
