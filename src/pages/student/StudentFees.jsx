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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import LoadingComponent from "@/components/common/LoadingComponent";
import { createOrder, getMyFees } from "@/services/fees.service";
import useRazorpay from "@/hooks/useRazorpay";
import { API_URL } from "@/utils/constants";
import axios from "axios";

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
  const isRazorpayLoaded = useRazorpay();
  const { studentId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [fees, setFees] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [studentData, setStudentData] = useState(null);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [limit] = useState(10);

  // Stats state
  const [stats, setStats] = useState({
    counts: { paid: 0, pending: 0, overdue: 0, partial_paid: 0 },
    amounts: { paid: 0, pending: 0, overdue: 0 },
    pieData: [],
    totalAmount: 0,
  });

  const responseHandler = async (response, order) => {
    try {
      const verifyData = {
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_order_id: response.razorpay_order_id,
        razorpay_signature: response.razorpay_signature,
        studentId: studentId,
        feeId: order.feeId,
        amount: order.amount,
      };

      console.log("order: ", order);
      console.log("response: ", response);
      const res = await axios.post(
        `${API_URL}/razorpay/verify-payment`,
        {
          verifyData,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      console.log(res);
      const data = await res.data;

      if (data.success) {
        alert("Payment Verified & Updated Successfully!");
        fetchData();
      } else {
        alert("Verification Failed: " + data.message);
      }
    } catch (error) {
      console.error("Verification Error:", error);
      alert(
        "Payment succeeded but verification failed. Please contact support.",
      );
    }
  };

  const payFees = async (feeId) => {
    const data = await createOrder(feeId);
    openCheckout(data);
  };

  const openCheckout = (order) => {
    if (!isRazorpayLoaded || !order.key) {
      alert("Payment SDK is loading... please wait.");
      return;
    }

    const options = {
      key: order.key,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      razorpay_account_id: order?.razorpay_account_id,
      name: "School Fee Payment",
      description: "Online Fee Payment",
      handler: async (response) => {
        responseHandler(response, order);
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", function (response) {
      alert("Payment Failed: " + response.error.description);
    });

    rzp.open();
  };

  const fetchData = async (page = currentPage, search = searchQuery) => {
    setLoading(true);
    try {
      console.log("🔄 Fetching page:", page, "search:", search);

      const response = await getMyFees({
        page,
        limit,
        search,
      });

      console.log("📦 Fetched response:", response);

      if (response.success) {
        setFees(response.data || []);
        setStudentData(response.studentData);
        setStats(
          response.stats || {
            counts: { paid: 0, pending: 0, overdue: 0, partial_paid: 0 },
            amounts: { paid: 0, pending: 0, overdue: 0 },
            pieData: [],
            totalAmount: 0,
          },
        );
        setCurrentPage(response.pagination?.currentPage || 1);
        setTotalPages(response.pagination?.totalPages || 1);
        setTotalRecords(response.pagination?.totalRecords || 0);
      }
    } catch (error) {
      console.error("❌ Error fetching fees:", error);
      setFees([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(1, "");
  }, [studentId]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery !== undefined) {
        setCurrentPage(1);
        fetchData(1, searchQuery);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      fetchData(newPage, searchQuery);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading && currentPage === 1) {
    return <LoadingComponent />;
  }

  if (!fees || (fees.length === 0 && currentPage === 1 && !searchQuery)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">No fees data found for this student.</p>
      </div>
    );
  }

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
                  <p className="text-xs text-gray-500">View fees details</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => fetchData(currentPage, searchQuery)}
                className="hover:bg-gray-50"
                disabled={loading}
              >
                <RefreshCw
                  className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
        {/* Student Info Card */}
        {studentData && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-bold text-lg">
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
        )}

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
                  {formatCurrency(stats.totalAmount)}
                </span>
              </div>

              {/* Pie Chart */}
              {stats.pieData && stats.pieData.length > 0 ? (
                <ResponsiveContainer width="100%" height={230}>
                  <PieChart>
                    <Pie
                      data={stats.pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                    >
                      {stats.pieData.map((entry, idx) => (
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

              {/* Stats Grid */}
              <div className="grid sm:grid-cols-3 gap-3 mt-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-xs text-green-600 font-semibold mb-1">
                    Paid
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(stats.amounts?.paid || 0)}
                  </div>
                </div>

                <div className="text-center p-3 bg-purple-50 rounded-lg">
                  <div className="text-xs text-purple-600 font-semibold mb-1">
                    Pending
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(stats.amounts?.pending || 0)}
                  </div>
                </div>

                <div className="text-center p-3 bg-red-50 rounded-lg">
                  <div className="text-xs text-red-600 font-semibold mb-1">
                    Overdue
                  </div>
                  <div className="text-sm font-bold text-gray-900">
                    {formatCurrency(stats.amounts?.overdue || 0)}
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
                      Page {currentPage} of {totalPages} • {totalRecords} total
                      records
                    </p>
                  </div>
                </div>
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search by month or status..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                {loading ? (
                  <div className="p-12 flex justify-center">
                    <LoadingComponent />
                  </div>
                ) : (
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
                      {fees.length > 0 ? (
                        fees.map((fee) => (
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
                                    Pending:{" "}
                                    {formatCurrency(fee.dueAmount || 0)}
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
                                size="sm"
                                className={
                                  "bg-red-700 hover:bg-red-800 disabled:bg-gray-400"
                                }
                                disabled={fee.status === "paid"}
                                onClick={() => payFees(fee?._id)}
                              >
                                {fee.status === "paid" ? (
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                ) : (
                                  <IndianRupee className="h-4 w-4 mr-1" />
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
                              {searchQuery
                                ? `No fees found matching "${searchQuery}"`
                                : "No fees found"}
                            </p>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                )}
              </div>

              {/* Pagination */}
              {totalPages > 1 && !loading && (
                <div className="border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-sm text-gray-600">
                    Showing {(currentPage - 1) * limit + 1} to{" "}
                    {Math.min(currentPage * limit, totalRecords)} of{" "}
                    {totalRecords} entries
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>

                    <div className="flex items-center gap-1">
                      {[...Array(totalPages)].map((_, idx) => {
                        const page = idx + 1;
                        // Show first, last, and pages around current
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 1 && page <= currentPage + 1)
                        ) {
                          return (
                            <Button
                              key={page}
                              variant={
                                currentPage === page ? "default" : "outline"
                              }
                              size="sm"
                              onClick={() => handlePageChange(page)}
                              className={
                                currentPage === page
                                  ? "bg-red-700 hover:bg-red-800 min-w-10"
                                  : "min-w-10"
                              }
                            >
                              {page}
                            </Button>
                          );
                        } else if (
                          page === currentPage - 2 ||
                          page === currentPage + 2
                        ) {
                          return (
                            <span key={page} className="px-1">
                              ...
                            </span>
                          );
                        }
                        return null;
                      })}
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
