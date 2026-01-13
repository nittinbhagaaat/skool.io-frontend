import { Card, CardContent } from "@/components/ui/card";
import { Bell, PersonStanding, Plus, UserPlus } from "lucide-react";
import React, { Activity } from "react";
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
      description: "Register student",
      icon: UserPlus,
      color: "bg-red-700 hover:bg-red-800",
      action: "/school/frontdesk/admission",
    },
    {
      title: "Add Visitor",
      description: "Log new visitor",
      icon: Plus,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "/school/frontdesk/visitors",
    },
    {
      title: "New Enquiry",
      description: "Record enquiry",
      icon: Bell,
      color: "bg-red-700 hover:bg-red-800",
      action: "/school/frontdesk/enquiry",
    },
    {
      title: "View Students",
      description: "All students",
      icon: PersonStanding,
      color: "bg-gray-700 hover:bg-gray-800",
      action: "/school/user-management/students",
    },
  ];
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        <Activity className="h-5 w-5 text-red-700" />
        Quick Actions
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Card
              key={index}
              className="p-0 cursor-pointer hover:shadow-2xl transition-all duration-300 border border-gray-200 hover:border-red-400 group overflow-hidden"
              onClick={() => handleQuickAction(action.action)}
            >
              <CardContent className="p-6 text-center relative">
                <div className="absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <div
                  className={`inline-flex p-3 rounded-lg text-white mb-4 ${action.color} group-hover:rotate-45 transition-transform duration-200 shadow-lg`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-base text-gray-900 mb-1">
                  {action.title}
                </h3>
                <p className="text-xs text-gray-600">{action.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default FrontdeskQuickActions;
