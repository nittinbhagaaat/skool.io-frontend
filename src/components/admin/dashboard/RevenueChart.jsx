import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, IndianRupee, TrendingDown, TrendingUp } from "lucide-react";
import React from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const RevenueChart = ({ school, formatCurrency, loading }) => {
  // ✅ Get revenue data from API
  const revenueData = school?.revenue?.chartData || [];
  const lastMonthRevenue = school?.revenue?.lastMonth || 0;
  const currentMonthRevenue = school?.revenue?.currentMonth || 0;
  const percentageChange = school?.revenue?.percentageChange || 0;
  const isPositive = percentageChange >= 0;
  // Get dynamic month names
  const currentDate = new Date();
  const currentMonthName = currentDate.toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const lastMonthDate = new Date(currentDate);
  lastMonthDate.setMonth(lastMonthDate.getMonth() - 1);
  const lastMonthName = lastMonthDate.toLocaleString("en-IN", {
    month: "long",
    year: "numeric",
  });
  return !loading ? (
    <Card className="border border-gray-200/80 shadow-2xs col-span-2 lg:col-span-2 rounded-xl bg-white overflow-hidden">
      <CardHeader className="border-b border-gray-100 bg-gray-50/50 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-bold text-gray-900 flex items-center gap-2">
            <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <IndianRupee className="h-4 w-4" />
            </div>
            <span>Monthly Revenue Comparison</span>
          </CardTitle>
          {isPositive ? (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              +{percentageChange}%
            </span>
          ) : (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 flex items-center gap-1">
              <TrendingDown className="h-3 w-3" />
              {percentageChange}%
            </span>
          )}
        </div>
        <CardDescription className="text-xs mt-1">
          Comparing {lastMonthName} vs {currentMonthName} revenue trends
        </CardDescription>
      </CardHeader>
      <CardContent className="p-5 space-y-6">
        {/* Line Chart */}
        {revenueData.length > 0 ? (
          <>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="day"
                    label={{
                      value: "Day of Month",
                      position: "insideBottom",
                      offset: -5,
                    }}
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    label={{
                      value: "Revenue (₹)",
                      angle: -90,
                      position: "insideLeft",
                    }}
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value) => [formatCurrency(value), ""]}
                    labelFormatter={(label) => `Day ${label}`}
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend
                    wrapperStyle={{ paddingTop: "20px" }}
                    iconType="line"
                  />
                  <Line
                    type="monotone"
                    dataKey="lastMonth"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    name={lastMonthName}
                    dot={{ fill: "#94a3b8", r: 3 }}
                    activeDot={{ r: 5 }}
                    className={"mt-5"}
                  />
                  <Line
                    type="monotone"
                    dataKey="currentMonth"
                    stroke="var(--color-primary, #b91c1c)"
                    strokeWidth={2}
                    name={currentMonthName}
                    dot={{ fill: "var(--color-primary, #16a34a)", r: 3 }}
                    activeDot={{ r: 5 }}
                    className={"mt-5 text-red-500"}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue Statistics Cards */}
            <div className="grid sm:grid-cols-2 gap-3">
              {/* Last Month Revenue */}
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between px-4 py-3 rounded-lg border-2 transition-all hover:shadow-md bg-gray-50 border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-full bg-gray-200">
                    <Calendar className="h-5 w-5 text-gray-500" />
                  </div>
                  <div>
                    <div className="font-semibold text-base text-gray-900">
                      Last Month
                    </div>
                    <div className="text-sm text-gray-600">{lastMonthName}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-gray-600">
                    {formatCurrency(lastMonthRevenue)}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    revenue
                  </div>
                </div>
              </div>

              {/* Current Month Revenue */}
              <div className="flex xl:items-center flex-col xl:flex-row xl:justify-between px-4 py-3 rounded-lg border-2 transition-all hover:shadow-md bg-red-50">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-full">
                    <Calendar className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-base text-gray-900">
                      Current Month
                    </div>
                    <div className="text-sm text-gray-600">
                      {currentMonthName}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-red-600">
                    {formatCurrency(currentMonthRevenue)}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    revenue
                  </div>
                </div>
              </div>
            </div>

            {/* Growth Indicator */}
            <div
              className={`flex xl:items-center flex-col xl:flex-row xl:justify-between px-4 py-3 rounded-lg border-2 ${
                isPositive
                  ? "bg-green-50 border-green-200"
                  : "bg-red-50 border-red-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-2.5 rounded-full ${
                    isPositive ? "bg-green-100" : "bg-red-100"
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-red-600" />
                  )}
                </div>
                <div>
                  <div className="font-semibold text-base text-gray-900">
                    Month-over-Month Growth
                  </div>
                  <div className="text-sm text-gray-600">
                    {isPositive ? "Increase" : "Decrease"} from last month
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div
                  className={`text-xl font-bold ${
                    isPositive ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {isPositive ? "+" : ""}
                  {percentageChange}%
                </div>
                <div className="text-xs text-gray-500 font-medium">
                  {formatCurrency(
                    Math.abs(currentMonthRevenue - lastMonthRevenue)
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-64 text-gray-500">
            <div className="text-center">
              <IndianRupee className="h-12 w-12 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No revenue data available</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  ) : (
    <SkeletonShade />
  );
};

const SkeletonShade = () => (
  <Card className="col-span-2 lg:col-span-2">
    <CardHeader>
      <CardTitle className="text-xl flex items-center gap-2">
        <Skeleton className={"h-10 w-32 bg-red-100"} />
      </CardTitle>
      <CardDescription>
        <Skeleton className={"h-5 w-52 bg-red-100"} />
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <>
        <div className="w-full h-64">
          <Skeleton className={"h-full w-full bg-red-100"} />
        </div>

        {/* Revenue Statistics Cards */}
        <div className="grid sm:grid-cols-2 gap-3">
          {/* Last Month Revenue */}
          <Skeleton className={"h-16 w-full bg-red-100"} />

          {/* Current Month Revenue */}
          <Skeleton className={"h-16 w-full bg-red-100"} />
        </div>

        {/* Growth Indicator */}
        <Skeleton className={"h-16 w-full bg-red-100"} />
      </>
    </CardContent>
  </Card>
);

export default RevenueChart;
