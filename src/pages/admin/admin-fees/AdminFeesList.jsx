/* eslint-disable react-hooks/exhaustive-deps */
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
  Phone,
  Mail,
  GraduationCap,
  AlertCircle,
  Printer,
} from "lucide-react";
import { getAllClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function AdminFeesList() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState("");

  // Fetch classes
  const fetchClassesData = async () => {
    try {
      setLoading(true);
      const classesData = await getAllClasses();
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching classes:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch students by class
  const fetchStudentsData = async () => {
    if (classFilter) {
      try {
        setLoading(true);
        const studentsData = await getStudentsByClass(classFilter);
        setStudents(studentsData || []);
      } catch (error) {
        console.error("Error fetching students:", error);
        setStudents([]);
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchClassesData();
  }, []);

  useEffect(() => {
    if (classFilter) {
      fetchStudentsData();
    } else {
      setStudents([]);
    }
  }, [classFilter]);

  // Filter students
  const filteredStudents = useMemo(() => {
    let filtered = students;

    // Only show students if a class is selected
    if (!classFilter) {
      return [];
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (student) =>
          student?.name?.toLowerCase().includes(query) ||
          student?.username?.toLowerCase().includes(query) ||
          student?.admissionNumber?.toLowerCase().includes(query) ||
          student?.phone?.toLowerCase().includes(query) ||
          student?.email?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [students, classFilter, searchQuery]);

  // Handle view details
  const handleViewDetails = (studentId) => {
    navigate(`/school/accounts/fees/details/${studentId}`);
  };

  // Format currency
  const formatCurrency = (amount) => {
    if (!amount || isNaN(amount)) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const calculateTotalFees = (student) => {
    let sum =
      student.fees &&
      student.fees.reduce((sum, val) => Number(sum) + Number(val?.amount), 0);
    if (student.transport) {
      sum += Number(student.transport.fees);
    }
    return sum;
  };

  if (loading) {
    return <LoadingComponent />;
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
                    Student Fees Management
                  </h1>
                  <p className="text-xs text-gray-500">
                    View and manage student fees by class
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  fetchClassesData();
                  if (classFilter) fetchStudentsData();
                }}
                className="hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Class Filter */}
            <Select value={classFilter} onValueChange={setClassFilter}>
              <SelectTrigger className="w-full md:w-64">
                <SelectValue placeholder="Select a class (Required)" />
              </SelectTrigger>
              <SelectContent>
                {classes.length > 0 ? (
                  classes.map((cls) => (
                    <SelectItem key={cls._id} value={cls._id}>
                      <div className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4" />
                        {cls?.className}
                      </div>
                    </SelectItem>
                  ))
                ) : (
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    No classes available
                  </div>
                )}
              </SelectContent>
            </Select>

            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    classFilter
                      ? "Search by name, admission no, phone..."
                      : "Select a class to enable search"
                  }
                  className="pl-10 focus:border-red-400"
                  disabled={!classFilter}
                />
              </div>
            </div>

            {/* Results Badge */}
            {classFilter && (
              <Badge variant="secondary" className="px-3 py-2 self-center">
                {filteredStudents.length} student(s)
              </Badge>
            )}
          </div>

          {/* Warning message if no class selected */}
          {!classFilter && (
            <div className="mt-4 flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />
              <p className="text-sm text-amber-800">
                <strong>Please select a class</strong> to view student fees
              </p>
            </div>
          )}
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {!classFilter ? (
            // Show message when no class is selected
            <div className="text-center py-16">
              <GraduationCap className="h-20 w-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Select a Class to Begin
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                Choose a class from the dropdown above to view and manage
                student fees for that class.
              </p>
            </div>
          ) : filteredStudents.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Student Details
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Class
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Contact
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Status (
                      <span className="text-red-700">
                        {new Date().toLocaleString("en-US", { month: "long" })}
                      </span>
                      )
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Fee Details
                    </TableHead>
                    <TableHead className="text-right py-4 px-6 font-semibold text-gray-700 text-sm">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {filteredStudents.map((student) => {
                    const totalFees = calculateTotalFees(student);

                    return (
                      <TableRow
                        key={student._id}
                        className={`hover:bg-gray-50 transition-colors`}
                      >
                        {/* Student Info */}
                        <TableCell className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-linear-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-semibold">
                              {student?.name?.charAt(0)?.toUpperCase() || "?"}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">
                                {student?.name || "Unknown"}
                              </div>
                              <div className="text-sm text-gray-500">
                                Adm. No: {student?.admissionNumber || "N/A"}
                              </div>
                            </div>
                          </div>
                        </TableCell>

                        {/* Class */}
                        <TableCell className="py-4 px-6">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-900">
                              {student?.studentClass?.className || "N/A"}
                            </span>
                          </div>
                        </TableCell>

                        {/* Contact */}
                        <TableCell className="py-4 px-6">
                          <div className="space-y-1">
                            {student?.phone && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Phone className="h-3 w-3" />
                                {student.phone}
                              </div>
                            )}
                            {student?.email && (
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Mail className="h-3 w-3" />
                                {student.email}
                              </div>
                            )}
                          </div>
                        </TableCell>

                        {/* Status */}
                        <TableCell className="py-4 px-6">
                          <div className="space-y-1">
                            <div className="font-semibold text-gray-900">
                              <Badge
                                className={`text-gray-800 outline ${
                                  student?.feeStatus == "paid"
                                    ? "bg-green-200"
                                    : student?.feeStatus == "pending"
                                    ? "bg-red-200"
                                    : "bg-yellow-200"
                                }`}
                              >
                                {student?.feeStatus}
                              </Badge>
                            </div>
                          </div>
                        </TableCell>

                        {/* Fee Details */}
                        <TableCell className="py-4 px-6">
                          <div className="space-y-1">
                            <div className="font-semibold text-gray-900">
                              Total: {formatCurrency(totalFees)}
                            </div>
                          </div>
                        </TableCell>

                        {/* Actions */}
                        <TableCell className="py-4 px-6">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewDetails(student._id)}
                              className="border-gray-300 hover:bg-gray-50"
                            >
                              <Eye className="h-4 w-4" />
                              Details
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewDetails(student._id)}
                              className="border-gray-300 hover:bg-gray-50"
                            >
                              <Printer className="h-4 w-4" />
                              Print
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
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
                {searchQuery
                  ? "No students match your search criteria."
                  : "No students found in the selected class."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
