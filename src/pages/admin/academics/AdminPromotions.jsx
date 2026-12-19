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
import DataTable from "@/components/common/DataTable";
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
  GraduationCap,
  ArrowRight,
  Sparkles,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "../../../services/class.service";
import {
  getStudentsByClass,
  promoteStudent,
} from "../../../services/student.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminPromotionsHeader from "@/components/admin/academics/AdminPromotionsHeader";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

export default function AdminPromotions() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  // Step state: 1 = Pass Out Senior Class, 2 = Class-by-Class Promotions
  const [activeStep, setActiveStep] = useState(1);

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [promoting, setPromoting] = useState(false);

  const [fromClass, setFromClass] = useState("");
  const [toClass, setToClass] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStudents, setSelectedStudents] = useState([]);

  // Fetch classes on mount
  useEffect(() => {
    fetchClasses();
  }, []);

  // Reset selections when changing step
  const handleStepChange = (step) => {
    setActiveStep(step);
    setFromClass("");
    setToClass(step === 1 ? "passout" : "");
    setSelectedStudents([]);
    setStudents([]);
  };

  // Fetch students when fromClass changes
  useEffect(() => {
    if (fromClass && fromClass !== "passout" && fromClass !== "transferred") {
      fetchStudents(fromClass);
    } else {
      setStudents([]);
      setSelectedStudents([]);
    }
  }, [fromClass]);

  // When fromClass changes in Step 2, attempt to auto-suggest the next class
  useEffect(() => {
    if (activeStep === 2 && fromClass && classes.length > 0) {
      const currentIndex = classes.findIndex((c) => c._id === fromClass);
      if (currentIndex !== -1 && currentIndex + 1 < classes.length) {
        // Suggest the next class in the list
        setToClass(classes[currentIndex + 1]._id);
      } else {
        setToClass("");
      }
    }
  }, [fromClass, activeStep, classes]);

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
    setSelectedStudents([]);
    try {
      const response = await getStudentsByClass(classId);
      const studentsData = Array.isArray(response)
        ? response
        : response?.data || [];
      setStudents(studentsData);

      if (studentsData.length === 0) {
        toast.info("No active students found in this class");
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

  const isIndeterminate =
    selectedStudents.length > 0 &&
    !isAllSelected &&
    filteredStudents.some((student) => selectedStudents.includes(student._id));

  // Handle promotion submission
  const handlePromote = async () => {
    if (selectedStudents.length === 0) {
      toast.error("Please select at least one student");
      return;
    }

    if (!toClass) {
      toast.error("Please select promotion target class or status");
      return;
    }

    setPromoting(true);
    try {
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

      const promotionPromises = promotionData.map((data) =>
        promoteStudent(data)
      );
      await Promise.all(promotionPromises);

      toast.success(
        `Successfully ${
          toClass === "passout"
            ? "passed out"
            : toClass === "transferred"
            ? "transferred"
            : "promoted"
        } ${selectedStudents.length} student(s)`
      );

      // Reset selections and reload students
      setSelectedStudents([]);
      if (fromClass) {
        fetchStudents(fromClass);
      }
    } catch (error) {
      console.error("Error promoting students:", error);
    } finally {
      setPromoting(false);
    }
  };

  const getPromotionLabel = () => {
    if (!toClass) return "Select Target";
    if (toClass === "passout") return "Graduate & Mark Pass Out";
    if (toClass === "transferred") return "Mark as Transferred";
    const targetClass = classes.find((c) => c._id === toClass);
    return `Promote to ${targetClass?.className || ""}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminPromotionsHeader />

        {/* STEPPER NAVIGATION BAR */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-red-700" />
                Annual Student Promotion Workflow
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Follow the recommended two-step workflow for a clean academic rollover.
              </p>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant={activeStep === 1 ? "default" : "outline"}
                onClick={() => handleStepChange(1)}
                style={activeStep === 1 ? { backgroundColor: primaryColor } : {}}
                className={`text-xs font-bold h-9 px-3 flex-1 sm:flex-none ${
                  activeStep === 1 ? "text-white" : "border-gray-300 text-gray-700"
                }`}
              >
                <GraduationCap className="h-4 w-4 mr-1.5" />
                Step 1: Pass Out Senior Batch
              </Button>
              <Button
                variant={activeStep === 2 ? "default" : "outline"}
                onClick={() => handleStepChange(2)}
                style={activeStep === 2 ? { backgroundColor: primaryColor } : {}}
                className={`text-xs font-bold h-9 px-3 flex-1 sm:flex-none ${
                  activeStep === 2 ? "text-white" : "border-gray-300 text-gray-700"
                }`}
              >
                <TrendingUp className="h-4 w-4 mr-1.5" />
                Step 2: Promote Lower Classes
              </Button>
            </div>
          </div>

          {/* STEP EXPLANATION BANNER */}
          {activeStep === 1 ? (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
              <Info className="h-5 w-5 text-amber-700 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-amber-900 space-y-0.5">
                <p className="font-bold">Step 1: Pass Out Highest Class First</p>
                <p>
                  To avoid student class overlap, start by selecting your senior-most class (e.g. Class 12 / Class 10) and mark them as <strong>Passout</strong>. Once the senior batch has graduated, proceed to Step 2.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-3">
              <Info className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
              <div className="text-xs text-blue-900 space-y-0.5">
                <p className="font-bold">Step 2: Sequential Class Promotions</p>
                <p>
                  Promote each class into its target higher grade (e.g. Class 11 → Class 12, Class 10 → Class 11). Auto-suggested targets are calculated based on your class order.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* SELECTION CONTROLS CARD */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 py-4 px-6">
            <CardTitle className="text-sm font-bold text-gray-900 flex items-center justify-between">
              <span>
                {activeStep === 1
                  ? "Step 1 — Graduate Senior Batch"
                  : "Step 2 — Class-by-Class Promotion Selection"}
              </span>
              <Badge className="bg-red-50 text-red-700 border-red-200 text-xs">
                Step {activeStep} of 2
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* From Class */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">
                  Select Source Class <span className="text-red-700">*</span>
                </label>
                <Select value={fromClass} onValueChange={setFromClass}>
                  <SelectTrigger className="h-10 text-xs border-gray-300">
                    <SelectValue placeholder="Choose current class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.length > 0 ? (
                      classes.map((cls) => (
                        <SelectItem key={cls._id} value={cls._id}>
                          {cls.className}
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-xs text-muted-foreground">
                        No classes available
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>

              {/* To Class / Status */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">
                  Promotion Action / Target Grade <span className="text-red-700">*</span>
                </label>
                <Select
                  value={toClass}
                  onValueChange={setToClass}
                  disabled={!fromClass}
                >
                  <SelectTrigger className="h-10 text-xs border-gray-300">
                    <SelectValue placeholder="Select target status or class" />
                  </SelectTrigger>
                  <SelectContent>
                    {activeStep === 1 ? (
                      <>
                        <SelectItem value="passout">
                          <div className="flex items-center gap-2 font-bold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            Mark as Passout (Graduate)
                          </div>
                        </SelectItem>
                        <SelectItem value="transferred">
                          <div className="flex items-center gap-2 font-semibold text-amber-700">
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                            Mark as Transferred
                          </div>
                        </SelectItem>
                      </>
                    ) : (
                      <>
                        {classes
                          .filter((cls) => cls._id !== fromClass)
                          .map((cls) => (
                            <SelectItem key={cls._id} value={cls._id}>
                              Promote to {cls.className}
                            </SelectItem>
                          ))}
                        <SelectItem value="passout">
                          <div className="flex items-center gap-2 text-emerald-700">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            Mark as Passout
                          </div>
                        </SelectItem>
                        <SelectItem value="transferred">
                          <div className="flex items-center gap-2 text-amber-700">
                            <AlertCircle className="h-4 w-4 text-amber-600" />
                            Mark as Transferred
                          </div>
                        </SelectItem>
                      </>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* ACTION CONFIRMATION BAR */}
            {fromClass && toClass && selectedStudents.length > 0 && (
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-emerald-700 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-emerald-900">
                      {selectedStudents.length} student(s) selected for promotion
                    </p>
                    <p className="text-[11px] text-emerald-700">
                      Target Action: {getPromotionLabel()}
                    </p>
                  </div>
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      style={{ backgroundColor: primaryColor }}
                      disabled={promoting}
                      className="w-full sm:w-auto text-white font-bold h-9 px-4 text-xs shadow-sm opacity-95 hover:opacity-100 transition-opacity"
                    >
                      {promoting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <TrendingUp className="h-3.5 w-3.5 mr-1.5" />
                          {getPromotionLabel()}
                        </>
                      )}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirm Promotion Process</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to promote{" "}
                        <strong>{selectedStudents.length} student(s)</strong>{" "}
                        {toClass === "passout"
                          ? "and mark them as Pass Out (Graduated)"
                          : toClass === "transferred"
                          ? "and mark them as Transferred"
                          : `to ${
                              classes.find((c) => c._id === toClass)?.className
                            }`}
                        ? This action updates their active class enrollment.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel className="text-xs font-bold">Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={handlePromote}
                        style={{ backgroundColor: primaryColor }}
                        className="text-white font-bold text-xs"
                      >
                        Confirm & Execute
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </CardContent>
        </Card>

        {/* STUDENTS DATATABLE */}
        {fromClass ? (
          <DataTable
            title="Class Students Roster"
            titleIcon={<Users className="h-4 w-4 text-red-700" />}
            headerBadge={`${filteredStudents.length} Students`}
            headerActions={
              <div className="relative flex-1 min-w-[200px] max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Search name, username, email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-white border-gray-200"
                />
              </div>
            }
            columns={[
              {
                key: "select",
                label: (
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
                ),
                headerClassName: "w-12 text-center",
                className: "text-center",
                render: (student) => (
                  <Checkbox
                    checked={selectedStudents.includes(student._id)}
                    onCheckedChange={(checked) =>
                      handleStudentSelect(student._id, checked)
                    }
                    className="border-gray-300"
                  />
                ),
              },
              {
                key: "name",
                label: "Student Name",
                render: (student) => (
                  <span className="font-bold text-xs text-gray-900">
                    {student.name}
                  </span>
                ),
              },
              {
                key: "username",
                label: "Username",
                render: (student) => (
                  <Badge variant="outline" className="font-mono text-[11px] text-gray-600 border-gray-200">
                    {student.username}
                  </Badge>
                ),
              },
              {
                key: "email",
                label: "Email Address",
                className: "text-xs text-gray-600 font-medium",
                render: (student) => student.email || "-",
              },
              {
                key: "admissionNumber",
                label: "Admission No.",
                className: "font-mono text-xs font-semibold text-gray-900",
                render: (student) => student.admissionNumber || "-",
              },
            ]}
            data={filteredStudents}
            isLoading={loading}
            itemsPerPage={15}
            emptyMessage={
              searchQuery
                ? "No students match your search query."
                : "This class has no active enrolled students."
            }
            emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
            cardWrapper={true}
          />
        ) : (
          <Card className="shadow-sm">
            <CardContent className="p-12 text-center">
              <GraduationCap className="h-14 w-14 text-gray-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-gray-900 mb-1">
                Select Class to Begin
              </h3>
              <p className="text-xs text-gray-500 max-w-md mx-auto">
                {activeStep === 1
                  ? "Select your senior-most class in Step 1 to view students and mark them as Pass Out."
                  : "Select a source class in Step 2 to view and promote students to the next higher grade."}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
