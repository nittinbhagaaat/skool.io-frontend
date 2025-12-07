/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Calendar,
  RefreshCw,
  Search,
  Mail,
  Phone,
} from "lucide-react";
import { toast } from "sonner";
import { TeacherPayrollUpdate } from "../../../components/admin/payroll/TeacherPayrollUpdate";
import { getPayrollByTeacherId } from "../../../services/payroll.service";
import LoadingComponent from "@/components/common/LoadingComponent";

const fetchTeacherPayrollDetails = async (teacherId) => {
  try {
    const payrolls = await getPayrollByTeacherId(teacherId);
    return payrolls || [];
  } catch (error) {
    console.error("Error fetching payroll details for teacher", error);
    return [];
  }
};

const pieColors = { paid: "#10b981", pending: "#f59e0b", overdue: "#ef4444" };

const getStatusBadge = (status) => {
  const map = {
    paid: {
      text: "Paid",
      icon: <CheckCircle className="h-3 w-3 mr-1" />,
      style: "bg-green-100 text-green-800",
    },
    pending: {
      text: "Pending",
      icon: <Clock className="h-3 w-3 mr-1" />,
      style: "bg-yellow-100 text-yellow-800",
    },
    overdue: {
      text: "Overdue",
      icon: <AlertCircle className="h-3 w-3 mr-1" />,
      style: "bg-red-100 text-red-800",
    },
  };
  return (
    <Badge variant="secondary" className={map[status]?.style || ""}>
      {map[status]?.icon}
      {map[status]?.text || status}
    </Badge>
  );
};

const formatDate = (dateString) =>
  dateString
    ? new Date(dateString).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "-";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(amount);

export default function AdminPayrollDetails() {
  const { teacherId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [payrolls, setPayrolls] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetchTeacherPayrollDetails(teacherId);
      console.log(res);
      setPayrolls(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [teacherId]);

  // Filter payrolls based on search query
  const filteredPayrolls = payrolls.filter((payroll) => {
    const query = searchQuery.toLowerCase();
    const paymentDate = payroll.paymentDate
      ? new Date(payroll.paymentDate).toLocaleDateString("en-IN").toLowerCase()
      : "";
    const dueDate = payroll.dueDate
      ? new Date(payroll.dueDate).toLocaleDateString("en-IN").toLowerCase()
      : "";
    const year = payroll.paymentDate
      ? new Date(payroll.paymentDate).getFullYear().toString()
      : "";
    const month = payroll.month ? payroll.month.toLowerCase() : "";

    return (
      paymentDate.includes(query) ||
      dueDate.includes(query) ||
      year.includes(query) ||
      month.includes(query)
    );
  });

  if (loading) {
    return <LoadingComponent />;
  }

  if (!payrolls || payrolls.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">No payroll data found for this teacher.</p>
      </div>
    );
  }

  const teacherData = payrolls[0]?.teacher;

  // Calculate pie data based on filtered payrolls
  const stat = { paid: 0, pending: 0, overdue: 0 };
  const amount = { paid: 0, pending: 0, overdue: 0 };

  for (let p of filteredPayrolls) {
    const status = p.status;
    stat[status] = (stat[status] || 0) + 1;
    amount[status] = (amount[status] || 0) + (parseFloat(p.amount) || 0);
  }
  console.log("Stats:", stat);
  console.log("Amounts:", amount);

  const pieData = [
    { name: "Paid", value: amount.paid, color: pieColors.paid },
    { name: "Pending", value: amount.pending, color: pieColors.pending },
    { name: "Overdue", value: amount.overdue, color: pieColors.overdue },
  ].filter((entry) => entry.value > 0); // Only include non-zero values

  const totalAmount = amount.paid + amount.pending + amount.overdue;

  console.log("Pie Data:", pieData);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center flex-col space-y-3 md:flex-row justify-between">
            <div className="flex flex-start items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="bg-red-700 hover:bg-red-800 text-white rounded-lg h-10 w-10 flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Payroll Management
                </h1>
                <p className="text-sm text-gray-600">
                  Manage teacher salary and payments
                </p>
              </div>
            </div>
            <div className="flex items-center max-md:flex-1 max-md:w-full gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchData}
                className="border-gray-300 flex-1"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
              <Button
                className="bg-red-700 hover:bg-red-800 flex-1"
                size="sm"
                onClick={() => toast.info("Feature coming soon.")}
              >
                <Download className="h-4 w-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
        {/* Teacher Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-linear-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-bold text-lg">
              {teacherData?.name?.charAt(0)?.toUpperCase() || "T"}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {teacherData?.name || "Teacher"}
              </h2>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Mail className="h-3 w-3" />
                  {teacherData?.email || "N/A"}
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="h-3 w-3" />
                  {teacherData?.phone || "N/A"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Pie & Stats */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between mb-4">
                <span className="text-gray-600 text-sm font-medium">
                  Total Salary
                </span>
                <span className="font-bold text-lg">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
              
              {pieData.length === 0 ? (
                <div className="h-[230px] flex items-center justify-center text-gray-400">
                  <p className="text-sm">No payment data to display</p>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={230}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                    >
                      {pieData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => formatCurrency(value)} />
                  </PieChart>
                </ResponsiveContainer>
              )}
              
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="text-center">
                  <div className="text-xs text-green-600 font-semibold">
                    Paid
                  </div>
                  <div className="text-xs font-medium">
                    {formatCurrency(amount.paid)}
                  </div>
                  <div className="text-xs text-gray-400">{stat.paid} times</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-yellow-600 font-semibold">
                    Pending
                  </div>
                  <div className="text-xs font-medium">
                    {formatCurrency(amount.pending)}
                  </div>
                  <div className="text-xs text-gray-400">
                    {stat.pending} times
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-red-600 font-semibold">
                    Overdue
                  </div>
                  <div className="text-xs font-medium">
                    {formatCurrency(amount.overdue)}
                  </div>
                  <div className="text-xs text-gray-400">
                    {stat.overdue} times
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Payroll Table */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Salary Payments
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      History of salary payments for the academic session
                    </p>
                  </div>
                  <div className="text-sm text-gray-600">
                    {filteredPayrolls.length} of {payrolls.length} records
                  </div>
                </div>
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search by date, month, or year..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Month</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Paid Date</TableHead>
                      <TableHead>Payment Mode</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredPayrolls.length > 0 ? (
                      filteredPayrolls.map((payroll) => (
                        <TableRow key={payroll._id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              {payroll.month || "N/A"}
                            </div>
                          </TableCell>
                          <TableCell>
                            {formatCurrency(payroll.amount || 0)}
                          </TableCell>
                          <TableCell>{formatDate(payroll.dueDate)}</TableCell>
                          <TableCell>
                            {formatDate(payroll.paymentDate)}
                          </TableCell>
                          <TableCell>
                            {payroll.paymentMode
                              ? payroll.paymentMode[0].toUpperCase() +
                                payroll.paymentMode.slice(1)
                              : "-"}
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(
                              payroll.isPaid ? "paid" : payroll.status
                            )}
                          </TableCell>
                          <TableCell>
                            <TeacherPayrollUpdate
                              payroll={payroll}
                              fetchData={fetchData}
                            />
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8">
                          <p className="text-gray-500">
                            No payrolls found matching "{searchQuery}"
                          </p>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
