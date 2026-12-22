import { useState, useEffect, useMemo } from "react";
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
  Wallet,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  MonitorCog,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import LoadingComponent from "@/components/common/LoadingComponent";
import DataTable from "@/components/common/DataTable";
import { getAccountsDashboard } from "@/services/account.service";
import AccountsDashboardHeader from "@/components/admin/accounts/dashboard/AccountsDashboardHeader";
import AccountsQuickActions from "@/components/admin/accounts/dashboard/AccountsQuickActions";
import { colors, styles } from "@/theme";

const PIE_COLORS = colors.financeChartPalette;

export default function AdminAccountsDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [txFilter, setTxFilter] = useState("all");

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

  const kpis = dashboardData?.kpis || {};
  const monthlyTrends = Array.isArray(dashboardData?.monthlyTrends)
    ? dashboardData.monthlyTrends
    : [];
  const expensesByCategory = Array.isArray(dashboardData?.expensesByCategory)
    ? dashboardData.expensesByCategory
    : [];
  const incomeBySource = Array.isArray(dashboardData?.incomeBySource)
    ? dashboardData.incomeBySource
    : [];
  const feeCollectionStatus = Array.isArray(dashboardData?.feeCollectionStatus)
    ? dashboardData.feeCollectionStatus
    : [];
  const recentTransactions = Array.isArray(dashboardData?.recentTransactions)
    ? dashboardData.recentTransactions
    : [];
  const cashFlow = dashboardData?.cashFlow || {};

  const filteredTransactions = useMemo(() => {
    if (txFilter === "all") return recentTransactions;
    return recentTransactions.filter((tx) => tx.status === txFilter);
  }, [recentTransactions, txFilter]);

  const formatCurrency = (val) => `₹${(Number(val) || 0).toLocaleString("en-IN")}`;

  const handleExport = () => {
    const csvRows = [
      ["Metric", "Value"],
      ["Net Profit (Month)", kpis.netProfit || 0],
      ["Total Collectable Fees (Month)", kpis.totalCollectableFeesMonth || 0],
      ["Fees Collected (Month)", kpis.totalFeesMonth || 0],
      ["Pending Fees (Month)", kpis.pendingFeesMonth || 0],
      ["Total Overdue Fees", kpis.totalOverdueFees || 0],
      ["Staff Payroll Paid (Month)", kpis.totalPayrollMonth || 0],
      ["Pending Payroll Dues", kpis.pendingPayrollMonth || 0],
      ["Total Expenses (Month)", kpis.totalExpensesMonth || 0],
      ["Other Income (Month)", kpis.totalIncomeMonth || 0],
      [],
      ["Type", "Description", "Date", "Amount", "Status"],
      ...recentTransactions.map((tx) => [
        tx.type || "",
        `"${String(tx.description || "").replace(/"/g, '""')}"`,
        tx.date || "",
        tx.amount || 0,
        tx.status || "",
      ]),
    ];

    const blob = new Blob([csvRows.map((row) => row.join(",")).join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `accounts-summary-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const secondaryKpis = [
    {
      title: "Fees Collected",
      value: formatCurrency(kpis?.totalFeesMonth),
      badge: "Collected",
      badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
      iconWrap: "bg-emerald-50 text-emerald-700",
      icon: TrendingUp,
    },
    {
      title: "Pending Fees",
      value: formatCurrency(kpis?.pendingFeesMonth),
      badge: "Pending",
      badgeClass: "bg-amber-50 text-amber-700 border-amber-100",
      iconWrap: "bg-amber-50 text-amber-700",
      icon: CreditCard,
    },
    {
      title: "Total Expenses",
      value: formatCurrency(kpis?.totalExpensesMonth),
      badge: "Expenses",
      badgeClass: "bg-red-50 text-red-700 border-red-100",
      iconWrap: "bg-red-50 text-red-700",
      icon: ArrowDownRight,
    },
    {
      title: "Staff Payroll Paid",
      value: formatCurrency(kpis?.totalPayrollMonth),
      badge: "Payroll",
      badgeClass: "bg-purple-50 text-purple-700 border-purple-100",
      iconWrap: "bg-purple-50 text-purple-700",
      icon: Wallet,
    },
    {
      title: "Other Income",
      value: formatCurrency(kpis?.totalIncomeMonth),
      badge: "Income",
      badgeClass: "bg-blue-50 text-blue-700 border-blue-100",
      iconWrap: "bg-blue-50 text-blue-700",
      icon: ArrowUpRight,
    },
  ];

  const totalFlow = (cashFlow.totalIncome || 0) + (cashFlow.totalExpense || 0);
  const inflowPct =
    totalFlow > 0 ? Math.round(((cashFlow.totalIncome || 0) / totalFlow) * 100) : 50;

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Module Header */}
        <AccountsDashboardHeader
          handleRefresh={handleRefresh}
          refreshing={refreshing}
          handleExport={handleExport}
        />

        {/* Quick Action Tiles */}
        <AccountsQuickActions />

        {/* Hero Net Profit & Actionable Arrears Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Net Profit (Featured Hero Card) */}
          <Card className="p-0 lg:col-span-2 border-0 shadow-md bg-linear-to-br from-red-800 via-red-700 to-red-900 text-white rounded-xl overflow-hidden relative">
            <CardContent className="p-6 flex flex-col justify-between h-full relative z-10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl">
                  <IndianRupee className="h-6 w-6 text-white" />
                </div>
                <Badge className="bg-white/15 text-white border-0 font-semibold px-3 py-1 text-xs">
                  Net Profit (Month)
                </Badge>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="text-red-100 text-xs font-semibold uppercase tracking-wider mb-1">
                    Monthly Financial Health
                  </p>
                  <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                    {formatCurrency(kpis?.netProfit)}
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs bg-white/10 rounded-xl px-4 py-2.5">
                  <div>
                    <p className="text-red-100/80">Total Inflow</p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {formatCurrency(cashFlow.totalIncome)}
                    </p>
                  </div>
                  <div>
                    <p className="text-red-100/80">Total Outflow</p>
                    <p className="text-sm font-bold text-white mt-0.5">
                      {formatCurrency(cashFlow.totalExpense)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                <div className="h-2 w-full bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full transition-all duration-300"
                    style={{ width: `${inflowPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-red-100 font-medium">
                  <span>
                    Profit Margin:{" "}
                    <strong className="text-white font-bold">
                      {cashFlow.profitMargin || 0}%
                    </strong>
                  </span>
                  <span>Inflow Share: {inflowPct}%</span>
                </div>
              </div>
            </CardContent>

            <Activity className="absolute -bottom-6 -right-6 h-40 w-40 text-white/5 pointer-events-none" />
          </Card>

          {/* Collectable & Actionable Dues Stack */}
          <div className="grid grid-cols-1 gap-3">
            <Card className="border border-gray-200/80 shadow-2xs rounded-xl bg-white">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-gray-500">
                    Total Collectable Fees (Month)
                  </p>
                  <h4 className="text-2xl font-bold text-gray-900 mt-0.5">
                    {formatCurrency(kpis?.totalCollectableFeesMonth)}
                  </h4>
                </div>
                <div className="p-2.5 bg-slate-50 text-slate-700 rounded-xl">
                  <MonitorCog className="w-5 h-5" />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-3">
              <Card className="border border-rose-200/80 bg-rose-50/40 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span className="text-[11px] font-bold text-rose-700">
                      {kpis?.overdueFeesCount || 0} Invoices
                    </span>
                  </div>
                  <p className="text-xs font-medium text-gray-600">Overdue Fees</p>
                  <p className="text-base font-extrabold text-rose-700 mt-0.5">
                    {formatCurrency(kpis?.totalOverdueFees)}
                  </p>
                </CardContent>
              </Card>

              <Card className="border border-amber-200/80 bg-amber-50/40 rounded-xl">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span className="text-[11px] font-bold text-amber-700">
                      {kpis?.pendingPayrollCount || 0} Pending
                    </span>
                  </div>
                  <p className="text-xs font-medium text-gray-600">Payroll Dues</p>
                  <p className="text-base font-extrabold text-amber-700 mt-0.5">
                    {formatCurrency(kpis?.pendingPayrollMonth)}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Secondary KPI Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {secondaryKpis.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="border border-gray-200/80 shadow-2xs rounded-xl overflow-hidden bg-white"
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${item.iconWrap}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <Badge
                      className={`${item.badgeClass} text-[11px] px-2 py-0.5`}
                    >
                      {item.badge}
                    </Badge>
                  </div>
                  <p className="text-xs font-medium text-gray-500 mb-0.5">
                    {item.title}
                  </p>
                  <h4 className="text-xl font-bold text-gray-900">
                    {item.value}
                  </h4>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Main Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Financial Trends Area Chart */}
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-4 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Activity className="h-4 w-4 text-red-700" />
                Financial Trends (Last 6 Months)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              {monthlyTrends.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={monthlyTrends}>
                    <defs>
                      <linearGradient id="colorFees" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.chart.seriesBlue} stopOpacity={0.7} />
                        <stop offset="95%" stopColor={colors.chart.seriesBlue} stopOpacity={0.05} />
                      </linearGradient>
                      <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={colors.chart.seriesRed} stopOpacity={0.7} />
                        <stop offset="95%" stopColor={colors.chart.seriesRed} stopOpacity={0.05} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={colors.chart.axis} />
                    <YAxis tick={{ fontSize: 11 }} stroke={colors.chart.axis} />
                    <Tooltip
                      contentStyle={{
                        ...styles.chartTooltip,
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                      }}
                      formatter={(value) => formatCurrency(value)}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
                    <Area
                      type="monotone"
                      dataKey="fees"
                      stroke={colors.chart.seriesBlue}
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorFees)"
                      name="Fees Collected"
                    />
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke={colors.chart.seriesRed}
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorExpenses)"
                      name="Total Expenses"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[280px] flex items-center justify-center text-xs text-gray-400">
                  No 6-month trend records available yet
                </div>
              )}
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
              {monthlyTrends.length > 0 ? (
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={monthlyTrends}>
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke={colors.chart.axis} />
                    <YAxis tick={{ fontSize: 11 }} stroke={colors.chart.axis} />
                    <Tooltip
                      contentStyle={{
                        ...styles.chartTooltip,
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                      }}
                      formatter={(value) => formatCurrency(value)}
                    />
                    <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} />
                    <Bar dataKey="fees" fill={colors.chart.seriesBlue} name="Fees" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="income" fill={colors.chart.seriesGreenDark} name="Other Income" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expenses" fill={colors.chart.seriesRed} name="Expenses" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="payroll" fill={colors.chart.seriesPurpleVibrant} name="Payroll" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[280px] flex items-center justify-center text-xs text-gray-400">
                  No monthly comparison records available yet
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Secondary Breakdown Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <ArrowDownRight className="h-4 w-4 text-red-700" />
                Expenses by Category
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex items-center justify-center min-h-[260px]">
              {expensesByCategory.length > 0 ? (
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
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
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

          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <ArrowUpRight className="h-4 w-4 text-emerald-700" />
                Income Sources
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex items-center justify-center min-h-[260px]">
              {incomeBySource.length > 0 ? (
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
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[(index + 1) % PIE_COLORS.length]} />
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

          <Card className="p-0 border border-gray-200/80 shadow-2xs rounded-xl bg-white overflow-hidden">
            <CardHeader className="bg-gray-50/50 border-b border-gray-100 py-3.5 px-6">
              <CardTitle className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-blue-700" />
                Fee Collection Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex items-center justify-center min-h-[260px]">
              {feeCollectionStatus.length > 0 ? (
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
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[(index + 2) % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value} Invoices`} />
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

        {/* Transaction Filter Strip */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg p-1">
              {[
                { key: "all", label: "All Transactions" },
                { key: "credit", label: "Credits Only" },
                { key: "debit", label: "Debits Only" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setTxFilter(tab.key)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    txFilter === tab.key
                      ? "bg-red-700 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <DataTable
            title="Recent Transactions"
            titleIcon={<Activity className="h-4 w-4" />}
            headerBadge={`${filteredTransactions.length} Showing`}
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
                  <Badge variant="outline" className="text-xs font-semibold uppercase">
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
                      row.status === "credit" ? "text-emerald-600" : "text-red-600"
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
            data={filteredTransactions}
            itemsPerPage={5}
            emptyMessage="No recent transactions recorded"
            emptyIcon={<Activity className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            cardWrapper={true}
          />
        </div>
      </div>
    </div>
  );
}
