import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Bell, HelpCircle, Plus, UserPlus, Users } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const FrontdeskQuickActions = () => {
  const navigate = useNavigate();
  const handleQuickAction = (action) => {
    navigate(action);
  };

  // Quick Actions Data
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
      description: "Record lead / enquiry",
      icon: HelpCircle,
      badgeBg: "bg-amber-50 text-amber-700 border-amber-200",
      action: "/school/frontdesk/enquiry",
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
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Quick Actions</h2>
          <p className="text-xs text-gray-500">Shortcuts to common administration tasks</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card
              key={index}
              className="cursor-pointer p-0 bg-white border border-gray-200/80 hover:border-red-300 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group rounded-xl overflow-hidden"
              onClick={() => handleQuickAction(action.action)}
            >
              <CardContent className="p-4 flex flex-col justify-between h-full">
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 border ${action.badgeBg} group-hover:scale-110 transition-transform duration-300 shadow-2xs`}
                  >
                    <Icon className="h-5 w-5" />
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
