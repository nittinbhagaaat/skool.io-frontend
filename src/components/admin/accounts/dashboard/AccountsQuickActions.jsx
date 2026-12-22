import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import {
  CreditCard,
  ArrowDownRight,
  ArrowUpRight,
  Wallet,
  IndianRupee,
  ChevronRight,
} from "lucide-react";

export default function AccountsQuickActions() {
  const actions = [
    {
      title: "Fee Collection",
      description: "Manage & collect student fees",
      link: "/school/accounts/fees",
      icon: CreditCard,
      bgColor: "bg-red-50 text-red-700 border-red-100",
    },
    {
      title: "Record Income",
      description: "Add and track institutional income",
      link: "/school/accounts/income",
      icon: ArrowUpRight,
      bgColor: "bg-emerald-50 text-emerald-700 border-emerald-100",
    },
    {
      title: "Add Expense",
      description: "Log operational costs & expenses",
      link: "/school/accounts/expense",
      icon: ArrowDownRight,
      bgColor: "bg-amber-50 text-amber-700 border-amber-100",
    },
    {
      title: "Staff Payroll",
      description: "Manage salaries & payroll history",
      link: "/school/accounts/payroll",
      icon: Wallet,
      bgColor: "bg-purple-50 text-purple-700 border-purple-100",
    },
    {
      title: "Fee Structure",
      description: "Configure grade fee breakdowns",
      link: "/school/accounts/fees/create",
      icon: IndianRupee,
      bgColor: "bg-blue-50 text-blue-700 border-blue-100",
    },
  ];

  return (
    <div>
      <div className="mb-3">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Quick Actions</h2>
        <p className="text-xs text-gray-500">Jump directly to fees, payroll & ledger tools</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Link key={index} to={action.link} className="block group">
              <Card className="border p-0 border-gray-200/80 shadow-2xs hover:shadow-md hover:border-red-300 hover:-translate-y-0.5 transition-all duration-200 rounded-xl overflow-hidden bg-white h-full">
                <CardContent className="p-4 flex flex-col justify-between h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div
                      className={`p-2.5 rounded-xl border ${action.bgColor} flex items-center justify-center transition-transform group-hover:scale-105`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="p-1 rounded-full bg-gray-50 text-gray-400 group-hover:text-red-700 group-hover:bg-red-50 transition-colors">
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-gray-900 group-hover:text-red-700 transition-colors">
                      {action.title}
                    </h4>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                      {action.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
