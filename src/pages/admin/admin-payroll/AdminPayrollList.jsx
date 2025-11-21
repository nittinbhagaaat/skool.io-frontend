import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Search,
  Eye,
  RefreshCw,
  ArrowLeft,
  Phone,
  Mail,
  Users,
  Briefcase,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { getAllTeachers } from "@/services/teacher.service";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function AdminPayrollList() {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch teachers
  const fetchTeachersData = async () => {
    try {
      setLoading(true);
      const data = await getAllTeachers();
      setTeachers(data || []);
    } catch (error) {
      console.error("Error fetching teachers:", error);
      toast.error("Failed to fetch teachers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachersData();
  }, []);

  // Filter teachers by search
  const filteredTeachers = useMemo(() => {
    if (!searchQuery.trim()) return teachers;

    const query = searchQuery.toLowerCase().trim();
    return teachers.filter(
      (teacher) =>
        teacher?.name?.toLowerCase().includes(query) ||
        teacher?.username?.toLowerCase().includes(query) ||
        teacher?.email?.toLowerCase().includes(query) ||
        teacher?.phone?.toLowerCase().includes(query)
    );
  }, [teachers, searchQuery]);

  // Handle view payroll details
  const handleViewDetails = (teacherId) => {
    navigate(`/school/accounts/payroll/details/${teacherId}`);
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
                    Payroll Management
                  </h1>
                  <p className="text-xs text-gray-500">
                    Manage teacher salary and payments
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={fetchTeachersData}
                  className="hover:bg-gray-50 flex-1"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                <Button
                  className="bg-red-700 hover:bg-red-800 text-white flex-1"
                  onClick={() => navigate("/school/accounts/salaries")}
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Add Salaries
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, username, email, or phone..."
                  className="pl-10 focus:border-red-400"
                />
              </div>
            </div>

            {/* Results Badge */}
            <Badge variant="secondary" className="px-3 py-2">
              {filteredTeachers.length} teacher(s)
            </Badge>
          </div>
        </div>

        {/* Teachers Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {filteredTeachers.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Teacher
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Contact
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Designation
                    </TableHead>
                    <TableHead className="text-right py-4 px-6 font-semibold text-gray-700 text-sm">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {filteredTeachers.map((teacher) => (
                    <TableRow
                      key={teacher._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Teacher Info */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-700 to-red-800 flex items-center justify-center text-white font-semibold">
                            {teacher?.profileImage ? (
                              <img
                                src={teacher.profileImage}
                                alt={teacher.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                            ) : (
                              teacher?.name?.charAt(0)?.toUpperCase() || "?"
                            )}
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">
                              {teacher?.name || "Unknown"}
                            </div>
                            <div className="text-sm text-gray-500">
                              {teacher?.username || "N/A"}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Contact */}
                      <TableCell className="py-4 px-6">
                        <div className="space-y-1">
                          {teacher?.phone && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Phone className="h-3 w-3" />
                              {teacher.phone}
                            </div>
                          )}
                          {teacher?.email && (
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Mail className="h-3 w-3" />
                              <span className="truncate max-w-[200px]">
                                {teacher.email}
                              </span>
                            </div>
                          )}
                        </div>
                      </TableCell>

                      {/* Designation */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-gray-900">
                            {teacher.designation || "Teacher"}
                          </span>
                        </div>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewDetails(teacher._id)}
                            className="border-gray-300 hover:bg-gray-100"
                          >
                            <Eye className="h-4 w-4" />
                            Details
                          </Button>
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
                No Teachers Found
              </h3>
              <p className="text-gray-600">
                {searchQuery
                  ? "No teachers match your search criteria."
                  : "No teachers available in the system."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
