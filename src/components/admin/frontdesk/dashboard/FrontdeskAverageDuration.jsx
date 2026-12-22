import { Card, CardContent } from "@/components/ui/card";
import { Activity, Clock, DoorOpen, Users } from "lucide-react";
import React from "react";

const FrontdeskAverageDuration = ({ dashboardData }) => {
  const avgVisitorDuration = dashboardData?.avgVisitorDuration || {};
  const kpis = dashboardData?.kpis || {};
  const recentVisitors = Array.isArray(dashboardData?.recentVisitors)
    ? dashboardData.recentVisitors
    : [];

  const totalToday = Number(kpis?.totalVisitorsToday) || 0;
  const activeNow = Number(kpis?.activeVisitorsNow) || 0;
  const checkedOut = Math.max(totalToday - activeNow, 0);
  const completionPct =
    totalToday > 0 ? Math.round((checkedOut / totalToday) * 100) : 0;

  const topPurposes = Object.entries(
    recentVisitors.reduce((acc, v) => {
      const key = (v?.purpose || "General Visit").trim();
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl overflow-hidden bg-white flex flex-col justify-between">
      <CardContent className="p-6 flex flex-col justify-between h-full gap-5">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-2.5 rounded-xl bg-red-50 text-red-700 border border-red-100">
              <Clock className="h-5 w-5" />
            </div>
          </div>

          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
            Avg. Visitor Duration
          </p>
          <div className="text-4xl font-black text-gray-900 tracking-tight">
            {avgVisitorDuration.formatted || "--"}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Estimated time spent on campus per visitor today
          </p>
        </div>

        <div className="space-y-3 pt-4 border-t border-gray-100">
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-purple-50/70 border border-purple-100 p-2.5">
              <div className="flex items-center gap-1.5 text-purple-700 font-semibold">
                <Users className="h-3.5 w-3.5" />
                Active Now
              </div>
              <p className="text-lg font-extrabold text-gray-900 mt-0.5">{activeNow}</p>
            </div>
            <div className="rounded-lg bg-gray-50 border border-gray-200/70 p-2.5">
              <div className="flex items-center gap-1.5 text-gray-600 font-semibold">
                <DoorOpen className="h-3.5 w-3.5" />
                Checked Out
              </div>
              <p className="text-lg font-extrabold text-gray-900 mt-0.5">{checkedOut}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-gray-500">
              <span>Checkout Completion</span>
              <span className="font-bold text-gray-700">{completionPct}%</span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-red-700 rounded-full transition-all duration-300"
                style={{ width: `${completionPct}%` }}
              />
            </div>
          </div>

          {topPurposes.length > 0 && (
            <div className="space-y-1.5 pt-2 border-t border-gray-100">
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Common Visit Reasons
              </p>
              <div className="flex flex-wrap gap-1.5">
                {topPurposes.map(([purpose, count]) => (
                  <span
                    key={purpose}
                    className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-gray-100 text-gray-700"
                  >
                    {purpose}
                    <strong className="text-gray-900">({count})</strong>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default FrontdeskAverageDuration;
