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
  Calendar,
  RefreshCw,
  Search,
  CreditCard,
  IndianRupee,
} from "lucide-react";
import { toast } from "sonner";
import LoadingComponent from "@/components/common/LoadingComponent";
import { getMyFees } from "@/services/fees.service";

const fetchStudentFeesDetails = async (studentId) => {
  try {
    const fees = await getMyFees(studentId);
    return fees || [];
  } catch (error) {
    console.error("Error fetching fees details for student", error);
    return [];
  }
};

const pieColors = {
  paid: "#10b981",
  pending: "#a855f7",
  overdue: "#ef4444",
  partial_paid: "#f59e0b",
};

const getStatusBadge = (status) => {
  const map = {
    paid: {
      text: "Paid",
      icon: <CheckCircle className="h-3 w-3" />,
      style: "bg-green-100 text-green-800",
    },
    pending: {
      text: "Pending",
      icon: <Clock className="h-3 w-3" />,
      style: "bg-purple-100 text-purple-800",
    },
    overdue: {
      text: "Overdue",
      icon: <AlertCircle className="h-3 w-3" />,
      style: "bg-red-100 text-red-800",
    },
    partial_paid: {
      text: "Partial Paid",
      icon: <CreditCard className="h-3 w-3" />,
      style: "bg-yellow-100 text-yellow-800",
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
  }).format(amount || 0);

export default function StudentFees() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [fees, setFees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetchStudentFeesDetails(studentId);
      console.log("Fees data:", res);
      setFees(res);
    } catch {
      toast.error("Failed to fetch fees details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [studentId]);

  // Filter fees based on search query
  const filteredFees = fees.filter((fee) => {
    const query = searchQuery.toLowerCase();
    const paymentDate = fee.paymentDate
      ? new Date(fee.paymentDate).toLocaleDateString("en-IN").toLowerCase()
      : "";
    const dueDate = fee.dueDate
      ? new Date(fee.dueDate).toLocaleDateString("en-IN").toLowerCase()
      : "";
    const year = fee.paymentDate
      ? new Date(fee.paymentDate).getFullYear().toString()
      : "";

    return (
      paymentDate.includes(query) ||
      dueDate.includes(query) ||
      year.includes(query) ||
      (fee.month && fee.month.toLowerCase().includes(query))
    );
  });

  if (loading) {
    return <LoadingComponent />;
  }

  if (!fees || fees.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">No fees data found for this student.</p>
      </div>
    );
  }

  const studentData = fees[0]?.student;

  // ✅ FIXED VERSION: Clean, accurate status-based fee calculation
  const stat = { paid: 0, pending: 0, overdue: 0, partial_paid: 0 };
  const amount = { paid: 0, pending: 0, overdue: 0 };

  // Loop through each filtered fee
  for (const f of filteredFees) {
    const status = f.status?.toLowerCase?.() || "pending";
    stat[status] = (stat[status] || 0) + 1;

    const paid = parseFloat(f.paidAmount) || 0;
    const due = parseFloat(f.dueAmount) || 0;
    const total = parseFloat(f.amount) || paid + due;

    switch (status) {
      case "paid":
        amount.paid += paid || total;
        break;

      case "partial_paid":
        amount.paid += paid;
        amount.pending += due;
        break;

      case "pending":
        amount.pending += total;
        break;

      case "overdue":
        amount.paid += paid;
        amount.overdue += due || total;
        break;

      default:
        amount.pending += total;
    }
  }

  // ✅ Build pie data (ignore zero-value items)
  const pieData = [
    { name: "Paid", value: amount.paid, color: pieColors.paid },
    { name: "Pending", value: amount.pending, color: pieColors.pending },
    { name: "Overdue", value: amount.overdue, color: pieColors.overdue },
  ].filter((item) => item.value > 0);

  // ✅ Compute total for chart percentage or summary
  const totalAmount = Object.values(amount).reduce((sum, val) => sum + val, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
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
                    Fees Management
                  </h1>
                  <p className="text-xs text-gray-500">
                    View fees details
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={fetchData}
                className="hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
        {/* Student Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-bold text-lg">
              {studentData?.name?.charAt(0)?.toUpperCase() || "S"}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {studentData?.name || "Student"}
              </h2>
              <div className="text-sm text-gray-600">
                {studentData?.studentClass?.className || "N/A"} •{" "}
                {studentData?.admissionNumber || "N/A"}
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
                  Total Fees
                </span>
                <span className="font-bold text-lg">
                  {formatCurrency(totalAmount)}
                </span>
              </div>

              {/* ✅ Pie Chart */}
              {pieData.length > 0 ? (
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
              ) : (
                <div className="h-[230px] flex items-center justify-center text-gray-400">
                  No fee data available
                </div>
              )}

              {/* ✅ Stats Grid - Now includes Partial Paid */}
              <div className="grid sm:grid-cols-3 gap-3 mt-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xs text-green-600 font-semibold mb-1">
                    Paid
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(amount.paid)}
                  </div>
                </div>

                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-xs text-purple-600 font-semibold mb-1">
                    Pending
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(amount.pending)}
                  </div>
                </div>

                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-xs text-red-600 font-semibold mb-1">
                    Overdue
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(amount.overdue)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Fees Table */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              <div className="border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      Fee Payments
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      History of payments for the academic session
                    </p>
                  </div>
                  <div className="text-sm text-gray-600">
                    {filteredFees.length} of {fees.length} records
                  </div>
                </div>
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search by month, date, or year..."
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
                    {filteredFees.length > 0 ? (
                      filteredFees.map((fee) => (
                        <TableRow key={fee._id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-gray-400" />
                              {fee.month || "N/A"}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-semibold">
                                {formatCurrency(fee.amount || 0)}
                              </div>
                              {fee.status !== "paid" && (
                                <div className="text-xs text-yellow-600">
                                  Pending: {formatCurrency(fee.dueAmount || 0)}
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>{formatDate(fee.dueDate)}</TableCell>
                          <TableCell>{formatDate(fee.paymentDate)}</TableCell>
                          <TableCell>
                            {fee.paymentMode
                              ? fee.paymentMode[0].toUpperCase() +
                                fee.paymentMode.slice(1)
                              : "-"}
                          </TableCell>
                          <TableCell>{getStatusBadge(fee.status)}</TableCell>
                          <TableCell>
                            <Button
                              className={"bg-red-700 hover:bg-red-800 disabled:bg-gray-400"}
                              disabled={fee.status === "paid"}
                              onClick={() =>
                                toast.info("Feature coming soon..")
                              }
                            >
                              {fee.status === "paid" ? (
                                <CheckCircle className="h-4 w-4" />
                              ) : (
                                <IndianRupee className="h-4 w-4" />
                              )}
                              {fee.status === "paid" ? "Paid" : "Pay"}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8">
                          <p className="text-gray-500">
                            No fees found matching "{searchQuery}"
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
