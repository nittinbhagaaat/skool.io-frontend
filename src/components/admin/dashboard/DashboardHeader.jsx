import { getAllSessions, updateSession } from "@/services/session.service";
import { Skeleton } from "@/components/ui/skeleton";
import { SCHOOL_PATH } from "@/utils/constants";
import React from "react";
import { Badge } from "@/components/ui/badge";
import AdminEditSession from "./AdminEditSession";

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
  return (
    <div className="mb-8 shadow-sm p-6 rounded-2xl outline outline-red-700">
      <div className="flex flex-col lg:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
            {school?.name ? (
              <div className="flex items-center gap-3">
                <img
                  src={`${SCHOOL_PATH}/${
                    school?.logo ||
                    "studentImage-1764665530923-749694668-1764665530923-94411078.png"
                  }`}
                  alt=""
                  className="h-12 w-12 rounded-full shadow-xl border-2 border-red-200"
                />
                <p className="text-red-800 [text-shadow:1px_1px_0px_rgba(255,200,0,0.8)]">
                  {school?.name}
                </p>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Skeleton className="h-12 w-12 rounded-full bg-red-100" />
                <Skeleton
                  className={
                    "h-10 w-70 sm:w-100 lg:w-150 rounded-xl bg-red-100"
                  }
                />
              </div>
            )}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {!loading ? (
            <Badge
              variant="outline"
              className="border-red-700 text-red-700 flex-1"
            >
              Session:{" "}
              <span
                className={`font-bold ${
                  school?.session ? "text-green-600" : "text-blue-600"
                }`}
              >
                {school?.session || "Create session"}
              </span>
              <AdminEditSession
                fetchSessions={getAllSessions}
                session={school?.session}
                handleEditSession={handleEditSession}
              />
            </Badge>
          ) : (
            <Skeleton className={"h-10 w-40 bg-red-100"} />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
