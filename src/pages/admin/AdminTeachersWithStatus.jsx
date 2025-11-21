/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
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
  Mail,
  Phone,
  Briefcase,
} from "lucide-react";
import { toast } from "sonner";
import {
  getTeachersByStatus,
  updateTeacherStatus,
} from "@/services/teacher.service";
import LoadingComponent from "@/components/common/LoadingComponent";

const STATUS_CONFIG = {
  active: {
    title: "Active Teachers",
    color: "bg-green-100 text-green-800",
    icon: UserCheck,
    description: "Teachers currently teaching",
  },
  inactive: {
    title: "Inactive Teachers",
    color: "bg-yellow-100 text-yellow-800",
    icon: UserX,
    description: "Teachers temporarily inactive",
  },
};

export default function AdminTeachersWithStatus() {
  const { status } = useParams();
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  const config = STATUS_CONFIG[status] || STATUS_CONFIG.active;
  const Icon = config.icon;

  // Determine the opposite status
  const newStatus = status === "active" ? "inactive" : "active";

  // Fetch teachers
  useEffect(() => {
    fetchData();
  }, [status]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const teachersData = await getTeachersByStatus(status);
      setTeachers(teachersData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load teachers");
    } finally {
      setLoading(false);
    }
  };

  // Handle checkbox selection
  const handleSelectTeacher = (teacherId) => {
    setSelectedTeachers((prev) =>
      prev.includes(teacherId)
        ? prev.filter((id) => id !== teacherId)
        : [...prev, teacherId]
    );
  };

  // Select all teachers
  const handleSelectAll = () => {
    if (selectedTeachers.length === teachers.length) {
      setSelectedTeachers([]);
    } else {
      setSelectedTeachers(teachers.map((t) => t._id));
    }
  };

  // Handle bulk status update
  const handleBulkUpdate = async () => {
    if (selectedTeachers.length === 0) {
      toast.error("Please select at least one teacher");
      return;
    }

    setUpdating(true);
    try {
      const updates = selectedTeachers.map((teacherId) =>
        updateTeacherStatus(teacherId, { status: newStatus })
      );

      await Promise.all(updates);

      toast.success(
        `Successfully updated ${selectedTeachers.length} teacher(s) to ${newStatus}`
      );
      setDialogOpen(false);
      setSelectedTeachers([]);
      fetchData();
    } catch (error) {
      console.error("Error updating teachers:", error);
      toast.error("Failed to update teachers");
    } finally {
      setUpdating(false);
    }
  };

  // Format currency
  const formatCurrency = (amount) => {
    if (!amount) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Get status badge
  const getStatusBadge = (teacherStatus) => {
    const config = STATUS_CONFIG[teacherStatus] || STATUS_CONFIG.active;
    return (
      <Badge variant="secondary" className={config.color}>
        {teacherStatus}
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
          <Button onClick={() => navigate("/school/teachers")}>
            Go Back to Teachers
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
                  onClick={() => navigate("/school/teachers")}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                    <Icon className="h-6 w-6" />
                    {config.title}
                  </h1>
                  <p className="text-xs text-gray-500">{config.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {selectedTeachers.length > 0 && (
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-red-700 hover:bg-red-800">
                        <Save className="h-4 w-4" />
                        Change Status ({selectedTeachers.length})
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Update Teacher Status</DialogTitle>
                        <DialogDescription>
                          Change status for {selectedTeachers.length} selected
                          teacher(s)
                        </DialogDescription>
                      </DialogHeader>

                      <div className="py-6">
                        <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-2">
                              <div
                                className={`w-10 h-10 rounded-full ${STATUS_CONFIG[status].color} flex items-center justify-center`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900">
                                  Current Status
                                </p>
                                <Badge className={STATUS_CONFIG[status].color}>
                                  {status}
                                </Badge>
                              </div>
                            </div>
                            <ArrowLeft className="h-6 w-6 text-gray-400 rotate-180" />
                            <div className="flex items-center gap-2">
                              <div>
                                <p className="text-sm font-medium text-gray-900 text-right">
                                  New Status
                                </p>
                                <Badge
                                  className={STATUS_CONFIG[newStatus].color}
                                >
                                  {newStatus}
                                </Badge>
                              </div>
                              <div
                                className={`w-10 h-10 rounded-full ${STATUS_CONFIG[newStatus].color} flex items-center justify-center`}
                              >
                                {newStatus === "active" ? (
                                  <UserCheck className="h-5 w-5" />
                                ) : (
                                  <UserX className="h-5 w-5" />
                                )}
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 text-center mt-3">
                            {newStatus === "active"
                              ? "Teachers will be marked as active and can resume teaching duties."
                              : "Teachers will be temporarily deactivated but remain in the system."}
                          </p>
                        </div>
                      </div>

                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setDialogOpen(false);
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
                          {updating
                            ? "Updating..."
                            : `Mark as ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`}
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
                <p className="text-sm text-gray-600 mb-1">Total Teachers</p>
                <p className="text-3xl font-bold text-gray-900">
                  {teachers.length}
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
                  {selectedTeachers.length}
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

        {/* Teachers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {teachers.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 w-12">
                      <Checkbox
                        checked={
                          selectedTeachers.length === teachers.length &&
                          teachers.length > 0
                        }
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Teacher Details
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Contact
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Qualification
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Experience
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Salary
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {teachers.map((teacher) => (
                    <TableRow
                      key={teacher._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Checkbox */}
                      <TableCell className="py-4 px-6">
                        <Checkbox
                          checked={selectedTeachers.includes(teacher._id)}
                          onCheckedChange={() =>
                            handleSelectTeacher(teacher._id)
                          }
                        />
                      </TableCell>

                      {/* Teacher Details */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-semibold">
                            {teacher.name?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {teacher.name}
                            </div>
                            <div className="text-sm text-gray-500">
                              {teacher.username}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Contact */}
                      <TableCell className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-900">
                            <Mail className="h-3 w-3 text-gray-400" />
                            {teacher.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Phone className="h-3 w-3 text-gray-400" />
                            {teacher.phone || "N/A"}
                          </div>
                        </div>
                      </TableCell>

                      {/* Qualification */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <GraduationCap className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-900">
                            {teacher.qualification || "N/A"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Experience */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-gray-400" />
                          <span className="text-sm text-gray-900">
                            {teacher.experience || 0} years
                          </span>
                        </div>
                      </TableCell>

                      {/* Salary */}
                      <TableCell className="py-4 px-6">
                        <span className="text-sm font-semibold text-green-700">
                          {formatCurrency(teacher.salary)}
                        </span>
                      </TableCell>

                      {/* Status */}
                      <TableCell className="py-4 px-6">
                        {getStatusBadge(teacher.status)}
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
                No {status} Teachers Found
              </h3>
              <p className="text-gray-600">
                There are no teachers with {status} status at the moment.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
