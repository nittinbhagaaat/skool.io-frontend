import { AdminSidebar } from "@/components/admin/sidebar/AdminSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSchool } from "@/services/school.service";
import { AlertCircle } from "lucide-react";

export default function AdminLayout() {
  const [isPaymentDue, setIsPaymentDue] = useState(false);

  useEffect(() => {
    const fetchSchool = async () => {
      try {
        const school = await getSchool();
        if (school && school.isPaymentDue) {
          setIsPaymentDue(true);
        }
      } catch (error) {
        console.error("Failed to fetch school details for billing check", error);
      }
    };
    
    // Only check if logged in as school owner/admin
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (user.role === "SCHOOL") {
      fetchSchool();
    }
  }, []);

  document.title = "Admin | KarVidya";
  return (
    <SidebarProvider className="school-portal">
      <AdminSidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50 relative">
        
        {isPaymentDue && (
          <div className="bg-red-50 border-b border-red-200 text-red-700 px-4 py-3 flex items-center shadow-sm z-50 sticky top-0 w-full animate-in slide-in-from-top duration-500">
            <AlertCircle className="w-5 h-5 mr-3 text-red-600 shrink-0 animate-pulse" />
            <span className="block sm:inline font-medium">Payment Overdue! Please clear your pending monthly bills to avoid service interruption.</span>
          </div>
        )}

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
