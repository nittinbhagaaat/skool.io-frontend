import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart2, DoorOpen, TrendingUp, Users } from "lucide-react";
import React from "react";
import { colors, styles } from "@/theme";
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const FrontdeskChartsRow = ({ dashboardData }) => {
  const kpis = dashboardData?.kpis || {};
  const admissionsByClass = dashboardData?.admissionsByClass || [];
  const countByGender = dashboardData?.countByGender || [];
  const visitorTrends = dashboardData?.visitorTrends || {};
  const GENDER_COLORS = colors.genderChartPalette;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
      {/* Total Students Card */}
      <Card className="p-0 lg:col-span-1 hover:shadow-xl transition-all duration-300 bg-linear-to-br from-red-700 to-red-800 text-white">
        <CardContent className="p-8">
          <div className="flex items-center justify-between mb-4">
            <Users className="h-12 w-12 opacity-80" />
            <TrendingUp className="h-6 w-6" />
          </div>
          <p className="text-blue-100 text-sm font-medium mb-2">
            TOTAL STUDENTS
          </p>
          <p className="text-5xl font-bold">{kpis?.totalStudents || 0}</p>
          <p className="text-blue-100 text-xs mt-4">
            Across all classes and sections
          </p>
        </CardContent>
      </Card>

      {/* Admissions by Class */}
      <Card className="hover:shadow-xl lg:col-span-2 transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <BarChart2 className="h-5 w-5 text-red-700" />
            Admissions by Class
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={admissionsByClass}>
              <XAxis dataKey="grade" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={styles.chartTooltip} />
              <Bar dataKey="count" fill={colors.chart.seriesPrimary} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Gender Distribution */}
      <Card className="hover:shadow-xl lg:col-span-1 transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="h-5 w-5 text-red-700" />
            Gender Distribution
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={countByGender}
                dataKey="value"
                nameKey="name"
                innerRadius={50}
                outerRadius={90}
                paddingAngle={3}
                label={(entry) => `${entry.name}: ${entry.value}`}
              >
                {countByGender.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={GENDER_COLORS[index % GENDER_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Visitor Activity - Exact Times */}
      <Card className="hover:shadow-xl lg:col-span-2 transition-all duration-300">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <DoorOpen className="h-5 w-5 text-red-700" />
            Visitor Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={visitorTrends}>
              <XAxis
                type="number"
                dataKey="timestamp"
                domain={[420, 1140]} // 7 AM to 7 PM in minutes
                ticks={[
                  420, 480, 540, 600, 660, 720, 780, 840, 900, 960, 1020, 1080,
                  1140,
                ]}
                tickFormatter={(minutes) => {
                  const hour = Math.floor(minutes / 60);
                  const period = hour >= 12 ? "PM" : "AM";
                  const displayHour =
                    hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
                  return `${displayHour} ${period}`;
                }}
                tick={{ fontSize: 12 }}
                stroke={colors.chart.axis}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                stroke={colors.chart.axis}
                allowDecimals={false}
              />
              <Tooltip
                labelFormatter={(minutes) => {
                  const hour = Math.floor(minutes / 60);
                  const min = minutes % 60;
                  const period = hour >= 12 ? "PM" : "AM";
                  const displayHour =
                    hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
                  return `Time: ${displayHour}:${String(min).padStart(
                    2,
                    "0"
                  )} ${period}`;
                }}
                contentStyle={{
                  ...styles.chartTooltip,
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="checkins"
                stroke={colors.success}
                strokeWidth={3}
                dot={{ fill: colors.success, r: 5 }}
                activeDot={{ r: 7 }}
                name="Check-ins"
              />
              <Line
                type="monotone"
                dataKey="checkouts"
                stroke={colors.danger}
                strokeWidth={3}
                dot={{ fill: colors.danger, r: 5 }}
                activeDot={{ r: 7 }}
                name="Check-outs"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default FrontdeskChartsRow;
