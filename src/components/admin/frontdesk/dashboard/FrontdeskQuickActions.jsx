import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, HelpCircle, MessageSquare, Plus, UserPlus, Users } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const FrontdeskQuickActions = ({ dashboardData }) => {
  const navigate = useNavigate();
  const newWebsiteContacts = dashboardData?.kpis?.newWebsiteContacts || 0;

  const quickActions = [
    {
      title: "New Admission",
      description: "Register new student",
      icon: UserPlus,
      badgeBg: "bg-red-50 text-red-700 border-red-200",
      action: "/school/frontdesk/admission",
    },
    {
      title: "Add Visitor",
      description: "Log campus visitor",
      icon: Plus,
      badgeBg: "bg-purple-50 text-purple-700 border-purple-200",
      action: "/school/frontdesk/visitors",
    },
    {
      title: "New Enquiry",
      description: "Record admission lead",
      icon: HelpCircle,
      badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
      action: "/school/frontdesk/enquiry",
    },
    {
      title: "Website Contacts",
      description: "Review public web leads",
      icon: MessageSquare,
      badgeBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      action: "/school/frontdesk/website-contacts",
      countBadge: newWebsiteContacts > 0 ? `${newWebsiteContacts} New` : null,
    },
    {
      title: "View Students",
      description: "Browse student directory",
      icon: Users,
      badgeBg: "bg-blue-50 text-blue-700 border-blue-200",
      action: "/school/user-management/students",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900 tracking-tight">Quick Actions</h2>
          <p className="text-xs text-gray-500">Shortcuts to front-office workflows</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card
              key={index}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  navigate(action.action);
                }
              }}
              className="cursor-pointer p-0 bg-white border border-gray-200/80 hover:border-red-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group rounded-xl overflow-hidden"
              onClick={() => navigate(action.action)}
            >
              <CardContent className="p-4 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border ${action.badgeBg} group-hover:scale-105 transition-transform duration-200`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    {action.countBadge && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                        {action.countBadge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-sm text-gray-900 mb-0.5 group-hover:text-red-700 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-snug">{action.description}</p>
                </div>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-gray-400 group-hover:text-red-700 transition-colors">
                  <span>Open</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default FrontdeskQuickActions;
