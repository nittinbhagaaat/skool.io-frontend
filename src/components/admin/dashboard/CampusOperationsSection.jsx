import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  ArrowRight,
  Bell,
  Calendar,
  HandCoins,
  LampDesk,
  PersonStanding,
  Wallet,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { formatDisplayDate, formatInr } from "@/utils/profileFormatters";

export default function CampusOperationsSection({ school, loading }) {
  const navigate = useNavigate();
  const ops = school?.operationalSummary || {};
  const recentNotices = ops.recentNotices || [];
  const upcomingSchedules = ops.upcomingSchedules || [];

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 my-4">
        <Skeleton className="h-44 rounded-xl bg-gray-100" />
        <Skeleton className="h-44 rounded-xl bg-gray-100" />
        <Skeleton className="h-44 rounded-xl bg-gray-100" />
      </div>
    );
  }

  return (
    <div className="space-y-4 my-4">
      {/* Department Workspaces & Pending Attention Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <Card
          onClick={() => navigate("/school/hr/leave")}
          className="cursor-pointer bg-white border border-[var(--color-border)] hover:border-[var(--color-primary)]/40 transition-all shadow-2xs p-0 rounded-xl"
        >
          <CardContent className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Leave Approvals
                </p>
                <p className="text-xl font-bold text-gray-900">
                  {ops.pendingLeavesCount || 0} Pending
                </p>
                <p className="text-xs text-gray-500">Review student & faculty requests</p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400 shrink-0" />
          </CardContent>
        </Card>

        <Card
          onClick={() => navigate("/school/accounts/fees")}
          className="cursor-pointer bg-white border border-[var(--color-border)] hover:border-[var(--color-primary)]/40 transition-all shadow-2xs p-0 rounded-xl"
        >
          <CardContent className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-50 text-[var(--color-primary)]">
                <Wallet className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Pending Fee Dues
                </p>
                <p className="text-xl font-bold text-gray-900">
                  {formatInr(ops.pendingFeesAmount || 0)}
                </p>
                <p className="text-xs text-gray-500">
                  {ops.pendingFeesCount || 0} invoice(s) • {ops.overdueFeesCount || 0} overdue
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-gray-400 shrink-0" />
          </CardContent>
        </Card>

        <Card className="bg-white border border-[var(--color-border)] shadow-2xs p-0 rounded-xl">
          <CardContent className="p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
              Department Workspaces
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => navigate("/school/frontdesk")}
                className="h-8 text-xs gap-1.5"
              >
                <LampDesk className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                Front Desk
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => navigate("/school/hr")}
                className="h-8 text-xs gap-1.5"
              >
                <PersonStanding className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                HR Portal
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => navigate("/school/accounts")}
                className="h-8 text-xs gap-1.5"
              >
                <HandCoins className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                Accounts
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Notices & Upcoming Schedules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <Card className="border border-[var(--color-border)] bg-white shadow-2xs rounded-xl">
          <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <div className="p-2 rounded-lg bg-red-50 text-[var(--color-primary)]">
                  <Bell className="h-4 w-4" />
                </div>
                <span>Recent Notices & Circulars</span>
              </CardTitle>
              <CardDescription className="text-xs mt-0.5">
                Latest campus announcements
              </CardDescription>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => navigate("/school/academics/notices")}
              className="h-7 text-xs gap-1"
            >
              Manage <ArrowRight className="h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5">
            {recentNotices.length > 0 ? (
              recentNotices.map((notice) => (
                <div
                  key={notice._id}
                  onClick={() => navigate("/school/academics/notices")}
                  className="cursor-pointer p-3 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-[var(--color-primary)]/40 transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-gray-900 truncate">
                      {notice.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      Audience: {notice.audience || "all"} • {formatDisplayDate(notice.createdAt)}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[11px] capitalize bg-white shrink-0">
                    {notice.priority || "normal"}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-6">
                No notices posted yet.
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="border border-[var(--color-border)] bg-white shadow-2xs rounded-xl">
          <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-3 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-bold flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-700">
                  <Calendar className="h-4 w-4" />
                </div>
                <span>Upcoming School Schedule</span>
              </CardTitle>
              <CardDescription className="text-xs mt-0.5">
                Holidays, events, exams & meetings
              </CardDescription>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => navigate("/school/timetable/calendar")}
              className="h-7 text-xs gap-1"
            >
              Calendar <ArrowRight className="h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent className="p-4 space-y-2.5">
            {upcomingSchedules.length > 0 ? (
              upcomingSchedules.map((ev) => (
                <div
                  key={ev._id}
                  onClick={() => navigate("/school/timetable/calendar")}
                  className="cursor-pointer p-3 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-[var(--color-primary)]/40 transition-colors flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-gray-900 truncate">
                      {ev.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDisplayDate(ev.date || ev.validFrom)}{" "}
                      {ev.allDay
                        ? "• All Day"
                        : ev.startTime
                        ? `• ${ev.startTime}–${ev.endTime}`
                        : ""}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[11px] capitalize bg-white shrink-0">
                    {ev.type || "event"}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-6">
                No upcoming scheduled events.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
