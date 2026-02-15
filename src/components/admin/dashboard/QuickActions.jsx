import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Calendar,
  FileText,
  IndianRupee,
  Plus,
  SearchSlashIcon,
  UserPlus,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

// Quick Actions Data
const quickActions = [
  {
    title: "Add Student",
    description: "Register new student",
    icon: UserPlus,
    color: "bg-red-700 hover:bg-red-800",
    action: "/school/frontdesk/admission",
  },
  {
    title: "Create Class",
    description: "Setup new class",
    icon: Plus,
    color: "bg-gray-700 hover:bg-gray-800",
    action: "/school/academics/classes",
  },
  {
    title: "Schedule Event",
    description: "Add to calendar",
    icon: Calendar,
    color: "bg-red-700 hover:bg-red-800",
    action: "/school/timetable/schedules",
  },
  {
    title: "Generate IDs",
    description: "Create Student ID Cards",
    icon: FileText,
    color: "bg-gray-700 hover:bg-gray-800",
    action: "/school/id-cards/students",
  },
  {
    title: "Manage Fees",
    description: "Fees handling",
    icon: IndianRupee,
    color: "bg-red-700 hover:bg-red-800",
    action: "/school/accounts/fees",
  },
  {
    title: "Manage Payrolls",
    description: "Payroll handling",
    icon: SearchSlashIcon,
    color: "bg-gray-700 hover:bg-gray-800",
    action: "/school/accounts/payroll",
  },
];

const QuickActions = ({ loading }) => {
  const navigate = useNavigate();

  const handleQuickAction = (action) => {
    navigate(action);
  };
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return !loading ? (
            <Card
              key={index}
              className="cursor-pointer hover:shadow-xl transition-all duration-200 border-gray-200 hover:border-red-700 group"
              onClick={() => handleQuickAction(action.action)}
            >
              <CardContent className="p-4 text-center">
                <div
                  className={`inline-flex p-3 rounded-lg text-white mb-3 ${action.color} group-hover:scale-105 group-hover:rotate-25 transition-transform duration-200`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-medium text-sm text-gray-900 mb-1">
                  {action.title}
                </h3>
                <p className="text-xs text-gray-600">{action.description}</p>
              </CardContent>
            </Card>
          ) : (
            <SkeletonShade key={index} />
          );
        })}
      </div>
    </div>
  );
};

const SkeletonShade = () => (
  <Card>
    <CardContent className="text-center">
      <div
        className={`inline-flex mb-3 rounded-lg group-hover:scale-105 group-hover:rotate-25 transition-transform duration-200`}
      >
        <Skeleton className={"h-12 w-12 bg-red-100"} />
      </div>
      <h3 className="font-medium text-sm text-gray-900 mb-1">
        <Skeleton className={"h-7 w-full bg-red-100"} />
      </h3>
      <p className="text-xs text-gray-600 mt-3">
        <Skeleton className={"h-4 w-full bg-red-100"} />
      </p>
    </CardContent>
  </Card>
);

export default QuickActions;
