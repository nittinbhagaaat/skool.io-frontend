import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FileText, Users } from "lucide-react";
import React from "react";

const FrontdeskRecentAdmissions = ({ dashboardData }) => {
  const STATUS_COLORS = {
    active: "#10b981",
    inactive: "#ef4444",
    pending: "#f59e0b",
    admitted: "#3b82f6",
  };
  const recentAdmissions = dashboardData?.recentAdmissions || [];
  return (
    <Card className="p-0 hover:shadow-xl transition-all duration-300 overflow-hidden">
      <CardHeader className="bg-gray-50 border-b pt-6">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="h-5 w-5 text-red-700" />
            Recent Admissions
          </CardTitle>
          <Badge variant="outline">{recentAdmissions.length} Total</Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="font-semibold">#</TableHead>
                <TableHead className="font-semibold">Student Name</TableHead>
                <TableHead className="font-semibold">Class</TableHead>
                <TableHead className="font-semibold">Section</TableHead>
                <TableHead className="font-semibold">Admission Date</TableHead>
                <TableHead className="font-semibold text-center">
                  Status
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentAdmissions.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center py-12 text-gray-500"
                  >
                    <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No recent admissions</p>
                  </TableCell>
                </TableRow>
              ) : (
                recentAdmissions.map(
                  ({ name, class: cls, section, date, status }, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="font-medium text-gray-500">
                        {index + 1}
                      </TableCell>
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{cls}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{section}</Badge>
                      </TableCell>
                      <TableCell>{date}</TableCell>
                      <TableCell className="text-center">
                        <Badge
                          style={{
                            backgroundColor: STATUS_COLORS[status] || "#6b7280",
                          }}
                          className="text-white"
                        >
                          {String(status[0]).toUpperCase() +
                            String(status).slice(1)}
                        </Badge>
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
};

export default FrontdeskRecentAdmissions;
