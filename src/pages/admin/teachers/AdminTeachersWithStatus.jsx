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
  Mail,
  Phone,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  getTeachersByStatus,
  updateTeacherStatus,
} from "@/services/teacher.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import AdminTeachersHeader from "@/components/admin/teachers/AdminTeachersHeader";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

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
  const { status: paramStatus } = useParams();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const validStatus = STATUS_CONFIG[paramStatus] ? paramStatus : "active";
  const [currentStatus, setCurrentStatus] = useState(validStatus);

  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (paramStatus && STATUS_CONFIG[paramStatus]) {
      setCurrentStatus(paramStatus);
    }
  }, [paramStatus]);

  const config = STATUS_CONFIG[currentStatus] || STATUS_CONFIG.active;
  const Icon = config.icon;
  const newStatus = currentStatus === "active" ? "inactive" : "active";

  useEffect(() => {
    fetchData();
  }, [currentStatus]);

  const fetchData = async () => {
    setLoading(true);
    setSelectedTeachers([]);
    try {
      const teachersData = await getTeachersByStatus(currentStatus);
      setTeachers(teachersData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (newStatusVal) => {
    setCurrentStatus(newStatusVal);
    navigate(`/school/user-management/teachers-status/${newStatusVal}`, { replace: true });
  };

  const handleSelectTeacher = (teacherId) => {
    setSelectedTeachers((prev) =>
      prev.includes(teacherId)
        ? prev.filter((id) => id !== teacherId)
        : [...prev, teacherId],
    );
  };

  const handleSelectAll = () => {
    if (selectedTeachers.length === teachers.length) {
      setSelectedTeachers([]);
    } else {
      setSelectedTeachers(teachers.map((t) => t._id));
    }
  };

  const handleBulkUpdate = async () => {
    if (selectedTeachers.length === 0) {
      toast.error("Please select at least one teacher");
      return;
    }

    setUpdating(true);
    try {
      const updates = selectedTeachers.map((teacherId) =>
        updateTeacherStatus(teacherId, { status: newStatus }),
      );

      await Promise.all(updates);

      toast.success(
        `Successfully updated ${selectedTeachers.length} teacher(s) to ${newStatus}`,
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

  const formatCurrency = (amount) => {
    if (!amount) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getStatusBadge = (teacherStatus) => {
    const statusConfig = STATUS_CONFIG[teacherStatus] || STATUS_CONFIG.active;
    return (
      <Badge variant="secondary" className={statusConfig.color}>
        {teacherStatus}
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
        <AdminTeachersHeader
          currentStatus={currentStatus}
          elements={[
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  style={{ backgroundColor: primaryColor }}
                  className="text-white hover:opacity-90 disabled:bg-gray-400 font-bold text-xs"
                  disabled={selectedTeachers?.length === 0}
                >
                  <Save className="h-4 w-4 mr-1" />
                  Change Status ({selectedTeachers.length})
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Update Teacher Status</DialogTitle>
                  <DialogDescription>
                    Change status for {selectedTeachers.length} selected teacher(s)
                  </DialogDescription>
                </DialogHeader>

                <div className="py-6">
                  <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-10 h-10 rounded-full ${STATUS_CONFIG[currentStatus].color} flex items-center justify-center`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            Current Status
                          </p>
                          <Badge className={STATUS_CONFIG[currentStatus].color}>
                            {currentStatus}
                          </Badge>
                        </div>
                      </div>
                      <ArrowLeft className="h-6 w-6 text-gray-400 rotate-180" />
                      <div className="flex items-center gap-2">
                        <div>
                          <p className="text-sm font-medium text-gray-900 text-right">
                            New Status
                          </p>
                          <Badge className={STATUS_CONFIG[newStatus].color}>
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
                    style={{ backgroundColor: primaryColor }}
                    className="text-white font-bold text-xs"
                  >
                    {updating
                      ? "Updating..."
                      : `Mark as ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`}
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
                <h3 className="text-sm font-bold text-gray-900">Manage Teachers by Status</h3>
                <p className="text-xs text-gray-500">Filter teacher records dynamically by active/inactive employment status.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Label className="text-xs font-bold text-gray-700 whitespace-nowrap">Filter Status:</Label>
              <Select value={currentStatus} onValueChange={handleStatusChange}>
                <SelectTrigger className="h-9 w-full sm:w-[220px] text-xs bg-white border-gray-300 font-semibold">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active Teachers</SelectItem>
                  <SelectItem value="inactive">Inactive Teachers</SelectItem>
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

        {/* Teachers Table */}
        <DataTable
          title={`${config.title}`}
          titleIcon={<Icon className="h-4 w-4 text-red-700" />}
          headerBadge={`${teachers.length} Teachers`}
          columns={[
            {
              key: "select",
              label: (
                <Checkbox
                  checked={
                    selectedTeachers.length === teachers.length &&
                    teachers.length > 0
                  }
                  onCheckedChange={handleSelectAll}
                  className="border-gray-300"
                />
              ),
              headerClassName: "w-12 text-center",
              className: "text-center",
              render: (teacher) => (
                <Checkbox
                  checked={selectedTeachers.includes(teacher._id)}
                  onCheckedChange={() => handleSelectTeacher(teacher._id)}
                  className="border-gray-300"
                />
              ),
            },
            {
              key: "teacherDetails",
              label: "Teacher Details",
              render: (teacher) => (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold text-xs">
                    {teacher.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">
                      {teacher.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {teacher.username || "-"}
                    </div>
                  </div>
                </div>
              ),
            },
            {
              key: "contact",
              label: "Contact",
              render: (teacher) => (
                <div className="space-y-0.5 text-xs text-gray-600">
                  <div className="flex items-center gap-1.5 font-medium text-gray-900">
                    <Mail className="h-3 w-3 text-gray-400" />
                    {teacher.email || "-"}
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500">
                    <Phone className="h-3 w-3 text-gray-400" />
                    {teacher.phone || "N/A"}
                  </div>
                </div>
              ),
            },
            {
              key: "qualification",
              label: "Qualification",
              render: (teacher) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-900 font-medium">
                  <GraduationCap className="h-3.5 w-3.5 text-gray-400" />
                  {teacher.qualification || "N/A"}
                </div>
              ),
            },
            {
              key: "experience",
              label: "Experience",
              render: (teacher) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-900 font-medium">
                  <Briefcase className="h-3.5 w-3.5 text-gray-400" />
                  {teacher.experience || 0} years
                </div>
              ),
            },
            {
              key: "salary",
              label: "Salary",
              className: "font-semibold text-xs text-emerald-700",
              render: (teacher) => formatCurrency(teacher.salary),
            },
            {
              key: "status",
              label: "Status",
              render: (teacher) => getStatusBadge(teacher.status),
            },
          ]}
          data={teachers}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage={`There are no teachers with ${currentStatus} status at the moment.`}
          emptyIcon={<Icon className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
