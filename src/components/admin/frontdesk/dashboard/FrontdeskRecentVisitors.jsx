import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { DoorOpen } from 'lucide-react';
import React from 'react'

const FrontdeskRecentVisitors = ({dashboardData}) => {
  const recentVisitors = dashboardData?.recentVisitors || [];
  return (
    <Card className="p-0 lg:col-span-2 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <CardHeader className="bg-gray-50 border-b pt-6">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <DoorOpen className="h-5 w-5 text-red-700" />
            Recent Visitors
          </CardTitle>
          <Badge variant="outline">{recentVisitors.length} Total</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold w-8">#</TableHead>
                <TableHead className="font-semibold">Name</TableHead>
                <TableHead className="font-semibold">Date</TableHead>
                <TableHead className="font-semibold">Purpose</TableHead>
                <TableHead className="font-semibold">Check-In</TableHead>
                <TableHead className="font-semibold">Check-Out</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentVisitors.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-12 text-gray-500"
                  >
                    <DoorOpen className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No recent visitors</p>
                  </TableCell>
                </TableRow>
              ) : (
                recentVisitors.map(
                  ({ name, date, purpose, checkin, checkout }, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="font-medium">{index}</TableCell>
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell>{date}</TableCell>
                      <TableCell>
                        {purpose?.length > 10
                          ? `${String(purpose).slice(0, 20)}...`
                          : purpose}
                      </TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {checkin || "-"}
                      </TableCell>
                      <TableCell className="text-red-600 font-medium">
                        {checkout || "Active"}
                      </TableCell>
                    </TableRow>
                  )
                )
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default FrontdeskRecentVisitors
