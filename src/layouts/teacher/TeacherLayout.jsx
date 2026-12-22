import { useEffect } from "react";
import { TeacherSidebar } from "@/components/teacher/sidebar/TeacherSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";
import PortalSearchBar from "@/components/common/PortalSearchBar";
import { getTeacherProfile } from "@/services/teacher.service";
import { syncTeacherOperatorSession } from "@/utils/operatorPermissions";

export default function TeacherLayout() {
  useEffect(() => {
    let active = true;
    const syncProfile = async () => {
      try {
        const profile = await getTeacherProfile();
        if (active && profile && typeof profile === "object" && "_id" in profile) {
          syncTeacherOperatorSession(profile);
        }
      } catch {
        // Ignore background sync failures
      }
    };
    syncProfile();
    return () => {
      active = false;
    };
  }, []);

  document.title = "Teacher | KarVidya";
  return (
    <SidebarProvider className="school-portal">
      <TeacherSidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50">
        <div className="h-12 bg-white/95 backdrop-blur-xs border-b border-gray-200/80 px-4 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-2.5 min-w-0">
            <SidebarTrigger
              data-tour="sidebar-trigger"
              className="size-8 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-700 transition-colors shrink-0"
            />
            <span className="h-4 w-px bg-gray-200 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 truncate">
              Teacher Portal
            </span>
          </div>
          <PortalSearchBar />
        </div>
        <Outlet />
      </main>
    </SidebarProvider>
  );
}
