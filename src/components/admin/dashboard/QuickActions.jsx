import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowRight,
  Calendar,
  CreditCard,
  FileText,
  IndianRupee,
  Plus,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

// Enhanced Quick Actions Data
const quickActions = [
  {
    title: "Add Student",
    description: "New admission",
    icon: UserPlus,
    badgeBg: "bg-red-50 text-red-700 border-red-200",
    action: "/school/frontdesk/admission",
  },
  {
    title: "Create Class",
    description: "Setup classes & sections",
    icon: Plus,
    badgeBg: "bg-gray-100 text-gray-700 border-gray-200",
    action: "/school/academics/classes",
  },
  {
    title: "Schedule Event",
    description: "Timetable & Calendar",
    icon: Calendar,
    badgeBg: "bg-red-50 text-red-700 border-red-200",
    action: "/school/timetable/schedules",
  },
  {
    title: "Generate IDs",
    description: "Student & Teacher cards",
    icon: FileText,
    badgeBg: "bg-gray-100 text-gray-700 border-gray-200",
    action: "/school/id-cards/students",
  },
  {
    title: "Manage Fees",
    description: "Structures & dues",
    icon: IndianRupee,
    badgeBg: "bg-red-50 text-red-700 border-red-200",
    action: "/school/accounts/fees",
  },
  {
    title: "Staff Payroll",
    description: "Salaries & payslips",
    icon: CreditCard,
    badgeBg: "bg-gray-100 text-gray-700 border-gray-200",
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
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 tracking-tight">Quick Actions</h2>
          <p className="text-xs text-gray-500">Shortcuts to common administration tasks</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return !loading ? (
            <Card
              key={index}
              className="cursor-pointer p-0 bg-white border border-gray-200/80 hover:border-red-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group rounded-xl overflow-hidden relative"
              onClick={() => handleQuickAction(action.action)}
            >
              <CardContent className="p-4 flex flex-col justify-between h-full">
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 border ${action.badgeBg} group-hover:scale-110 transition-transform duration-300 shadow-2xs`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-sm text-gray-900 mb-1 group-hover:text-red-700 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-tight">
                    {action.description}
                  </p>
                </div>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-gray-400 group-hover:text-red-700 transition-colors">
                  <span>Open</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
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
  <Card className="rounded-xl border border-gray-200">
    <CardContent className="p-4">
      <Skeleton className="h-12 w-12 rounded-xl bg-gray-100 mb-3" />
      <Skeleton className="h-5 w-24 bg-gray-100 mb-2 rounded" />
      <Skeleton className="h-3 w-16 bg-gray-100 rounded" />
    </CardContent>
  </Card>
);

export default QuickActions;
