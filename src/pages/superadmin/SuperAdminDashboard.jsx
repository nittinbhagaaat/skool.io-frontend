import React, { useState, useEffect } from "react";
import superAdminService from "@/services/superadmin.service";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import CommonHeader from "@/components/common/CommonHeader";
import { Switch } from "@/components/ui/switch";
import { Edit2, Eye, Building2, Users, GraduationCap, DollarSign, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

export default function SuperAdminDashboard() {
  const [schools, setSchools] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [schoolsRes, analyticsRes] = await Promise.all([
        superAdminService.getAllSchools(),
        superAdminService.getAnalytics()
      ]);
      
      if (schoolsRes.success) setSchools(schoolsRes.data);
      if (analyticsRes.success) setAnalytics(analyticsRes.data);
    } catch (error) {
      toast.error("Failed to fetch dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (schoolId, currentStatus) => {
    try {
      const response = await superAdminService.toggleSchoolStatus(schoolId);
      if (response.success) {
        toast.success(response.message);
        setSchools((prev) =>
          prev.map((school) =>
            school._id === schoolId ? { ...school, isActive: !currentStatus } : school
          )
        );
      }
    } catch (error) {
      toast.error("Failed to toggle status");
    }
  };

  const handleTogglePaymentStatus = async (schoolId, currentStatus) => {
    try {
      const response = await superAdminService.toggleSchoolPaymentStatus(schoolId);
      if (response.success) {
        toast.success(response.message);
        setSchools((prev) =>
          prev.map((school) =>
            school._id === schoolId ? { ...school, isPaymentDue: !currentStatus } : school
          )
        );
      }
    } catch (error) {
      toast.error("Failed to toggle payment status");
    }
  };

  const handleDeleteSchool = async (schoolId, schoolName) => {
    if (window.confirm(`WARNING: Are you sure you want to permanently delete "${schoolName}"? This will also wipe all associated users.`)) {
      try {
        const response = await superAdminService.deleteSchool(schoolId);
        if (response.success) {
          toast.success("School deleted successfully");
          fetchData(); // Refresh data
        }
      } catch (error) {
        toast.error("Failed to delete school");
      }
    }
  };

  if (loading && !schools.length) return <div className="p-8 flex justify-center items-center h-full flex-1"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div></div>;

  return (
    <div className="flex-1 w-full max-w-[1400px] mx-auto p-6 space-y-6">
      <CommonHeader
        title="Dashboard"
        elements={[
          <Button
            key="add-school"
            onClick={() => navigate("/admin/schools/add")}
            className="bg-red-700 hover:bg-red-800 text-white"
            size="sm"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Add New School
          </Button>,
        ]}
      />
        
        {/* Analytics Cards */}
        {analytics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="bg-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-blue-100 text-blue-700 rounded-lg">
                  <Building2 size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Total Schools</p>
                  <h3 className="text-3xl font-bold text-gray-900">{analytics.totalSchools}</h3>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-green-100 text-green-700 rounded-lg">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Total Students</p>
                  <h3 className="text-3xl font-bold text-gray-900">{analytics.totalStudents}</h3>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-orange-100 text-orange-700 rounded-lg">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Total Teachers</p>
                  <h3 className="text-3xl font-bold text-gray-900">{analytics.totalTeachers}</h3>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white">
              <CardContent className="p-6 flex items-center gap-4">
                <div className="p-4 bg-red-100 text-red-700 rounded-lg">
                  <DollarSign size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Estimated Monthly Revenue</p>
                  <h3 className="text-3xl font-bold text-gray-900">₹{analytics.estimatedRevenue}</h3>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Schools Table */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Registered Schools</h2>
            <Button
              onClick={() => navigate("/admin/schools/add")}
              className="bg-red-700 hover:bg-red-800 text-white"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New School
            </Button>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>School Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Active Status</TableHead>
                  <TableHead>Bill Overdue</TableHead>
                  <TableHead className="text-center">Total Users</TableHead>
                  <TableHead className="text-right">Billing Details</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {schools.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                      No schools found
                    </TableCell>
                  </TableRow>
                ) : (
                  schools.map((school) => (
                    <TableRow key={school._id}>
                      <TableCell className="font-medium">
                        <div className="flex flex-col">
                          <span>{school.name}</span>
                          <span className="text-xs text-gray-500">Principal: {school.principalName || "N/A"}</span>
                        </div>
                      </TableCell>
                      <TableCell>{school.code}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={school.isActive}
                            onCheckedChange={() => handleToggleStatus(school._id, school.isActive)}
                          />
                          {school.isActive ? (
                            <Badge variant="success" className="bg-green-100 text-green-800">Active</Badge>
                          ) : (
                            <Badge variant="destructive">Inactive</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={school.isPaymentDue}
                            onCheckedChange={() => handleTogglePaymentStatus(school._id, school.isPaymentDue)}
                          />
                          {school.isPaymentDue ? (
                            <Badge variant="destructive">Overdue</Badge>
                          ) : (
                            <Badge variant="success" className="bg-green-100 text-green-800">Paid</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-center font-semibold text-gray-700">
                        {school.stats?.totalUsers || 0}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex flex-col items-end gap-1">
                          <span className="text-sm font-bold text-gray-900">₹{school.currentBill}</span>
                          <span className="text-xs text-gray-500">(₹{school.chargePerUser || 0}/user)</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            title="View Profile"
                            onClick={() => navigate(`/admin/schools/${school._id}`)}
                          >
                            <Eye size={16} className="text-blue-600" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            title="Edit Details"
                            onClick={() => navigate(`/admin/schools/${school._id}/edit`)}
                          >
                            <Edit2 size={16} className="text-orange-600" />
                          </Button>
                          <Button
                            variant="outline"
                            size="icon"
                            title="Delete School"
                            onClick={() => handleDeleteSchool(school._id, school.name)}
                          >
                            <Trash2 size={16} className="text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </div>
    </div>
  );
}
