import { StudentSidebar } from "@/components/student/sidebar/StudentSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

export default function StudentLayout() {
  document.title = "Student | KarVidya";
  return (
    <SidebarProvider className="school-portal">
      <StudentSidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <SidebarTrigger
          data-tour="sidebar-trigger"
          className={
            "p-5 rounded-none bg-red-700 text-white hover:rounded hover:bg-red-700 hover:translate-x-0.5 hover:text-white"
          }
        />
        <Outlet />
      </main>
    </SidebarProvider>
  );
}
