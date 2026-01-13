import { Card, CardContent } from '@/components/ui/card';
import { Activity, Clock } from 'lucide-react';
import React from 'react'

const FrontdeskAverageDuration = ({dashboardData}) => {
  const avgVisitorDuration = dashboardData?.avgVisitorDuration || {};
  return (
    <Card className="hover:shadow-xl max-h-72 transition-all duration-300 bg-linear-to-br from-red-700 to-red-800 text-white">
      <CardContent className="p-8 flex flex-col justify-center h-full">
        <div className="flex items-center justify-between mb-6">
          <Clock className="h-12 w-12 opacity-80" />
          <Activity className="h-6 w-6" />
        </div>
        <p className="text-indigo-100 text-sm font-medium mb-3">
          AVG. VISITOR DURATION
        </p>
        <p className="text-6xl font-bold mb-4">
          {avgVisitorDuration.formatted || "--"}
        </p>
        <p className="text-indigo-100 text-xs">Average time spent on campus</p>
      </CardContent>
    </Card>
  );
}

export default FrontdeskAverageDuration
