import { AdminSidebar } from "@/components/admin/sidebar/AdminSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getSchool } from "@/services/school.service";
import { getTeacherProfile } from "@/services/teacher.service";
import { AlertCircle } from "lucide-react";
import PortalSearchBar from "@/components/common/PortalSearchBar";
import { styles } from "@/theme/styles";
import {
  isDualTeacherOperator,
  syncTeacherOperatorSession,
} from "@/utils/operatorPermissions";

export default function AdminLayout() {
  const [isPaymentDue, setIsPaymentDue] = useState(false);

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const isTeacherOperator = isDualTeacherOperator(user);
  const portalLabel =
    user.role === "OPERATOR" || isTeacherOperator
      ? "Operator Portal"
      : "Admin Portal";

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

    const syncTeacher = async () => {
      try {
        const profile = await getTeacherProfile();
        if (profile && typeof profile === "object" && "_id" in profile) {
          syncTeacherOperatorSession(profile);
        }
      } catch {
        // Ignore background sync failures
      }
    };

    if (user.role === "SCHOOL") {
      fetchSchool();
    } else if (user.role === "TEACHER") {
      syncTeacher();
    }
  }, [user.role]);

  document.title = `${portalLabel} | KarVidya`;

  return (
    <SidebarProvider className="school-portal">
      <AdminSidebar />
      <main className={styles.mainShell}>
        {isPaymentDue && (
          <div className={styles.alert.paymentDue}>
            <AlertCircle className="w-5 h-5 mr-3 text-red-600 shrink-0 animate-pulse" />
            <span className="block sm:inline font-medium">
              Payment Overdue! Please clear your pending monthly bills to avoid service interruption.
            </span>
          </div>
        )}

        <div className={styles.topBar}>
          <div className="flex items-center gap-2.5 min-w-0">
            <SidebarTrigger
              data-tour="sidebar-trigger"
              className={styles.sidebar.trigger}
            />
            <span className="h-4 w-px bg-gray-200 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 truncate">
              {portalLabel}
            </span>
          </div>
          <PortalSearchBar />
        </div>
        <Outlet />
      </main>
    </SidebarProvider>
  );
}
