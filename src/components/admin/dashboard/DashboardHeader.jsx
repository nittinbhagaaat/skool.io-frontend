import { getAllSessions, updateSession } from "@/services/session.service";
import { Skeleton } from "@/components/ui/skeleton";
import { SCHOOL_PATH, getImageUrl } from "@/utils/constants";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Calendar, ShieldCheck, Sparkles } from "lucide-react";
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

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mb-8 p-6 rounded-2xl bg-white border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden">
      {/* Decorative accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-red-700"></div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        <div className="flex items-center gap-4">
          {loading ? (
            <Skeleton className="h-16 w-16 rounded-2xl bg-gray-100" />
          ) : (
            <div className="relative group">
              <img
                src={getImageUrl(
                  school?.logo ||
                    "studentImage-1764665530923-749694668-1764665530923-94411078.png",
                  SCHOOL_PATH
                )}
                alt="School Logo"
                className="h-16 w-16 rounded-2xl object-cover shadow-md border border-gray-100 p-1 bg-white group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute -bottom-1 -right-1 bg-red-700 text-white p-1 rounded-full shadow">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
            </div>
          )}

          <div>
            {loading ? (
              <div className="space-y-2">
                <Skeleton className="h-8 w-64 bg-gray-100 rounded-lg" />
                <Skeleton className="h-4 w-40 bg-gray-100 rounded-lg" />
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                    {school?.name || "School Portal"}
                  </h1>
                </div>
                <p className="text-sm text-gray-500 font-medium flex items-center gap-2 mt-0.5">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" />
                  <span>{currentDate}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-red-700 font-semibold">Admin Overview</span>
                </p>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {!loading ? (
            <div className="flex items-center gap-2 bg-gray-50/80 p-2.5 rounded-xl border border-gray-200/60">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider pl-1">
                Academic Session:
              </span>
              <Badge
                variant="outline"
                className="bg-white border-red-200 text-gray-900 font-bold px-3 py-1 text-sm shadow-2xs flex items-center gap-2"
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
            <Skeleton className="h-10 w-48 bg-gray-100 rounded-xl" />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
