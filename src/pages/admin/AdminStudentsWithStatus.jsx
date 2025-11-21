/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowLeft,
  Users,
  RefreshCw,
  Save,
  UserCheck,
  UserX,
  GraduationCap,
} from "lucide-react";
import { toast } from "sonner";
import {
  getStudentsByStatus,
  updateStudentStatus,
} from "@/services/student.service";
import { getAllClasses } from "@/services/class.service";
import LoadingComponent from "@/components/common/LoadingComponent";

const STATUS_CONFIG = {
  active: {
    title: "Active Students",
    color: "bg-green-100 text-green-800",
    icon: UserCheck,
  },
  inactive: {
    title: "Inactive Students",
    color: "bg-yellow-100 text-yellow-800",
    icon: UserX,
  },
  withdrawn: {
    title: "Withdrawn Students",
    color: "bg-red-100 text-red-800",
    icon: UserX,
  },
  passout: {
    title: "Passed Out Students",
    color: "bg-blue-100 text-blue-800",
    icon: GraduationCap,
  },
  transferred: {
    title: "Transferred Students",
    color: "bg-purple-100 text-purple-800",
    icon: Users,
  },
};

const AVAILABLE_STATUSES = [
  "active",
  "inactive",
  "withdrawn",
  "passout",
  "transferred",
];

