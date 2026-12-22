import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays, DoorOpen, FileText, IndianRupee, UserCheck } from "lucide-react";
import React from "react";

const FrontdeskKpiCards = ({ dashboardData }) => {
  const kpis = dashboardData?.kpis || {};

  const collected = Number(kpis?.totalFeesCollectedMonth) || 0;
  const pending = Number(kpis?.totalPendingFeesThisMonth) || 0;
  const totalFeePool = collected + pending;
  const collectionRate =
    totalFeePool > 0 ? Math.round((collected / totalFeePool) * 100) : 0;

  const kpisData = [
    {
      title: "Admissions (Month)",
      value: kpis?.totalAdmissionsMonth ?? 0,
      subtext: `${kpis?.totalEnquiriesMonth ?? 0} enquiries recorded this month`,
      icon: FileText,
      badgeStyle: "bg-blue-50 text-blue-600 border-blue-100",
    },
    {
      title: "Live Enquiries",
      value: kpis?.liveEnquiries ?? 0,
      subtext: `${kpis?.newWebsiteContacts ?? 0} new website contact leads`,
      icon: CalendarDays,
      badgeStyle: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
    {
      title: "Fees Collected (Month)",
      value: `₹${collected.toLocaleString("en-IN")}`,
      subtext:
        totalFeePool > 0
          ? `${collectionRate}% of current month dues settled`
          : "Fee receipts this month",
      icon: IndianRupee,
      badgeStyle: "bg-amber-50 text-amber-600 border-amber-100",
    },
    {
      title: "Fees Pending (Month)",
      value: `₹${pending.toLocaleString("en-IN")}`,
      subtext: "Pending & overdue monthly dues",
      icon: IndianRupee,
      badgeStyle: "bg-rose-50 text-rose-600 border-rose-100",
    },
    {
      title: "Active Campus Visitors",
      value: kpis?.activeVisitorsNow || 0,
      subtext: "Currently checked in",
      icon: UserCheck,
      badgeStyle: "bg-purple-50 text-purple-600 border-purple-100",
      livePulse: true,
    },
    {
      title: "Total Visitors Today",
      value: kpis?.totalVisitorsToday ?? 0,
      subtext: `${Math.max((kpis?.totalVisitorsToday || 0) - (kpis?.activeVisitorsNow || 0), 0)} already checked out`,
      icon: DoorOpen,
      badgeStyle: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {kpisData.map((kpi, index) => {
        const Icon = kpi.icon;
        return (
          <Card
            key={index}
            className="bg-white border p-0 border-gray-200/80 shadow-2xs rounded-xl overflow-hidden"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 pt-4 px-5">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-1.5">
                <span>{kpi.title}</span>
                {kpi.livePulse && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
                  </span>
                )}
              </CardTitle>
              <div className={`p-2.5 rounded-xl border ${kpi.badgeStyle}`}>
                <Icon className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent className="px-5 pb-4">
              <div className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
                {kpi.value}
              </div>
              <div className="text-xs text-gray-500 font-medium">
                {kpi.subtext}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default FrontdeskKpiCards;
