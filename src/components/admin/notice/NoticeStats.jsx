import React from "react";
import { Bell, GraduationCap, Pin, UserCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const NoticeStats = ({ audienceFilter, setAudienceFilter, statistics }) => {
  const cards = [
    {
      key: "all",
      label: "All Notices",
      count: statistics.all || 0,
      icon: Bell,
      iconWrap: "bg-[var(--color-primary-light)] text-[var(--color-primary)]",
      clickable: true,
    },
    {
      key: "everyone",
      label: "For Everyone",
      count: statistics.everyone || 0,
      icon: Users,
      iconWrap: "bg-purple-50 text-purple-700",
      clickable: true,
    },
    {
      key: "teacher",
      label: "Teachers Only",
      count: statistics.teacher || 0,
      icon: GraduationCap,
      iconWrap: "bg-blue-50 text-blue-700",
      clickable: true,
    },
    {
      key: "student",
      label: "Students Only",
      count: statistics.student || 0,
      icon: UserCheck,
      iconWrap: "bg-emerald-50 text-emerald-700",
      clickable: true,
    },
    {
      key: "pinned",
      label: "Pinned",
      count: statistics.pinned || 0,
      icon: Pin,
      iconWrap: "bg-amber-50 text-amber-700",
      clickable: false,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {cards.map((item) => {
        const Icon = item.icon;
        const isActive = item.clickable && audienceFilter === item.key;
        return (
          <Card
            key={item.key}
            onClick={item.clickable ? () => setAudienceFilter(item.key) : undefined}
            className={`border shadow-xs bg-white rounded-xl transition-all ${
              item.clickable ? "cursor-pointer hover:border-gray-300" : ""
            } ${
              isActive
                ? "ring-2 ring-[var(--color-primary)] border-[var(--color-primary)] bg-[var(--color-primary-light)]/30"
                : "border-gray-200"
            }`}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${item.iconWrap}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-gray-500 truncate">
                  {item.label}
                </p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">
                  {item.count}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default NoticeStats;