export default function AdminStudentsWithStatus() {
  const { status } = useParams();
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [bulkStatus, setBulkStatus] = useState("");
  const [bulkClass, setBulkClass] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  const config = STATUS_CONFIG[status] || STATUS_CONFIG.active;
  const Icon = config.icon;

  // Fetch students and classes
  useEffect(() => {
    fetchData();
  }, [status]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsData, classesData] = await Promise.all([
        getStudentsByStatus(status),
        getAllClasses(),
      ]);
      setStudents(studentsData || []);
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  // Handle checkbox selection
  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  // Select all students
  const handleSelectAll = () => {
    if (selectedStudents.length === students.length) {
      setSelectedStudents([]);
    } else {
      setSelectedStudents(students.map((s) => s._id));
    }
  };

  // Handle bulk status update
  const handleBulkUpdate = async () => {
    // Validation
    if (selectedStudents.length === 0) {
      toast.error("Please select at least one student");
      return;
    }

    if (!bulkStatus) {
      toast.error("Please select a status");
      return;
    }

    // For readmission (withdrawn/passout/transferred to active) - class is mandatory
    if (
      ["withdrawn", "passout", "transferred"].includes(status) &&
      bulkStatus === "active" &&
      !bulkClass
    ) {
      toast.error("Please select a class for readmission");
      return;
    }

    setUpdating(true);
    try {
      const updates = selectedStudents.map((studentId) => {
        const updateData = { status: bulkStatus };

        // If changing from active to withdrawn/passout/transferred - set class to null
        if (
          status === "active" &&
          ["withdrawn", "passout", "transferred"].includes(bulkStatus)
        ) {
          updateData.class = null;
        }

        // If readmitting (from withdrawn/passout/transferred to active) - assign class
        if (
          ["withdrawn", "passout", "transferred"].includes(status) &&
          bulkStatus === "active"
        ) {
          updateData.class = bulkClass;
        }

        // For inactive to active or active to inactive - keep class unchanged (don't send class field)

        return updateStudentStatus(studentId, updateData);
      });

      await Promise.all(updates);

      toast.success(
        `Successfully updated ${selectedStudents.length} student(s)`
      );
      setDialogOpen(false);
      setSelectedStudents([]);
      setBulkStatus("");
      setBulkClass("");
      fetchData();
    } catch (error) {
      console.error("Error updating students:", error);
      toast.error("Failed to update students");
    } finally {
      setUpdating(false);
    }
  };

  // Get status badge
  const getStatusBadge = (studentStatus) => {
    const config = STATUS_CONFIG[studentStatus] || STATUS_CONFIG.active;
    return (
      <Badge variant="secondary" className={config.color}>
        {studentStatus}
      </Badge>
    );
  };

  if (loading) {
    return <LoadingComponent />;
  }

  // Check if status is valid
  if (!STATUS_CONFIG[status]) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Invalid Status
          </h2>
          <Button onClick={() => navigate("/school/students")}>
            Go Back to Students
          </Button>
        </div>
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
                  onClick={() => navigate("/school/students")}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Icon className="h-6 w-6" />
                    {config.title}
                  </h1>
                  <p className="text-xs text-gray-500">
                    Manage students with {status} status
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {selectedStudents.length > 0 && (
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-red-700 hover:bg-red-800">
                        <Save className="h-4 w-4" />
                        Update Status ({selectedStudents.length})
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Update Student Status</DialogTitle>
                        <DialogDescription>
                          Update status for {selectedStudents.length} selected
                          student(s)
                        </DialogDescription>
                      </DialogHeader>

                      <div className="space-y-4 py-4">
                        {/* ACTIVE STATUS - Can change to inactive (keeps class) OR withdrawn/passout/transferred (removes class) */}
                        {status === "active" && (
                          <>
                            <div className="space-y-2">
                              <Label>
                                New Status{" "}
                                <span className="text-red-700">*</span>
                              </Label>
                              <Select
                                value={bulkStatus}
                                onValueChange={setBulkStatus}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select new status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="inactive">
                                    <div className="flex flex-col py-1">
                                      <span className="font-medium">
                                        Inactive
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Keep current class
                                      </span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="withdrawn">
                                    <div className="flex flex-col py-1">
                                      <span className="font-medium">
                                        Withdrawn
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Remove from class
                                      </span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="passout">
                                    <div className="flex flex-col py-1">
                                      <span className="font-medium">
                                        Passed Out
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Remove from class
                                      </span>
                                    </div>
                                  </SelectItem>
                                  <SelectItem value="transferred">
                                    <div className="flex flex-col py-1">
                                      <span className="font-medium">
                                        Transferred
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Remove from class
                                      </span>
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Info Alert */}
                            {bulkStatus &&
                              ["withdrawn", "passout", "transferred"].includes(
                                bulkStatus
                              ) && (
                                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                  <p className="text-xs text-amber-900">
                                    <span className="font-semibold">Note:</span>{" "}
                                    Students will be removed from their current
                                    class when marked as {bulkStatus}.
                                  </p>
                                </div>
                              )}
                          </>
                        )}

                        {/* INACTIVE STATUS - Can only change to active (keeps class) */}
                        {status === "inactive" && (
                          <>
                            <div className="space-y-2">
                              <Label>
                                New Status{" "}
                                <span className="text-red-700">*</span>
                              </Label>
                              <Select
                                value={bulkStatus}
                                onValueChange={setBulkStatus}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select new status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="active">
                                    <div className="flex flex-col py-1">
                                      <span className="font-medium">
                                        Active
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Reactivate student with current class
                                      </span>
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                              <p className="text-xs text-blue-900">
                                <span className="font-semibold">Note:</span>{" "}
                                Students will be reactivated with their current
                                class assignment.
                              </p>
                            </div>
                          </>
                        )}

                        {/* WITHDRAWN/PASSOUT/TRANSFERRED STATUS - Must select active status AND a class to readmit */}
                        {["withdrawn", "passout", "transferred"].includes(
                          status
                        ) && (
                          <>
                            <div className="space-y-2">
                              <Label>
                                New Status{" "}
                                <span className="text-red-700">*</span>
                              </Label>
                              <Select
                                value={bulkStatus}
                                onValueChange={setBulkStatus}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select new status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="active">
                                    <div className="flex flex-col py-1">
                                      <span className="font-medium">
                                        Active
                                      </span>
                                      <span className="text-xs text-gray-500">
                                        Readmit student to a class
                                      </span>
                                    </div>
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Class Selection - MANDATORY for readmission */}
                            {bulkStatus === "active" && (
                              <div className="space-y-2">
                                <Label>
                                  Select Class{" "}
                                  <span className="text-red-700">*</span>
                                </Label>
                                <Select
                                  value={bulkClass}
                                  onValueChange={setBulkClass}
                                >
                                  <SelectTrigger>
                                    <SelectValue placeholder="Choose a class for readmission" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {classes.map((cls) => (
                                      <SelectItem key={cls._id} value={cls._id}>
                                        {cls.className}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            )}

                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <p className="text-xs text-green-900">
                                <span className="font-semibold">
                                  Readmission:
                                </span>{" "}
                                Students will be marked as active and assigned
                                to the selected class.
                              </p>
                            </div>
                          </>
                        )}
                      </div>

                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setDialogOpen(false);
                            setBulkStatus("");
                            setBulkClass("");
                          }}
                          disabled={updating}
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleBulkUpdate}
                          disabled={updating}
                          className="bg-red-700 hover:bg-red-800"
                        >
                          {updating ? "Updating..." : "Update Students"}
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                )}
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

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Students</p>
                <p className="text-3xl font-bold text-gray-900">
                  {students.length}
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-full ${config.color} flex items-center justify-center`}
              >
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Selected</p>
                <p className="text-3xl font-bold text-blue-700">
                  {selectedStudents.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-blue-700" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <Badge className={`${config.color} text-base px-3 py-1`}>
                  {status}
                </Badge>
              </div>
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-gray-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {students.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 w-12">
                      <Checkbox
                        checked={
                          selectedStudents.length === students.length &&
                          students.length > 0
                        }
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Student Details
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Class
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Admission Number
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Contact
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {students.map((student) => (
                    <TableRow
                      key={student._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Checkbox */}
                      <TableCell className="py-4 px-6">
                        <Checkbox
                          checked={selectedStudents.includes(student._id)}
                          onCheckedChange={() =>
                            handleSelectStudent(student._id)
                          }
                        />
                      </TableCell>

                      {/* Student Details */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-semibold">
                            {student.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {student.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {student.email}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Class */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-900">
                            {student.studentClass?.className || "N/A"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Admission Number */}
                      <TableCell className="py-4 px-6">
                        <span className="text-sm text-gray-900 font-mono">
                          {student.admissionNumber || "N/A"}
                        </span>
                      </TableCell>

                      {/* Contact */}
                      <TableCell className="py-4 px-6">
                        <span className="text-sm text-gray-600">
                          {student.phone || "N/A"}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="py-4 px-6">
                        {getStatusBadge(student.status)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <Icon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No {status} Students Found
              </h3>
              <p className="text-gray-600">
                There are no students with {status} status at the moment.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
