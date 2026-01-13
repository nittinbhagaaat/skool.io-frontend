import { Card, CardContent } from '@/components/ui/card';
import { CalendarDays, DoorOpen, FileText, IndianRupee, UserCheck } from 'lucide-react';
import React from 'react'

const FrontdeskKpiCards = ({ dashboardData }) => {
  const kpis = dashboardData?.kpis || {};
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Admissions This Month */}
      <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-blue-500 border-blue-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-xl">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Admissions (Month)</p>
            <p className="text-3xl font-bold text-gray-900">
              {kpis?.totalAdmissionsMonth ?? 0}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Live Enquiries */}
      <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-green-500 border-green-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <CalendarDays className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Live Enquiries</p>
            <p className="text-3xl font-bold text-gray-900">
              {kpis?.liveEnquiries ?? 0}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Fees Collected This Month */}
      <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-yellow-500 border-yellow-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-yellow-100 rounded-xl">
              <IndianRupee className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">
              Fees (Collected This Month)
            </p>
            <p className="text-3xl font-bold text-gray-900">
              ₹{(kpis?.totalFeesCollectedMonth || 0).toLocaleString("en-IN")}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Pending Fees This Month */}
      <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-red-500 border-red-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-red-100 rounded-xl">
              <IndianRupee className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">
              Fees (Pending This Month)
            </p>
            <p className="text-3xl font-bold text-gray-900">
              ₹{(kpis?.totalPendingFeesThisMonth || 0).toLocaleString("en-IN")}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Active Visitors */}
      <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-purple-500 border-purple-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-xl">
              <UserCheck className="w-6 h-6 text-purple-600" />
            </div>
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-700"></span>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Active Now</p>
            <p className="text-3xl font-bold text-gray-900">
              {kpis?.activeVisitorsNow || 0}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Total Visitors Today */}
      <Card className="p-0 hover:shadow-2xl transition-all duration-300 border-l-4 border-l-pink-500 border-pink-500">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-pink-100 rounded-xl">
              <DoorOpen className="w-6 h-6 text-pink-600" />
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Visitors Today</p>
            <p className="text-3xl font-bold text-gray-900">
              {kpis?.totalVisitorsToday ?? 0}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FrontdeskKpiCards
