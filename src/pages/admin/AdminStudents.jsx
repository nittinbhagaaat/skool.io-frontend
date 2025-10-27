import { useState, useMemo, useEffect } from "react";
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
  Search,
  Filter,
  SortAsc,
  UserPlus,
  Users,
  X,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import StudentCard from "@/components/admin/students/StudentCard";
import { getAllStudents } from "@/services/student.service";
import { getAllClasses } from "@/services/class.service";
import { toast } from "sonner";

const sortOptions = [
  { value: "name", label: "Name (A-Z)" },
  { value: "name_desc", label: "Name (Z-A)" },
  { value: "class", label: "Class" },
  { value: "admission_date", label: "Admission Date" },
];

export default function AdminStudents() {
  const [classList, setClassList] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentList, classes] = await Promise.all([
        getAllStudents(),
        getAllClasses(),
      ]);
      setStudents(studentList || []);
      setClassList(classes || []);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  // Filtering and sorting logic
  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students;

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (student) =>
          student.name?.toLowerCase().includes(searchLower) ||
          student.admissionNumber?.toLowerCase().includes(searchLower) ||
          student.email?.toLowerCase().includes(searchLower) ||
          student.username?.toLowerCase().includes(searchLower) ||
          student.phone?.includes(searchTerm)
      );
    }

    // Class filter
    if (selectedClass && selectedClass !== "all") {
      filtered = filtered.filter(
        (student) => student.studentClass?._id === selectedClass
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return (a.name || "").localeCompare(b.name || "");
        case "name_desc":
          return (b.name || "").localeCompare(a.name || "");
        case "class":
          return (a.studentClass?.className || "").localeCompare(
            b.studentClass?.className || ""
          );
        case "admission_date":
          return new Date(b.admissionDate) - new Date(a.admissionDate);
        default:
          return 0;
      }
    });

    return filtered;
  }, [students, searchTerm, selectedClass, sortBy]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedClass("all");
    setSortBy("name");
  };

  const activeFiltersCount = [
    searchTerm,
    selectedClass !== "all" ? selectedClass : "",
  ].filter(Boolean).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center space-y-4">
          <Loader2 className="h-16 w-16 animate-spin text-red-700 mx-auto" />
          <p className="text-gray-600 font-medium">Loading students...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header - Reduced padding */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden">
          <div className="px-4 sm:px-6">
            <div className="flex justify-between py-4 sm:py-5 flex-col sm:flex-row gap-3">
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="h-9 w-9 p-0 bg-red-700 rounded-lg hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                    All Students
                  </h1>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Manage and view all students
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <Badge
                  variant="secondary"
                  className="px-2.5 py-1 text-xs font-medium"
                >
                  {filteredAndSortedStudents.length} / {students.length}
                </Badge>
                <Button
                  className="bg-red-700 hover:bg-red-800 text-white h-9 text-sm"
                  onClick={() => navigate("/school/front-desk/admission")}
                >
                  <UserPlus className="w-4 h-4 mr-1.5" />
                  Add Student
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search - Reduced padding */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            {/* Search */}
            <div className="flex-1 w-full lg:max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 h-9 border-gray-300 focus:border-red-600 focus:ring-red-600 text-sm"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 w-full lg:w-auto">
              {/* Class Filter */}
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-full sm:w-[160px] h-9 border-gray-300 text-sm">
                  <Filter className="h-3.5 w-3.5 mr-1.5" />
                  <SelectValue placeholder="Class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  {classList.map((cls) => (
                    <SelectItem key={cls._id} value={cls._id}>
                      {cls.className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-[160px] h-9 border-gray-300 text-sm">
                  <SortAsc className="h-3.5 w-3.5 mr-1.5" />
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="h-9 border-red-200 text-red-700 hover:bg-red-50 text-sm px-3"
                >
                  <X className="h-3.5 w-3.5 mr-1.5" />
                  Clear ({activeFiltersCount})
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Students Grid */}
        {filteredAndSortedStudents.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
            <div className="max-w-sm mx-auto">
              <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No students found
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                {searchTerm || selectedClass !== "all"
                  ? "Try adjusting your search criteria"
                  : "No students have been added yet"}
              </p>
              {(searchTerm || selectedClass !== "all") && (
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="mt-2"
                >
                  Clear Filters
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredAndSortedStudents.map((student) => (
              <StudentCard student={student} key={student._id} refresh={fetchData} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
