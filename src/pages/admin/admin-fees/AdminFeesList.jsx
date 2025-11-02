import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Search,
  Eye,
  Users,
  RefreshCw,
  Download,
  Phone,
  Mail,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { getAllFees } from "../../../services/fees.service";
import { AdminFeesUpdate } from "./AdminFeesUpdate";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function AdminFeesList() {
  const navigate = useNavigate();
  const [fees, setFees] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState("all");

  // Fetch data
  const fetchData = async () => {
    try {
      setLoading(true);
      const [feesData, classesData] = await Promise.all([
        getAllFees(),
        getAllClasses(),
      ]);
      setFees(feesData || []);
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter students
  const filteredFees = useMemo(() => {
    let filtered = fees;

    // Filter by class
    if (classFilter !== "all") {
      filtered = filtered.filter(
        (fees) =>
          fees?.student?.studentClass?._id === classFilter ||
          fees?.student.studentClass === classFilter
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (fees) =>
          fees?.student.name?.toLowerCase().includes(query) ||
          fees?.student.username?.toLowerCase().includes(query) ||
          fees?.student.admissionNumber?.toLowerCase().includes(query) ||
          fees?.student.phone?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [fees, classFilter, searchQuery]);

  // Handle view details
  const handleViewDetails = (studentId) => {
    navigate(`/school/accounts/fees/details/${studentId}`);
  };

  // Format currency
  const formatCurrency = (amount) => {
    if (!amount || isNaN(amount)) return "₹0.00";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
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
                    Manage student fees and payments
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <Button
                  variant="outline"
                  onClick={fetchData}
                  className="border-red-200 hover:bg-red-50"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button
                  className="bg-red-700 hover:bg-red-800 text-white"
                  onClick={() => toast.info("Export feature coming soon")}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, username, or phone..."
                  className="pl-10 border-red-200 focus:border-red-400"
                />
              </div>
            </div>

            {/* Class Filter */}
            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-full md:w-48 border-red-200 focus:border-red-400">
                <SelectValue placeholder="Filter by class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    All Students ({fees.length})
                  </div>
                </SelectItem>
                {classes.map((cls) => (
                  <SelectItem key={cls._id} value={cls._id}>
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4" />
                      {cls?.className}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Badge variant="secondary" className="px-3 py-2">
              {filteredFees.length} student(s)
            </Badge>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {filteredFees.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Student
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Contact
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Fees Status
                    </TableHead>
                    <TableHead className="text-right py-4 px-6 font-semibold text-gray-700 text-sm">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {filteredFees.map((fees) => (
                    <TableRow
                      key={fees?.student._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Student Info */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-semibold">
                            {fees?.student.name?.charAt(0)?.toUpperCase() ||
                              "?"}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {fees?.student.name || "Unknown"}
                            </div>
                            <div className="text-sm text-gray-500">
                              {fees?.student.username || "N/A"}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Contact */}
                      <TableCell className="py-4 px-6">
                        <div className="space-y-1">
                          {fees?.student.phone && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Phone className="h-3 w-3" />
                              {fees?.student.phone}
                            </div>
                          )}
                          {fees?.student.email && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="h-3 w-3" />
                              {fees?.student.email}
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Fees Status */}
                      <TableCell className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="font-semibold text-gray-900">
                            {formatCurrency(fees?.amount)}
                          </div>
                          <Badge
                            variant="secondary"
                            className={
                              fees?.isPaid
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }
                          >
                            {fees.isPaid ? "Paid" : "Pending"}
                          </Badge>
                        </div>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewDetails(fees?.student?._id)}
                            className="border-gray-300 hover:bg-gray-50"
                          >
                            <Eye className="h-4 w-4" />
                            Details
                          </Button>
                          <AdminFeesUpdate fees={fees} fetchData={fetchData} />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Students Found
              </h3>
              <p className="text-gray-600">
                {searchQuery || classFilter !== "all"
                  ? "No students match your search criteria."
                  : "No students available."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
