import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  TrendingUp,
  Users,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "../../../services/class.service";
import {
  getStudentsByClass,
  promoteStudent,
} from "../../../services/student.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import { useNavigate } from "react-router-dom";
// import { promoteStudents } from "../../services/promotion.service";

export default function AdminPromotions() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [promoting, setPromoting] = useState(false);
  const [error, setError] = useState(null);

  const [fromClass, setFromClass] = useState("");
  const [toClass, setToClass] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudents, setSelectedStudents] = useState([]);

  // Fetch classes on mount
  useEffect(() => {
    fetchClasses();
  }, []);

  // Fetch students when fromClass changes
  useEffect(() => {
    if (fromClass) {
      fetchStudents(fromClass);
    } else {
      setStudents([]);
      setSelectedStudents([]);
    }
  }, [fromClass]);

  const fetchClasses = async () => {
    try {
      const response = await getAllClasses();
      const classesData = Array.isArray(response)
        ? response
        : response?.data || [];
      setClasses(classesData);
    } catch (error) {
      console.error("Error fetching classes:", error);
    }
  };

  const fetchStudents = async (classId) => {
    setLoading(true);
    setError(null);
    setSelectedStudents([]);
    try {
      const response = await getStudentsByClass(classId);
      const studentsData = Array.isArray(response)
        ? response
        : response?.data || [];
      setStudents(studentsData);

      if (studentsData.length === 0) {
        toast.info("No students found in this class");
      }
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter students based on search query
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return students;

    const query = searchQuery.toLowerCase();
    return students.filter(
      (student) =>
        student.name?.toLowerCase().includes(query) ||
        student.username?.toLowerCase().includes(query) ||
        student.email?.toLowerCase().includes(query)
    );
  }, [students, searchQuery]);

  // Handle select all checkbox
  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedStudents(filteredStudents.map((s) => s._id));
    } else {
      setSelectedStudents([]);
    }
  };

  // Handle individual student selection
  const handleStudentSelect = (studentId, checked) => {
    if (checked) {
      setSelectedStudents((prev) => [...prev, studentId]);
    } else {
      setSelectedStudents((prev) => prev.filter((id) => id !== studentId));
    }
  };

  // Check if all filtered students are selected
  const isAllSelected =
    filteredStudents.length > 0 &&
    filteredStudents.every((student) => selectedStudents.includes(student._id));

  // Check if some (but not all) filtered students are selected
  const isIndeterminate =
    selectedStudents.length > 0 &&
    !isAllSelected &&
    filteredStudents.some((student) => selectedStudents.includes(student._id));

  // Handle promotion
  const handlePromote = async () => {
    if (selectedStudents.length === 0) {
      toast.error("Please select at least one student");
      return;
    }

    if (!toClass) {
      toast.error("Please select promotion class/status");
      return;
    }

    setPromoting(true);
    try {
      // Create promotion data array
      const promotionData = selectedStudents.map((studentId) => ({
        studentId,
        promotionClassId:
          toClass === "passout" || toClass === "transferred" ? null : toClass,
        status:
          toClass === "passout"
            ? "passout"
            : toClass === "transferred"
            ? "transferred"
            : "active",
      }));

      console.log("Promotion Data:", promotionData);

      const promotionPromises = promotionData.map((data) =>
        promoteStudent(data)
      );
      await Promise.all(promotionPromises);

      toast.success(
        `Successfully promoted ${selectedStudents.length} student(s)`
      );

      // Reset selections and reload students
      setSelectedStudents([]);
      setToClass("");
      setFromClass("");
    } catch (error) {
      console.error("Error promoting students:", error);
    } finally {
      setPromoting(false);
    }
  };

  const getPromotionLabel = () => {
    if (!toClass) return "Select Target";
    if (toClass === "passout") return "Mark as Passout";
    if (toClass === "transferred") return "Mark as Transferred";
    const targetClass = classes.find((c) => c._id === toClass);
    return `Promote to ${targetClass?.className || ""}`;
  };
  const navigate = useNavigate();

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
                    Promotions
                  </h1>
                  <p className="text-xs text-gray-500">
                    Manage student promotions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Selection Controls */}
        <Card className="shadow-sm p-0 pb-6 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
            <CardTitle className="text-lg">Select Classes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* From Class */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  From Class <span className="text-red-700">*</span>
                </label>
                <Select value={fromClass} onValueChange={setFromClass}>
                  <SelectTrigger className="border-gray-300">
                    <SelectValue placeholder="Select current class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-sm text-muted-foreground">
                        No classes available
                      </div>
                    )}
                    <SelectItem value="passout">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Passed out
                      </div>
                    </SelectItem>
                    <SelectItem value="transferred">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-600" />
                        Transferred
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* To Class */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Promote To <span className="text-red-700">*</span>
                </label>
                <Select
                  value={toClass}
                  onValueChange={setToClass}
                  disabled={!fromClass}
                >
                  <SelectTrigger className="border-gray-300">
                    <SelectValue placeholder="Select promotion target" />
                  </SelectTrigger>
                  <SelectContent>
                    {/* Filter out the current class */}
                    {classes
                      .filter((cls) => cls._id !== fromClass)
                      .map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))}
                    <SelectItem value="passout">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        Mark as Passout
                      </div>
                    </SelectItem>
                    <SelectItem value="transferred">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-orange-600" />
                        Mark as Transferred
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Action Buttons */}
            {fromClass && toClass && selectedStudents.length > 0 && (
              <div className="mt-6 flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-blue-700" />
                  <p className="text-sm font-medium text-blue-900">
                    {selectedStudents.length} student(s) selected
                  </p>
                </div>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      className="bg-red-700 hover:bg-red-800"
                      disabled={promoting}
                    >
                      {promoting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Promoting...
                        </>
                      ) : (
                        <>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          {getPromotionLabel()}
                        </>
                      )}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirm Promotion</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to promote{" "}
                        {selectedStudents.length} student(s){" "}
                        {toClass === "passout"
                          ? "and mark them as passout"
                          : toClass === "transferred"
                          ? "and mark them as transferred"
                          : `to ${
                              classes.find((c) => c._id === toClass)?.className
                            }`}
                        ? This action cannot be undone easily.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handlePromote}
                        className="bg-red-700 hover:bg-red-800"
                      >
                        Confirm Promotion
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Students Table */}
        {fromClass && (
          <Card className="shadow-sm p-0 pb-6 overflow-hidden">
            <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle className="text-lg flex items-center gap-2">
                  <span>Students</span>
                  <Badge variant="secondary">{filteredStudents.length}</Badge>
                </CardTitle>

                {/* Search Bar */}
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search by name, username, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-gray-300"
                  />
                </div>
              </div>
            </CardHeader>

            <CardContent className="p-0">
              {loading ? (
                <LoadingComponent />
              ) : error ? (
                <div className="p-12 text-center">
                  <AlertCircle className="h-12 w-12 text-red-700 mx-auto mb-4" />
                  <p className="text-gray-900 font-semibold mb-2">{error}</p>
                  <Button
                    onClick={() => fetchStudents(fromClass)}
                    variant="outline"
                    size="sm"
                  >
                    Try Again
                  </Button>
                </div>
              ) : filteredStudents.length === 0 ? (
                <div className="p-12 text-center">
                  <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-900 font-semibold mb-2">
                    No Students Found
                  </p>
                  <p className="text-gray-600 text-sm">
                    {searchQuery
                      ? "Try adjusting your search query"
                      : "This class has no students"}
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50">
                        <TableHead className="w-12">
                          <Checkbox
                            checked={isAllSelected}
                            onCheckedChange={handleSelectAll}
                            className="border-gray-300"
                            ref={(el) => {
                              if (el) {
                                el.indeterminate = isIndeterminate;
                              }
                            }}
                          />
                        </TableHead>
                        <TableHead className="font-semibold">Name</TableHead>
                        <TableHead className="font-semibold">
                          Username
                        </TableHead>
                        <TableHead className="font-semibold">Email</TableHead>
                        <TableHead className="font-semibold">
                          Admission No.
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow
                          key={student._id}
                          className={`hover:bg-gray-50 transition-colors ${
                            selectedStudents.includes(student._id)
                              ? "bg-blue-50"
                              : ""
                          }`}
                        >
                          <TableCell>
                            <Checkbox
                              checked={selectedStudents.includes(student._id)}
                              onCheckedChange={(checked) =>
                                handleStudentSelect(student._id, checked)
                              }
                              className="border-gray-300"
                            />
                          </TableCell>
                          <TableCell className="font-medium">
                            {student.name}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="font-mono">
                              {student.username}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-gray-600">
                            {student.email}
                          </TableCell>
                          <TableCell className="font-mono text-sm">
                            {student.admissionNumber}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Empty State */}
        {!fromClass && (
          <Card className="shadow-sm">
            <CardContent className="p-12 text-center">
              <TrendingUp className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Get Started
              </h3>
              <p className="text-gray-600">
                Select a class to view and promote students
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
