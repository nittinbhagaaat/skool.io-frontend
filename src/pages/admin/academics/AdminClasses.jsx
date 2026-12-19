import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, GraduationCap, Plus, BookOpen } from "lucide-react";
import { ClassForm } from "@/components/admin/class/ClassForm";
import { formatDate } from "@/utils/formatDate";
import DeleteModal from "@/components/admin/class/DeleteModal";
import { useEffect, useState } from "react";
import DataTable from "@/components/common/DataTable";
import { getAllClasses } from "@/services/class.service";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import ClassInfoModal from "@/components/admin/class/ClassInfoModal";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminClassesHeader from "@/components/admin/academics/AdminClassesHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { colors } from "@/theme";

export default function AdminClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const { canAdd, canEdit, canDelete } = usePermissions("academics");

  // API CALL
  async function fetchClasses() {
    setLoading(true);
    try {
      let classesData = await getAllClasses();
      console.log(classesData);
      setClasses(classesData || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchClasses();
  }, []);

  if (loading) {
    return <LoadingComponent />;
  }

  // Data for the chart: [{name: "Class 1", students: 31}, ...]
  const chartData = classes.map((cls) => ({
    name: cls.className,
    students: cls.studentsCount || 0,
  }));

  // Empty State Component
  if (!classes || classes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header */}
          <AdminClassesHeader fetchClasses={fetchClasses} />

          {/* Empty State */}
          <div className="flex items-center justify-center min-h-[500px]">
            <Card className="max-w-2xl w-full shadow-lg border-0">
              <CardContent className="p-12 text-center">
                {/* Icon */}
                <div className="w-24 h-24 bg-linear-to-br from-red-100 to-red-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="h-12 w-12 text-red-700" />
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  No Classes Found
                </h2>

                {/* Description */}
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  You haven't created any classes yet. Start by adding your
                  first class to organize students and manage your school
                  structure.
                </p>

                {/* Action Button */}
                {canAdd && (
                  <ClassForm edit={false} id={null} fetchClasses={fetchClasses}>
                    <Button
                      size="lg"
                      className="bg-red-700 hover:bg-red-800 text-white px-8 py-6 text-base"
                    >
                      <Plus className="h-5 w-5 mr-2" />
                      Create Your First Class
                    </Button>
                  </ClassForm>
                )}

                {/* Additional Info */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-blue-700" />
                      </div>
                      <span className="font-medium">Organize Students</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                        <Users className="h-6 w-6 text-green-700" />
                      </div>
                      <span className="font-medium">Assign Teachers</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <GraduationCap className="h-6 w-6 text-purple-700" />
                      </div>
                      <span className="font-medium">Track Progress</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminClassesHeader fetchClasses={fetchClasses} />
        {/* Content */}
        <div className="flex flex-col-reverse lg:flex-row gap-6">

          {/* CLASSES TABLE */}
          <div className="flex-1">
            <DataTable
              title="All Classes"
              titleIcon={<GraduationCap className="h-4 w-4 text-red-700" />}
              headerBadge={`${classes.length} Classes`}
              columns={[
                {
                  key: "index",
                  label: "#",
                  headerClassName: "w-12 text-center",
                  render: (_, index) => (
                    <span className="font-semibold text-xs text-gray-400 text-center block">
                      {index + 1}
                    </span>
                  ),
                },
                {
                  key: "className",
                  label: "Class Name",
                  render: (cls) => (
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-red-700" />
                      <span className="font-bold text-sm text-gray-900">
                        {cls.className} {cls.section?.name ? `(${cls.section.name})` : ""}
                      </span>
                    </div>
                  ),
                },
                {
                  key: "section",
                  label: "Section",
                  render: (cls) => (
                    <Badge variant="outline" className="bg-purple-50 text-purple-800 border-purple-200 text-xs font-semibold">
                      {cls?.section?.name || "No Section"}
                    </Badge>
                  ),
                },
                {
                  key: "studentsCount",
                  label: "Strength",
                  render: (cls) => (
                    <div className="flex items-center gap-1.5 text-xs text-gray-700 font-semibold">
                      <Users className="h-3.5 w-3.5 text-gray-400" />
                      {cls.studentsCount > 0 ? cls.studentsCount : 0}
                    </div>
                  ),
                },
                {
                  key: "incharge",
                  label: "Incharge",
                  render: (cls) => (
                    <Badge variant="outline" className="bg-gray-50 text-xs font-normal text-gray-600">
                      {cls?.attendee?.name || "N/A"}
                    </Badge>
                  ),
                },
                {
                  key: "createdAt",
                  label: "Created Date",
                  className: "text-xs text-gray-500 font-medium",
                  render: (cls) => formatDate(cls.createdAt),
                },
                {
                  key: "actions",
                  label: "Actions",
                  headerClassName: "text-right",
                  className: "text-right",
                  render: (cls) => (
                    <div className="flex items-center justify-end gap-1.5">
                      <ClassInfoModal classData={cls} />
                      {canEdit && (
                        <ClassForm
                          edit={true}
                          cls={cls}
                          fetchClasses={fetchClasses}
                        />
                      )}
                      {canDelete && <DeleteModal cls={cls} fetchClasses={fetchClasses} />}
                    </div>
                  ),
                },
              ]}
              data={classes}
              itemsPerPage={8}
              emptyMessage="No classes found."
              cardWrapper={true}
            />
          </div>

          {/* BAR CHART */}
          <div className="flex-1 flex flex-col gap-4">
            <Card className="h-fit border-gray-200 flex flex-col w-full">
              <CardHeader>
                <CardTitle className="text-red-700">
                  Students Count By Class
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center w-full min-h-[220px] sm:min-h-80">
                {chartData.length === 0 ? (
                  <span className="text-gray-500">No data to show</span>
                ) : (
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart
                      data={chartData}
                      margin={{ top: 10, right: 30, left: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 14 }}
                        interval={0}
                        angle={-20}
                        textAnchor="end"
                        height={40}
                      />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey="students"
                        fill={colors.chart.seriesPrimary}
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </CardContent>
              <CardFooter className="justify-center text-gray-500 text-xs gap-3">
                <Badge variant="outline">
                  {chartData.reduce((t, c) => t + c.students, 0)} Total Students
                </Badge>
                <Badge variant="secondary" className="px-3 py-1 outline">
                  {classes.length} Total Classes
                </Badge>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
