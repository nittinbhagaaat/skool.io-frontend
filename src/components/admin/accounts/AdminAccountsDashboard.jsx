// pages/AdminAccountsDashboard.tsx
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
  RefreshCw,
  Download,
  ArrowLeft,
  Calendar,
  Activity,
  MonitorCog,
  PartyPopper,
  File,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";
import { useNavigate } from "react-router-dom";
import { getAccountsDashboard } from "@/services/account.service";

const PIE_COLORS = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
];

export default function AdminAccountsDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchDashboard = async () => {
    try {
      const data = await getAccountsDashboard();
      setDashboardData(data);
    } catch (error) {
      console.error("Error fetching dashboard:", error);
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

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6 flex flex-col md:flex-row justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Accounts Dashboard
                </h1>
                <p className="text-gray-500 text-sm mt-1 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex gap-2 mt-2">
              <Button
                variant="outline"
                onClick={handleRefresh}
                disabled={refreshing}
                className="bg-red-700 flex-1 hover:bg-red-800 hover:text-white text-white backdrop-blur-sm"
              >
                <RefreshCw
                  className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
              <Button variant="outline" className="backdrop-blur-sm">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Total Collectable Fees */}
          <Card className="hover:shadow-xl col-span-1 transition-all duration-300 border-l-4 border-l-black p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-gray-100 rounded-xl">
                  <MonitorCog className="w-6 h-6 text-black" />
                </div>
                <Badge className="bg-gray-100 text-gray-700 border-gray-200">
                  Collectable
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Total Collectable Fees
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹
                  {(kpis?.totalCollectableFeesMonth || 0).toLocaleString(
                    "en-IN"
                  )}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Net Profit */}
          <Card className="hover:shadow-xl col-span-2 transition-all duration-300 bg-linear-to-br from-red-700 to-red-800 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <IndianRupee className="h-12 w-12 opacity-80" />
                <Activity className="h-6 w-6" />
              </div>
              <p className="text-emerald-100 text-sm font-medium mb-2">
                NET PROFIT (MONTH)
              </p>
              <p className="text-5xl font-bold">
                ₹{(kpis?.netProfit || 0).toLocaleString("en-IN")}
              </p>
              <p className="text-emerald-100 text-xs mt-4">
                Margin: {cashFlow.profitMargin}%
              </p>
            </CardContent>
          </Card>

          {/* Partial Pending Fees */}
          <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-pink-500 p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-pink-100 rounded-xl">
                  <MonitorCog className="w-6 h-6 text-pink-500" />
                </div>
                <Badge className="bg-pink-100 text-pink-700 border-pink-200">
                  Partial Pending
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Partial Pending Fees
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹
                  {(kpis?.partialPendingFeesMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Fees Collected */}
          <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-blue-500 p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-xl">
                  <IndianRupee className="w-6 h-6 text-blue-600" />
                </div>
                <Badge className="bg-green-100 text-green-700 border-green-200">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Collected
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Fees Collected (Month)
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{(kpis?.totalFeesMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Pending Fees */}
          <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-orange-500 p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-orange-100 rounded-xl">
                  <CreditCard className="w-6 h-6 text-orange-600" />
                </div>
                <Badge variant="destructive">Pending</Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending Fees</p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{(kpis?.pendingFeesMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Payroll */}
          <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-purple-500 p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-purple-100 rounded-xl">
                  <Wallet className="w-6 h-6 text-purple-600" />
                </div>
                <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                  Payroll
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Total Payroll (Month)
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{(kpis?.totalPayrollMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Expenses */}
          <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-red-500 p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-red-100 rounded-xl">
                  <ArrowDownRight className="w-6 h-6 text-red-600" />
                </div>
                <Badge className="bg-red-100 text-red-700 border-red-200">
                  <TrendingDown className="h-3 w-3 mr-1" />
                  Expenses
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Total Expenses (Month)
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{(kpis?.totalExpensesMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Total Income */}
          <Card className="hover:shadow-xl transition-all duration-300 border-l-4 border-l-green-500 p-0">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 bg-green-100 rounded-xl">
                  <ArrowUpRight className="w-6 h-6 text-green-600" />
                </div>
                <Badge className="bg-green-100 text-green-700 border-green-200">
                  Income
                </Badge>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">
                  Other Income (Month)
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  ₹{(kpis?.totalIncomeMonth || 0).toLocaleString("en-IN")}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trends */}
          <Card className="hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-700" />
                Financial Trends (Last 6 Months)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyTrends}>
                  <defs>
                    <linearGradient id="colorFees" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#3b82f6"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                    <linearGradient
                      id="colorExpenses"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#ef4444"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="fees"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorFees)"
                    name="Fees"
                  />
                  <Area
                    type="monotone"
                    dataKey="expenses"
                    stroke="#ef4444"
                    fillOpacity={1}
                    fill="url(#colorExpenses)"
                    name="Expenses"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Income vs Expense Comparison */}
          <Card className="hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-red-700" />
                Income vs Expenses Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyTrends}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                    formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
                  />
                  <Legend />
                  <Bar
                    dataKey="fees"
                    fill="#3b82f6"
                    name="Fees"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    dataKey="income"
                    fill="#10b981"
                    name="Income"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    dataKey="expenses"
                    fill="#ef4444"
                    name="Expenses"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar
                    dataKey="payroll"
                    fill="#f59e0b"
                    name="Payroll"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Expenses by Category */}
          <Card className="hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ArrowDownRight className="h-5 w-5 text-red-700" />
                Expenses by Category
              </CardTitle>
            </CardHeader>
            <CardContent className={"h-full flex items-center justify-center"}>
              {expensesByCategory && expensesByCategory?.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={expensesByCategory}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={(entry) =>
                        `${entry.name}: ₹${entry.value.toLocaleString()}`
                      }
                      labelLine={false}
                    >
                      {expensesByCategory.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={PIE_COLORS[index % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p className="flex items-center justify-center text-gray-500">
                  {" "}
                  No data to show
                </p>
              )}
            </CardContent>
          </Card>

          {/* Income by Source */}
          <Card className="hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <ArrowUpRight className="h-5 w-5 text-red-700" />
                Income Sources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={incomeBySource}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label={(entry) => `${entry.name}`}
                  >
                    {incomeBySource.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Fee Collection Status */}
          <Card className="hover:shadow-xl transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-red-700" />
                Fee Collection Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={feeCollectionStatus}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {feeCollectionStatus.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="hover:shadow-xl transition-all duration-300 p-0 overflow-hidden">
          <CardHeader className="bg-gray-50 border-b pt-6">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-700" />
                Recent Transactions
              </CardTitle>
              <Badge variant="outline">{recentTransactions.length} Total</Badge>
            </div>
          </CardHeader>
          <CardContent className="pb-6">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead className="font-semibold">#</TableHead>
                  <TableHead className="font-semibold">Type</TableHead>
                  <TableHead className="font-semibold">Description</TableHead>
                  <TableHead className="font-semibold">Date</TableHead>
                  <TableHead className="font-semibold text-right">
                    Amount
                  </TableHead>
                  <TableHead className="font-semibold text-center">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentTransactions.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-center py-12 text-gray-500"
                    >
                      <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>No recent transactions</p>
                    </TableCell>
                  </TableRow>
                ) : (
                  recentTransactions.map((transaction, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="font-medium text-gray-500">
                        {index + 1}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{transaction.type}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">
                        {transaction.description}
                      </TableCell>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell className="text-right font-semibold">
                        <span
                          className={
                            transaction.status === "credit"
                              ? "text-green-600"
                              : "text-red-600"
                          }
                        >
                          {transaction.status === "credit" ? "+" : "-"}₹
                          {transaction.amount?.toLocaleString("en-IN")}
                        </span>
                      </TableCell>
                      <TableCell className="text-center">
                        {transaction.status === "credit" ? (
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            Credit
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-700 border-red-200">
                            <ArrowDownRight className="h-3 w-3 mr-1" />
                            Debit
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
