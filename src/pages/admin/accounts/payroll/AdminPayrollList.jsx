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
  Users,
  Briefcase,
  PlusIcon,
  Phone,
  Mail,
} from "lucide-react";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import { useNavigate } from "react-router-dom";
import { getTeachersWithQuery } from "@/services/teacher.service";
import { generatePayrolls } from "@/services/payroll.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import PayrollHeader from "@/components/admin/accounts/payroll/PayrollHeader";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function AdminPayrollList() {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useQueryParam("search", "");
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [generateMonth, setGenerateMonth] = useState("");
  const [generateDueDate, setGenerateDueDate] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  // Fetch teachers
  const fetchTeachersData = async () => {
    try {
      setLoading(true);
      const data = await getTeachersWithQuery();
      setTeachers(data || []);
    } catch (error) {
      console.error("Error fetching teachers:", error);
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

  const handleGeneratePayrollSubmit = async (e) => {
    e.preventDefault();
    if (!generateMonth || !generateDueDate) return;

    try {
      setIsGenerating(true);
      await generatePayrolls({
        month: generateMonth,
        dueDate: generateDueDate,
      });
      setIsGenerateModalOpen(false);
      setGenerateMonth("");
      setGenerateDueDate("");
      fetchTeachersData();
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <PayrollHeader
          elements={[
            <Button
              key="generate-payroll"
              variant="outline"
              onClick={() => setIsGenerateModalOpen(true)}
            >
              <PlusIcon className="w-4 h-4 mr-1.5" />
              Generate Payroll
            </Button>,
          ]}
        />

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
        <DataTable
          title="Staff Payroll Records"
          titleIcon={<Briefcase className="h-4 w-4" />}
          headerBadge={`${filteredTeachers.length} Staff`}
          columns={[
            {
              key: "teacher",
              label: "Teacher",
              render: (teacher) => (
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center text-red-800 font-bold text-xs">
                    {teacher?.profileImage ? (
                      <img
                        src={teacher.profileImage}
                        alt={teacher.name}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                    ) : (
                      teacher?.name?.charAt(0)?.toUpperCase() || "?"
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-gray-900">
                      {teacher?.name || "Unknown"}
                    </div>
                    <div className="text-xs text-gray-500">
                      {teacher?.username || "N/A"}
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
                  {teacher?.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3 w-3 text-gray-400" />
                      {teacher.phone}
                    </div>
                  )}
                  {teacher?.email && (
                    <div className="flex items-center gap-1.5">
                      <Mail className="h-3 w-3 text-gray-400" />
                      <span className="truncate max-w-[200px]">{teacher.email}</span>
                    </div>
                  )}
                </div>
              ),
            },
            {
              key: "designation",
              label: "Designation",
              render: (teacher) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-900 font-medium">
                  <Briefcase className="h-3.5 w-3.5 text-gray-400" />
                  {teacher.designation || "Teacher"}
                </div>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-right",
              className: "text-right",
              render: (teacher) => (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleViewDetails(teacher._id)}
                  className="h-8 text-xs px-2.5 border-gray-200 text-gray-700 hover:bg-gray-50 flex items-center gap-1.5 ml-auto"
                >
                  <Eye className="h-3.5 w-3.5 text-gray-500" />
                  Details
                </Button>
              ),
            },
          ]}
          data={filteredTeachers}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage={searchQuery ? "No staff members match your search criteria." : "No staff members found."}
          emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />
      </div>

      {/* Generate Monthly Payroll Modal */}
      <Modal
        isOpen={isGenerateModalOpen}
        onClose={() => !isGenerating && setIsGenerateModalOpen(false)}
        title="Generate Monthly Payroll"
        subtitle="Create pending salary payroll records for active teachers for the selected month."
        maxWidth="max-w-md"
      >
        <form onSubmit={handleGeneratePayrollSubmit} className="space-y-4">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 leading-relaxed whitespace-normal break-words">
            <strong className="font-bold">Automatic Salary Lookup:</strong>{" "}
            Payroll amounts are calculated directly from each active staff member&apos;s stored salary record in the database. Existing entries for the selected month are skipped.
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium block">Month (e.g., 2026-08)</label>
            <Input
              type="month"
              value={generateMonth}
              onChange={(e) => setGenerateMonth(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium block">Due Date</label>
            <Input
              type="date"
              value={generateDueDate}
              onChange={(e) => setGenerateDueDate(e.target.value)}
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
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
              className="bg-red-700 hover:bg-red-800 text-white"
              disabled={isGenerating}
            >
              {isGenerating ? "Generating..." : "Generate"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
