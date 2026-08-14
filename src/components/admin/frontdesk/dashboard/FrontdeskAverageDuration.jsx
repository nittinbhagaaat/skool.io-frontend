import { Card, CardContent } from "@/components/ui/card";
import { Activity, Clock } from "lucide-react";
import React from "react";

const FrontdeskAverageDuration = ({ dashboardData }) => {
  const avgVisitorDuration = dashboardData?.avgVisitorDuration || {};

  return (
    <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white flex flex-col justify-between">
      <CardContent className="p-6 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-xl bg-red-50 text-red-700">
              <Clock className="h-6 w-6" />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              <Activity className="h-3.5 w-3.5" />
              <span>Live Avg</span>
            </div>
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
            Avg. Visitor Duration
          </p>
          <div className="text-4xl font-black text-gray-900 tracking-tight my-2">
            {avgVisitorDuration.formatted || "--"}
          </div>
        </div>
        <p className="text-xs text-gray-500 font-medium pt-4 border-t border-gray-100">
          Estimated average time spent on campus today per logged visitor
        </p>
      </CardContent>
    </Card>
  );
};

export default FrontdeskAverageDuration;
