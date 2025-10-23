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
} from "lucide-react";
import { toast } from "sonner";
import { getFeesByStudentId } from "../../../services/fees.service";
import { AdminFeesUpdate } from "./AdminFeesUpdate";

const fetchStudentFeesDetails = async (studentId) => {
  try {
    const fees = await getFeesByStudentId(studentId);
    return fees || [];
  } catch (error) {
    console.error("Error fetching fees details for student", error);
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

export default function AdminFeesDetails() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [fees, setFees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetchStudentFeesDetails(studentId);
      console.log(res);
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
      year.includes(query)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!fees || fees.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">No fees data found for this student.</p>
      </div>
    );
  }

  const studentData = fees[0]?.student;

  // Calculate pie data based on filtered fees
  const stat = { paid: 0, pending: 0, overdue: 0 };
  const amount = { paid: 0, pending: 0, overdue: 0 };

  for (let f of filteredFees) {
    const status = f.status;
    stat[status] = (stat[status] || 0) + 1;
    amount[status] = (amount[status] || 0) + (parseFloat(f.amount) || 0);
  }

  const pieData = [
    { name: "Paid", value: amount.paid || 0, color: pieColors.paid },
    { name: "Pending", value: amount.pending || 0, color: pieColors.pending },
    { name: "Overdue", value: amount.overdue || 0, color: pieColors.overdue },
  ];
  const totalAmount = amount.paid + amount.pending + amount.overdue;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="bg-red-700 hover:bg-red-800 text-white rounded-lg h-10 w-10 flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Fees Management
                </h1>
                <p className="text-sm text-gray-600">
                  Manage student fees and payments
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchData}
                className="border-gray-300"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                className="bg-red-700 hover:bg-red-800"
                size="sm"
                onClick={() => toast.info("Feature coming soon.")}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Report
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
                {studentData?.studentClass?.className || "N/A"} • Roll:{" "}
                {studentData?.admissionNumber || "N/A"} •{" "}
                {studentData?.email || "N/A"}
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
                    placeholder="Search by date, or year..."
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
                            {formatCurrency(fee.amount || 0)}
                          </TableCell>
                          <TableCell>{formatDate(fee.dueDate)}</TableCell>
                          <TableCell>{formatDate(fee.paymentDate)}</TableCell>
                          <TableCell>
                            {fee.paymentMode
                              ? fee.paymentMode[0].toUpperCase() +
                                fee.paymentMode.slice(1)
                              : "-"}
                          </TableCell>
                          <TableCell>
                            {getStatusBadge(fee.isPaid ? "paid" : fee.status)}
                          </TableCell>
                          <TableCell>
                            <AdminFeesUpdate
                              fees={fee}
                              fetchData={fetchStudentFeesDetails}
                            />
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
