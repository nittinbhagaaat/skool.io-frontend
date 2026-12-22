import { getAllSessions, updateSession } from "@/services/session.service";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminEditSession from "./AdminEditSession";
import CommonHeader from "@/components/common/CommonHeader";

const DashboardHeader = ({ school, getSchoolData, loading }) => {
  const navigate = useNavigate();

  async function handleEditSession(session) {
    try {
      const isUpdated = await updateSession({ session });
      if (isUpdated) {
        await getSchoolData();
      }
    } catch (err) {
      console.error(err);
    }
  }

  const controls = !loading ? (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-2 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-200">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Session:
        </span>
        <Badge
          variant="outline"
          className="bg-white border-gray-200 text-gray-900 font-bold px-2.5 py-0.5 text-xs flex items-center gap-1.5"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>{school?.session || "Not set"}</span>
          <AdminEditSession
            fetchSessions={getAllSessions}
            session={school?.session}
            handleEditSession={handleEditSession}
          />
        </Badge>
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => navigate("/school/settings/profile")}
        className="h-8 gap-1.5 text-xs"
      >
        <Building2 className="h-3.5 w-3.5" />
        School Profile
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={getSchoolData}
        disabled={loading}
        className="h-8 gap-1.5 text-xs"
      >
        <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
        Refresh
      </Button>
    </div>
  ) : (
    <Skeleton className="h-8 w-56 bg-gray-100 rounded-lg" />
  );

  return (
    <div className="mb-6">
      <CommonHeader
        title="Dashboard"
        description={
          school?.name
            ? `${school.name}${school.principalName ? ` • Principal: ${school.principalName}` : ""}`
            : "School operations, finances, attendance & academic command center"
        }
        elements={[controls]}
      />
    </div>
  );
};

export default DashboardHeader;
