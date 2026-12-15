import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  MonitorCog,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LoadingComponent from "@/components/common/LoadingComponent";
import DataTable from "@/components/common/DataTable";
import { getAccountsDashboard } from "@/services/account.service";
import AccountsDashboardHeader from "@/components/admin/accounts/dashboard/AccountsDashboardHeader";
import AccountsQuickActions from "@/components/admin/accounts/dashboard/AccountsQuickActions";

const PIE_COLORS = [
  "#dc2626", // Red-600
  "#059669", // Emerald-600
  "#d97706", // Amber-600
  "#2563eb", // Blue-600
  "#9333ea", // Purple-600
  "#db2777", // Pink-600
];

export default function AdminAccountsDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDashboard = async () => {
    try {
      const data = await getAccountsDashboard();
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching accounts dashboard:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchDashboard();
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const kpis = dashboardData?.kpis || {};
  const monthlyTrends = dashboardData?.monthlyTrends || [];
  const expensesByCategory = dashboardData?.expensesByCategory || [];
  const incomeBySource = dashboardData?.incomeBySource || [];
  const feeCollectionStatus = dashboardData?.feeCollectionStatus || [];
  const recentTransactions = dashboardData?.recentTransactions || [];
  const cashFlow = dashboardData?.cashFlow || {};

  const formatCurrency = (val) => `₹${(val || 0).toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen bg-gray-50/50 p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Module Header */}
        <AccountsDashboardHeader />

        {/* Quick Action Tiles */}
        <AccountsQuickActions />

        {/* Hero Net Profit & Primary KPI Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {/* Net Profit (Featured Hero Card) */}
          <Card className="p-0 col-span-1 sm:col-span-2 border-0 shadow-md bg-linear-to-br from-red-800 via-red-700 to-red-900 text-white rounded-xl overflow-hidden relative">
            <CardContent className="p-6 flex flex-col justify-between h-full relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl">
                  <IndianRupee className="h-6 w-6 text-white" />
                </div>
                <Badge className="bg-white/15 text-white border-0 font-semibold px-3 py-1 text-xs">
                  Net Profit (Month)
                </Badge>
              </div>

              <div>
                <p className="text-red-100 text-xs font-semibold uppercase tracking-wider mb-1">
                  Monthly Financial Health
                </p>
                <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                  {formatCurrency(kpis?.netProfit)}
                </h3>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/15 text-xs text-red-100 font-medium">
                <span>
                  Profit Margin:{" "}
                  <strong className="text-white font-bold">
                    {cashFlow.profitMargin}%
                  </strong>
                </span>
                <span>Active Financial Cycle</span>
              </div>
            </CardContent>

            {/* Subtle background graphic */}
            <Activity className="absolute -bottom-6 -right-6 h-40 w-40 text-white/5 pointer-events-none" />
          </Card>

          {/* Total Collectable Fees */}
          <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white border-t-4">
            <CardContent className="p-5 flex flex-col justify-between h-full">
              <div className="flex items-center justify-between mb-3">
                <div className="p-2.5 bg-slate-50 text-slate-700 rounded-lg">
                  <MonitorCog className="w-5 h-5" />
                </div>
                <Badge
                  variant="outline"
                  className="bg-slate-50 text-slate-700 font-semibold text-xs border-slate-200"
                >
                  Collectable
                </Badge>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">
                  Total Collectable Fees
                </p>
                <h4 className="text-2xl font-bold text-gray-900">
                  {formatCurrency(kpis?.totalCollectableFeesMonth)}
                </h4>
                <p className="text-xs text-gray-400 mt-1">
                  Expected session revenue
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Secondary KPI Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {/* Fees Collected */}
          <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white border-t-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-emerald-50 text-emerald-700 rounded-lg">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-100 text-[11px] px-2 py-0.5">
                  Collected
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500 mb-0.5">
                Fees Collected
              </p>
              <h4 className="text-xl font-bold text-gray-900">
                {formatCurrency(kpis?.totalFeesMonth)}
              </h4>
            </CardContent>
          </Card>

          {/* Pending Fees */}
          <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white border-t-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-amber-50 text-amber-700 rounded-lg">
                  <CreditCard className="w-4 h-4" />
                </div>
                <Badge className="bg-amber-50 text-amber-700 border-amber-100 text-[11px] px-2 py-0.5">
                  Pending
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500 mb-0.5">
                Pending Fees
              </p>
              <h4 className="text-xl font-bold text-gray-900">
                {formatCurrency(kpis?.pendingFeesMonth)}
              </h4>
            </CardContent>
          </Card>

          {/* Total Expenses */}
          <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white border-t-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-red-50 text-red-700 rounded-lg">
                  <ArrowDownRight className="w-4 h-4" />
                </div>
                <Badge className="bg-red-50 text-red-700 border-red-100 text-[11px] px-2 py-0.5">
                  Expenses
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500 mb-0.5">
                Total Expenses
              </p>
              <h4 className="text-xl font-bold text-gray-900">
                {formatCurrency(kpis?.totalExpensesMonth)}
              </h4>
            </CardContent>
          </Card>

          {/* Total Payroll */}
          <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white border-t-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-purple-50 text-purple-700 rounded-lg">
                  <Wallet className="w-4 h-4" />
                </div>
                <Badge className="bg-purple-50 text-purple-700 border-purple-100 text-[11px] px-2 py-0.5">
                  Payroll
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500 mb-0.5">
                Staff Payroll
              </p>
              <h4 className="text-xl font-bold text-gray-900">
                {formatCurrency(kpis?.totalPayrollMonth)}
              </h4>
            </CardContent>
          </Card>

          {/* Other Income */}
          <Card className="border border-gray-200/80 shadow-2xs hover:shadow-md transition-all duration-300 rounded-xl overflow-hidden bg-white border-t-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 bg-blue-50 text-blue-700 rounded-lg">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <Badge className="bg-blue-50 text-blue-700 border-blue-100 text-[11px] px-2 py-0.5">
                  Income
                </Badge>
              </div>
              <p className="text-xs font-medium text-gray-500 mb-0.5">
                Other Income
              </p>
              <h4 className="text-xl font-bold text-gray-900">
                {formatCurrency(kpis?.totalIncomeMonth)}
              </h4>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
          {/* Financial Trends Area Chart */}
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Activity className="h-4 w-4 text-red-700" />
                Financial Trends (Last 6 Months)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={monthlyTrends}>
                  <defs>
                    <linearGradient id="colorFees" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.7} />
                      <stop
                        offset="95%"
                        stopColor="#2563eb"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                    <linearGradient
                      id="colorExpenses"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#dc2626" stopOpacity={0.7} />
                      <stop
                        offset="95%"
                        stopColor="#dc2626"
                        stopOpacity={0.05}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11 }}
                    stroke="#9ca3af"
                  />
                  <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                      fontSize: "12px",
                    }}
                    formatter={(value) => formatCurrency(value)}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="fees"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorFees)"
                    name="Fees Collected"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="#dc2626"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorExpenses)"
                    name="Total Expenses"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Income vs Expenses Bar Chart */}
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-red-700" />
                Income vs Expenses Comparison
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyTrends}>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11 }}
                    stroke="#9ca3af"
                  />
                  <YAxis tick={{ fontSize: 11 }} stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                      fontSize: "12px",
                    }}
                    formatter={(value) => formatCurrency(value)}
                  />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }}
                  />
                  <Bar
                    dataKey="fees"
                    fill="#2563eb"
                    name="Fees"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="income"
                    fill="#059669"
                    name="Other Income"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="expenses"
                    fill="#dc2626"
                    name="Expenses"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="payroll"
                    fill="#9333ea"
                    name="Payroll"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Secondary Breakdown Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
          {/* Expenses by Category */}
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <ArrowDownRight className="h-4 w-4 text-red-700" />
                Expenses by Category
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex items-center justify-center min-h-[260px]">
              {expensesByCategory && expensesByCategory.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={expensesByCategory}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={75}
                      label={(entry) => entry.name}
                    >
                      {expensesByCategory.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[index % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-xs text-gray-400 font-medium">
                  No category expense records
                </p>
              )}
            </CardContent>
          </Card>

          {/* Income Sources */}
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <ArrowUpRight className="h-4 w-4 text-emerald-700" />
                Income Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex items-center justify-center min-h-[260px]">
              {incomeBySource && incomeBySource.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={incomeBySource}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={75}
                      label={(entry) => entry.name}
                    >
                      {incomeBySource.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[(index + 1) % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-xs text-gray-400 font-medium">
                  No income source records
                </p>
              )}
            </CardContent>
          </Card>

          {/* Fee Collection Status */}
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-blue-700" />
                Fee Collection Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex items-center justify-center min-h-[260px]">
              {feeCollectionStatus && feeCollectionStatus.length > 0 ? (
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={feeCollectionStatus}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                    >
                      {feeCollectionStatus.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[(index + 2) % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value} Students`} />
                    <Legend wrapperStyle={{ fontSize: "11px" }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="text-xs text-gray-400 font-medium">
                  No collection status data
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions Table */}
        <DataTable
          title="Recent Transactions"
          titleIcon={<Activity className="h-4 w-4" />}
          headerBadge={`${recentTransactions.length} Total`}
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
              key: "type",
              label: "Type",
              render: (row) => (
                <Badge
                  variant="outline"
                  className="text-xs font-semibold uppercase"
                >
                  {row.type}
                </Badge>
              ),
            },
            {
              key: "description",
              label: "Description",
              className: "font-semibold text-sm text-gray-900",
              render: (row) => row.description || "-",
            },
            {
              key: "date",
              label: "Date",
              className: "text-xs text-gray-600 font-medium",
              render: (row) => row.date || "-",
            },
            {
              key: "amount",
              label: "Amount",
              headerClassName: "text-right",
              className: "text-right font-bold text-xs",
              render: (row) => (
                <span
                  className={
                    row.status === "credit"
                      ? "text-emerald-600"
                      : "text-red-600"
                  }
                >
                  {row.status === "credit" ? "+" : "-"}₹
                  {(row.amount || 0).toLocaleString("en-IN")}
                </span>
              ),
            },
            {
              key: "status",
              label: "Status",
              headerClassName: "text-center",
              className: "text-center",
              render: (row) =>
                row.status === "credit" ? (
                  <Badge className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold px-2.5 py-0.5">
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                    Credit
                  </Badge>
                ) : (
                  <Badge className="bg-red-100 text-red-800 border border-red-200 text-xs font-semibold px-2.5 py-0.5">
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                    Debit
                  </Badge>
                ),
            },
          ]}
          data={recentTransactions}
          itemsPerPage={5}
          emptyMessage="No recent transactions recorded"
          emptyIcon={
            <Activity className="h-10 w-10 mx-auto mb-2 text-gray-300" />
          }
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
