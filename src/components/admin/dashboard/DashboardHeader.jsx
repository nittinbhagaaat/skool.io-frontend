import { getAllSessions, updateSession } from "@/services/session.service";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";
import { Badge } from "@/components/ui/badge";
import AdminEditSession from "./AdminEditSession";
import CommonHeader from "@/components/common/CommonHeader";

const DashboardHeader = ({ school, getSchoolData, loading }) => {
  async function handleEditSession(session) {
    try {
      let isUpdated = await updateSession({ session });
      if (isUpdated) {
        await getSchoolData();
      }
    } catch (err) {
      console.log(err);
    }
  }

  const sessionControl = !loading ? (
    <div className="flex items-center gap-2 bg-gray-50/80 px-2.5 py-1 rounded-lg border border-gray-200/70">
      <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
        Session:
      </span>
      <Badge
        variant="outline"
        className="bg-white border-red-200 text-gray-900 font-bold px-2.5 py-0.5 text-xs shadow-2xs flex items-center gap-1.5"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>{school?.session || "Not set"}</span>
        <AdminEditSession
          fetchSessions={getAllSessions}
          session={school?.session}
          handleEditSession={handleEditSession}
        />
      </Badge>
    </div>
  ) : (
    <Skeleton className="h-8 w-40 bg-gray-100 rounded-lg" />
  );

  return (
    <div className="mb-6">
      <CommonHeader title="Dashboard" elements={[sessionControl]} />
    </div>
  );
};

export default DashboardHeader;
