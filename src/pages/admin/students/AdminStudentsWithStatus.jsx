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
import DataTable from "@/components/common/DataTable";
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
  Save,
  UserCheck,
  UserX,
  GraduationCap,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  getStudentsByStatus,
  updateStudentStatus,
} from "@/services/student.service";
import { getAllClasses } from "@/services/class.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminStudentsHeader from "@/components/admin/students/AdminStudentsHeader";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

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

export default function AdminStudentsWithStatus() {
  const { status: paramStatus } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  // Determine current active status selection
  const validStatus = STATUS_CONFIG[paramStatus] ? paramStatus : "active";
  const [currentStatus, setCurrentStatus] = useState(validStatus);

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [bulkStatus, setBulkStatus] = useState("");
  const [bulkClass, setBulkClass] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  // Sync state if URL param changes
  useEffect(() => {
    if (paramStatus && STATUS_CONFIG[paramStatus]) {
      setCurrentStatus(paramStatus);
    }
  }, [paramStatus]);

  const config = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.active;
  const Icon = config.icon;

  // Fetch students and classes
  useEffect(() => {
    fetchData();
  }, [currentStatus]);

  const fetchData = async () => {
    setLoading(true);
    setSelectedStudents([]);
    try {
      const [studentsData, classesData] = await Promise.all([
        getStudentsByStatus(currentStatus),
        getAllClasses(),
      ]);
      setStudents(studentsData || []);
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus);
    // Optionally update URL smoothly
    navigate(`/school/user-management/students-status/${newStatus}`, { replace: true });
  };

  // Handle checkbox selection
  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId],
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
    if (selectedStudents.length === 0) {
      toast.error("Please select at least one student");
      return;
    }

    if (!bulkStatus) {
      toast.error("Please select a status");
      return;
    }

    if (
      ["withdrawn", "passout", "transferred"].includes(currentStatus) &&
      bulkStatus === "active" &&
      !bulkClass
    ) {
      toast.error("Please select a class for readmission");
      return;
    }

    setUpdating(true);
    try {
      const updates = selectedStudents.map((studentId) => {
        const payload = { status: bulkStatus };
        if (bulkStatus === "active" && bulkClass) {
          payload.studentClass = bulkClass;
        }
        return updateStudentStatus(studentId, payload);
      });

      await Promise.all(updates);

      toast.success(
        `Successfully updated ${selectedStudents.length} student(s) status`,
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

  const getStatusBadge = (studentStatus) => {
    const statusConfig = STATUS_CONFIG[studentStatus] || STATUS_CONFIG.active;
    return (
      <Badge variant="secondary" className={statusConfig.color}>
        {studentStatus}
      </Badge>
    );
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminStudentsHeader
          currentStatus={currentStatus}
          elements={[
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  style={{ backgroundColor: primaryColor }}
                  className="text-white hover:opacity-90 disabled:bg-gray-400 font-bold text-xs"
                  disabled={selectedStudents?.length === 0}
                >
                  <Save className="h-4 w-4 mr-1" />
                  Change Status ({selectedStudents.length})
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Update Student Status</DialogTitle>
                  <DialogDescription>
                    Change status for {selectedStudents.length} selected
                    student(s)
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>New Status</Label>
                    <Select value={bulkStatus} onValueChange={setBulkStatus}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(STATUS_CONFIG).map((st) => (
                          <SelectItem key={st} value={st}>
                            {st.charAt(0).toUpperCase() + st.slice(1)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {["withdrawn", "passout", "transferred"].includes(currentStatus) &&
                    bulkStatus === "active" && (
                      <div className="space-y-2">
                        <Label>Select Class for Readmission</Label>
                        <Select value={bulkClass} onValueChange={setBulkClass}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select class" />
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
                    style={{ backgroundColor: primaryColor }}
                    className="text-white font-bold text-xs"
                  >
                    {updating ? "Updating..." : "Update Status"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>,
          ]}
        />

        {/* STATUS FILTER DROPDOWN BAR */}
        <Card className="shadow-sm border border-gray-200">
          <CardContent className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-red-700" />
              <div>
                <h3 className="text-sm font-bold text-gray-900">Manage Students by Status</h3>
                <p className="text-xs text-gray-500">Filter student records dynamically by current enrollment status.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Label className="text-xs font-bold text-gray-700 whitespace-nowrap">Filter Status:</Label>
              <Select value={currentStatus} onValueChange={handleStatusChange}>
                <SelectTrigger className="h-9 w-full sm:w-[220px] text-xs bg-white border-gray-300 font-semibold">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active Students</SelectItem>
                  <SelectItem value="inactive">Inactive Students</SelectItem>
                  <SelectItem value="withdrawn">Withdrawn Students</SelectItem>
                  <SelectItem value="passout">Passout Students</SelectItem>
                  <SelectItem value="transferred">Transferred Students</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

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
                <p className="text-sm text-gray-600 mb-1">Current Status</p>
                <Badge className={`${config.color} text-base px-3 py-1`}>
                  {currentStatus}
                </Badge>
              </div>
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                <Users className="h-6 w-6 text-gray-700" />
              </div>
            </div>
          </div>
        </div>

        {/* Students Table */}
        <DataTable
          title={`${config.title}`}
          titleIcon={<Icon className="h-4 w-4 text-red-700" />}
          headerBadge={`${students.length} Students`}
          columns={[
            {
              key: "select",
              label: (
                <Checkbox
                  checked={
                    selectedStudents.length === students.length &&
                    students.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                  className="border-gray-300"
                />
              ),
              headerClassName: "w-12 text-center",
              className: "text-center",
              render: (student) => (
                <Checkbox
                  checked={selectedStudents.includes(student._id)}
                  onCheckedChange={() => handleSelectStudent(student._id)}
                  className="border-gray-300"
                />
              ),
            },
            {
              key: "name",
              label: "Name",
              render: (student) => (
                <div className="font-semibold text-sm text-gray-900">
                  {student.name}
                </div>
              ),
            },
            {
              key: "username",
              label: "Username",
              render: (student) => (
                <div className="text-xs font-mono text-gray-600">
                  {student.username || "-"}
                </div>
              ),
            },
            {
              key: "email",
              label: "Email",
              className: "text-xs text-gray-600 font-medium",
              render: (student) => student.email || "-",
            },
            {
              key: "class",
              label: "Class",
              className: "text-xs text-gray-700 font-medium",
              render: (student) => student.studentClass?.className || "-",
            },
            {
              key: "admissionNumber",
              label: "Admission No",
              className: "text-xs font-mono text-gray-700 font-semibold",
              render: (student) => student.admissionNumber || "-",
            },
            {
              key: "status",
              label: "Status",
              render: (student) => getStatusBadge(student.status),
            },
          ]}
          data={students}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage={`There are no students with ${currentStatus} status at the moment.`}
          emptyIcon={<Icon className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
