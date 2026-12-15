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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  PlusIcon,
  Calendar,
  Sparkles,
} from "lucide-react";
import DataTable from "@/components/common/DataTable";
import { getAllClasses } from "@/services/class.service";
import { getStudentsByClass } from "@/services/student.service";
import { generateFees } from "@/services/fees.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";
import FeesHeader from "@/components/admin/accounts/fees/FeesHeader";
import {
  calculateStudentFeeBreakdown,
  getClassFeeStructuresTotal,
} from "@/utils/feeCalculator";

export default function AdminFeesList() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [classFilter, setClassFilter] = useState("");
  
  // Generate Fees State
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [generateMonth, setGenerateMonth] = useState("");
  const [generateAmount, setGenerateAmount] = useState("");
  const [generateDueDate, setGenerateDueDate] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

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
      const selectedCls = classes.find((c) => c._id === classFilter);
      const classDefaultAmount = getClassFeeStructuresTotal(selectedCls);
      if (classDefaultAmount > 0) {
        setGenerateAmount(String(classDefaultAmount));
      }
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

  const handleGenerateFeesSubmit = async (e) => {
    e.preventDefault();
    if (!classFilter || !generateMonth || !generateAmount || !generateDueDate) return;
    
    try {
      setIsGenerating(true);
      await generateFees({
        classId: classFilter,
        month: generateMonth,
        amount: Number(generateAmount),
        dueDate: generateDueDate
      });
      setIsGenerateModalOpen(false);
      setGenerateMonth("");
      setGenerateAmount("");
      setGenerateDueDate("");
      fetchStudentsData(); // Refresh the list
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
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
    return calculateStudentFeeBreakdown(student);
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <FeesHeader />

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
            
            {/* Generate Fees Button */}
            {classFilter && (
              <Button 
                onClick={() => setIsGenerateModalOpen(true)}
                className="bg-red-700 hover:bg-red-800 text-white"
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                Generate Fees
              </Button>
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
        {!classFilter ? (
          <div className="bg-white rounded-xl shadow-2xs border border-gray-200 p-16 text-center">
            <GraduationCap className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Select a Class to Begin
            </h3>
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              Choose a class from the dropdown above to view and manage student fees for that class.
            </p>
          </div>
        ) : (
          <DataTable
            title="Student Fee Records"
            titleIcon={<GraduationCap className="h-4 w-4" />}
            headerBadge={`${filteredStudents.length} Students`}
            columns={[
              {
                key: "studentDetails",
                label: "Student Details",
                render: (student) => (
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-800 font-bold text-xs">
                      {student?.name?.charAt(0)?.toUpperCase() || "?"}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-gray-900">
                        {student?.name || "Unknown"}
                      </div>
                      <div className="text-xs text-gray-500">
                        Adm. No: {student?.admissionNumber || "N/A"}
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                key: "class",
                label: "Class",
                render: (student) => (
                  <div className="flex items-center gap-1.5 text-xs text-gray-700 font-medium">
                    <GraduationCap className="h-3.5 w-3.5 text-gray-400" />
                    {student?.studentClass?.className || "N/A"}
                  </div>
                ),
              },
              {
                key: "contact",
                label: "Contact",
                render: (student) => (
                  <div className="space-y-0.5 text-xs text-gray-600">
                    {student?.phone && (
                      <div className="flex items-center gap-1.5">
                        <Phone className="h-3 w-3 text-gray-400" />
                        {student.phone}
                      </div>
                    )}
                    {student?.email && (
                      <div className="flex items-center gap-1.5">
                        <Mail className="h-3 w-3 text-gray-400" />
                        {student.email}
                      </div>
                    )}
                  </div>
                ),
              },
              {
                key: "status",
                label: `Status (${new Date().toLocaleString("en-US", { month: "short" })})`,
                render: (student) => (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${
                      student?.feeStatus === "paid"
                        ? "bg-emerald-100 text-emerald-800 border border-emerald-200"
                        : student?.feeStatus === "pending"
                        ? "bg-red-100 text-red-800 border border-red-200"
                        : "bg-amber-100 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {student?.feeStatus || "N/A"}
                  </span>
                ),
              },
              {
                key: "feeDetails",
                label: "Fee Details",
                render: (student) => {
                  const { netAmount, discountPercentage, discountName } =
                    calculateTotalFees(student);
                  return (
                    <div className="flex flex-col">
                      <span className="font-semibold text-xs text-gray-900">
                        Net: {formatCurrency(netAmount)}
                      </span>
                      {discountPercentage > 0 && (
                        <span className="text-[11px] text-emerald-700 font-medium">
                          {discountName || "Discount"} ({discountPercentage}% off)
                        </span>
                      )}
                    </div>
                  );
                },
              },
              {
                key: "actions",
                label: "Actions",
                headerClassName: "text-right",
                className: "text-right space-x-1",
                render: (student) => (
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(student._id)}
                      className="h-8 text-xs px-2.5 border-gray-200 text-gray-700 hover:bg-gray-50 flex items-center gap-1"
                    >
                      <Eye className="h-3.5 w-3.5 text-gray-500" />
                      Details
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewDetails(student._id)}
                      className="h-8 text-xs px-2.5 border-gray-200 text-gray-700 hover:bg-gray-50 flex items-center gap-1"
                    >
                      <Printer className="h-3.5 w-3.5 text-gray-500" />
                      Print
                    </Button>
                  </div>
                ),
              },
            ]}
            data={filteredStudents}
            itemsPerPage={10}
            emptyMessage={
              searchQuery
                ? "No students match your search criteria."
                : "No students found in the selected class."
            }
            emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            cardWrapper={true}
          />
        )}
      </div>
      
      {/* Generate Fees Modal */}
      <Dialog open={isGenerateModalOpen} onOpenChange={setIsGenerateModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Generate Fees for Class</DialogTitle>
            <DialogDescription>
              Create pending fee records for all students in the selected class.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleGenerateFeesSubmit}>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Month (e.g., 2026-08)</label>
                <Input
                  type="month"
                  value={generateMonth}
                  onChange={(e) => setGenerateMonth(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Fee Amount</label>
                <Input
                  type="number"
                  min="0"
                  placeholder="e.g., 5000"
                  value={generateAmount}
                  onChange={(e) => setGenerateAmount(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Due Date</label>
                <Input
                  type="date"
                  value={generateDueDate}
                  onChange={(e) => setGenerateDueDate(e.target.value)}
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setIsGenerateModalOpen(false)}
                disabled={isGenerating}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="bg-red-700 hover:bg-red-800"
                disabled={isGenerating}
              >
                {isGenerating ? "Generating..." : "Generate"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
