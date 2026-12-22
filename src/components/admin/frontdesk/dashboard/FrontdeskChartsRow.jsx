import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart2, DoorOpen, TrendingUp, Users } from "lucide-react";
import React from "react";
import { colors, styles } from "@/theme";
import {
  Bar,
  BarChart,
  CartesianGrid,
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

const EmptyChartState = ({ icon: Icon, message }) => (
  <div className="h-[220px] flex flex-col items-center justify-center text-gray-400 bg-gray-50/70 rounded-lg border border-dashed border-gray-200">
    <Icon className="h-8 w-8 mb-2 text-gray-300" />
    <p className="text-xs font-medium">{message}</p>
  </div>
);

const FrontdeskChartsRow = ({ dashboardData }) => {
  const kpis = dashboardData?.kpis || {};
  const admissionsByClass = Array.isArray(dashboardData?.admissionsByClass)
    ? dashboardData.admissionsByClass
    : [];
  const countByGender = Array.isArray(dashboardData?.countByGender)
    ? dashboardData.countByGender
    : [];
  const totalGenderCount = countByGender.reduce(
    (sum, entry) => sum + (Number(entry?.value) || 0),
    0
  );
  const visitorTrends = Array.isArray(dashboardData?.visitorTrends)
    ? dashboardData.visitorTrends
    : [];
  const GENDER_COLORS = colors.genderChartPalette;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Executive Front Desk Summary Card */}
      <Card className="p-0 lg:col-span-1 border-0 shadow-sm bg-linear-to-br from-red-700 to-red-800 text-white rounded-xl overflow-hidden">
        <CardContent className="p-6 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 rounded-xl bg-white/15">
                <Users className="h-7 w-7 text-white" />
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-white/15 px-2.5 py-1 rounded-full">
                <TrendingUp className="h-3.5 w-3.5" />
                Live Summary
              </span>
            </div>
            <p className="text-red-100 text-xs font-semibold uppercase tracking-wider mb-1">
              Total Enrolled Students
            </p>
            <p className="text-5xl font-extrabold tracking-tight">
              {kpis?.totalStudents || 0}
            </p>
            <p className="text-xs text-red-100/80 mt-1">
              Across all active classes & sections
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <p className="text-red-100/80">Admissions (Mo)</p>
              <p className="text-base font-bold text-white mt-0.5">
                {kpis?.totalAdmissionsMonth ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <p className="text-red-100/80">Enquiries (Mo)</p>
              <p className="text-base font-bold text-white mt-0.5">
                {kpis?.totalEnquiriesMonth ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <p className="text-red-100/80">Web Contact Leads</p>
              <p className="text-base font-bold text-white mt-0.5">
                {kpis?.newWebsiteContacts ?? 0}
              </p>
            </div>
            <div className="rounded-lg bg-white/10 px-3 py-2">
              <p className="text-red-100/80">Active Visitors</p>
              <p className="text-base font-bold text-white mt-0.5">
                {kpis?.activeVisitorsNow ?? 0}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Admissions by Class */}
      <Card className="p-0 lg:col-span-2 rounded-xl border border-gray-200/80 bg-white shadow-2xs overflow-hidden">
        <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-5">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900">
            <BarChart2 className="h-4 w-4 text-red-700" />
            Students by Class
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          {admissionsByClass.length > 0 ? (
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={admissionsByClass}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.chart.grid} />
                <XAxis dataKey="grade" tick={{ fontSize: 12 }} stroke={colors.chart.axis} />
                <YAxis tick={{ fontSize: 12 }} stroke={colors.chart.axis} allowDecimals={false} />
                <Tooltip contentStyle={styles.chartTooltip} />
                <Bar
                  dataKey="count"
                  name="Students"
                  fill={colors.chart.seriesPrimary}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChartState icon={BarChart2} message="No class strength records yet" />
          )}
        </CardContent>
      </Card>

      {/* Gender Distribution */}
      <Card className="p-0 lg:col-span-1 rounded-xl border border-gray-200/80 bg-white shadow-2xs overflow-hidden">
        <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-5">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900">
            <Users className="h-4 w-4 text-red-700" />
            Gender Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          {totalGenderCount > 0 ? (
            <div className="space-y-3">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie
                    data={countByGender}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={3}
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
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 border-t border-gray-100">
                {countByGender.map((entry, index) => {
                  const pct = Math.round(((Number(entry.value) || 0) / totalGenderCount) * 100);
                  return (
                    <div key={entry.name} className="flex items-center gap-1.5 text-xs text-gray-600">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: GENDER_COLORS[index % GENDER_COLORS.length] }}
                      />
                      <span className="font-semibold text-gray-800">{entry.name}:</span>
                      <span>{entry.value} ({pct}%)</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <EmptyChartState icon={Users} message="No student demographic data yet" />
          )}
        </CardContent>
      </Card>

      {/* Visitor Activity */}
      <Card className="p-0 lg:col-span-2 rounded-xl border border-gray-200/80 bg-white shadow-2xs overflow-hidden">
        <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-5">
          <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900">
            <DoorOpen className="h-4 w-4 text-red-700" />
            Visitor Activity (Today)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          {visitorTrends.length > 0 ? (
            <ResponsiveContainer width="100%" height={225}>
              <LineChart data={visitorTrends}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={colors.chart.grid} />
                <XAxis
                  type="number"
                  dataKey="timestamp"
                  domain={[420, 1140]}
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
                  tick={{ fontSize: 11 }}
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
                  strokeWidth={2.5}
                  dot={{ fill: colors.success, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Check-ins"
                />
                <Line
                  type="monotone"
                  dataKey="checkouts"
                  stroke={colors.danger}
                  strokeWidth={2.5}
                  dot={{ fill: colors.danger, r: 4 }}
                  activeDot={{ r: 6 }}
                  name="Check-outs"
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <EmptyChartState icon={DoorOpen} message="No visitor check-ins logged today" />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FrontdeskChartsRow;
