import { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  User,
  Eye,
  Download,
  RefreshCw,
  ArrowLeft,
  Phone,
  Mail,
  Users,
  Calendar,
  CheckCircle,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { getAllPayrolls } from "@/services/payroll.service";
import { TeacherPayrollUpdate } from "../../../components/admin/payroll/TeacherPayrollUpdate";

export default function AdminPayrollList() {
  const navigate = useNavigate();
  const [payrolls, setPayrolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch payroll data
  const fetchPayrollsData = async () => {
    try {
      setLoading(true);
      const data = await getAllPayrolls();
      console.log(data);
      setPayrolls(data || []);
    } catch (error) {
      console.error("Error fetching payroll data:", error);
      toast.error("Failed to fetch payrolls");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  const formatDate = (dateString) =>
    dateString
      ? new Date(dateString).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "-";

  useEffect(() => {
    fetchPayrollsData();
  }, []);

  // Filter and search logic
  const filteredPayrolls = useMemo(() => {
    return payrolls.filter((payroll) => {
      if (searchTerm.trim()) {
        const search = searchTerm.toLowerCase();
        const teacher = payroll.teacher;
        return (
          teacher?.name?.toLowerCase().includes(search) ||
          teacher?.username?.toLowerCase().includes(search) ||
          teacher?.email?.toLowerCase().includes(search) ||
          teacher?.phone?.toLowerCase().includes(search) ||
          payroll.month?.toLowerCase().includes(search)
        );
      }
      return true;
    });
  }, [payrolls, searchTerm]);

  // Stats
  const statistics = useMemo(() => {
    const totalPaid = payrolls.reduce(
      (sum, p) => sum + (p.isPaid ? p.amount : 0),
      0
    );
    return {
      total: payrolls.length,
      totalAmount: totalPaid,
    };
  }, [payrolls]);

  const handleDetails = (teacherId) => {
    navigate(`/school/accounts/payroll/details/${teacherId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex space-y-4 flex-col sm:flex-row items-center justify-between">
            <div className="flex max-sm:flex-1 items-center gap-3">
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
            <div className="flex max-sm:flex-1 items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchPayrollsData}
                className="border-gray-300 flex-1 rounded-full"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button
                className="bg-red-700 hover:bg-red-800 flex-1 rounded-full"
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
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow-sm p-6 outline">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Payrolls</p>
                <p className="text-2xl font-bold text-gray-900">
                  {statistics.total}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-700" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6 outline">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Paid</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(statistics.totalAmount)}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search by teacher name, email, phone, or month..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          {searchTerm && (
            <div className="mt-2 text-sm text-gray-600">
              {filteredPayrolls.length} of {payrolls.length} records
            </div>
          )}
        </div>

        {/* Payroll Table */}
        {filteredPayrolls.length > 0 ? (
          <Card className="overflow-hidden shadow-sm p-0">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table className="w-full">
                  <TableHeader className="bg-gray-50 border-b border-gray-200">
                    <TableRow className="bg-gray-50 p-2">
                      <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">Teacher</TableHead>
                      <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">Contact</TableHead>
                      <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">Month</TableHead>
                      <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">Amount</TableHead>
                      <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">Payment Date</TableHead>
                      <TableHead className="text-right py-4 px-6 font-semibold text-gray-700 text-sm">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="divide-y divide-gray-100">
                    {filteredPayrolls.map((payroll) => (
                      <TableRow
                        key={payroll._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <TableCell className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-semibold">
                              {payroll.teacher?.profileImage ? (
                                <img
                                  src={payroll.teacher.profileImage}
                                  alt={payroll.teacher.name}
                                  className="w-10 h-10 rounded-full object-cover"
                                />
                              ) : (
                                payroll.teacher?.name
                                  ?.charAt(0)
                                  ?.toUpperCase() || "?"
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {payroll.teacher?.name || "N/A"}
                              </div>
                              <div className="text-sm text-gray-500">
                                {payroll.teacher?.username || "N/A"}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Phone className="h-3 w-3" />
                              {payroll.teacher?.phone || "N/A"}
                            </div>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Mail className="h-3 w-3" />
                              <span className="truncate max-w-[150px]">
                                {payroll.teacher?.email || "N/A"}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <span className="font-medium">
                              {payroll.month || "N/A"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(payroll.amount || 0)}
                          </span>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <span className="text-sm text-gray-600">
                            {formatDate(payroll.paymentDate)}
                          </span>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <div className="flex justify-end gap-2 items-center">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                handleDetails(payroll.teacher?._id)
                              }
                            >
                              <Eye className="h-4 w-4" />
                              Details
                            </Button>
                            <TeacherPayrollUpdate
                              payroll={payroll}
                              fetchData={fetchPayrollsData}
                            />
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {searchTerm ? "No Payrolls Found" : "No Payrolls Available"}
            </h3>
            <p className="text-gray-600 mb-4">
              {searchTerm
                ? "Try adjusting your search criteria."
                : "Payroll records will appear here once payments are processed."}
            </p>
            {searchTerm && (
              <Button
                variant="outline"
                onClick={() => setSearchTerm("")}
                className="border-red-200 hover:bg-red-50"
              >
                Clear Search
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
