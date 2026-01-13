/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SortAsc, UserPlus, Users, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import StudentCard from "@/components/admin/students/StudentCard";
import LoadingComponent from "@/components/common/LoadingComponent";
import { StudentFilters } from "@/components/admin/students/StudentFilters";

import { getStudentsWithQuery } from "@/services/student.service";

/* ---------------- CONSTANTS ---------------- */

const sortOptions = [
  { value: "name", label: "Name (A-Z)" },
  { value: "name_desc", label: "Name (Z-A)" },
];

/* ---------------- COMPONENT ---------------- */

export default function AdminStudents() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const [sortBy, setSortBy] = useState("name");

  // 🔥 Applied filters (only set after clicking Search)
  const [appliedFilters, setAppliedFilters] = useState(null);

  // 🔥 To control initial empty state
  const [hasSearched, setHasSearched] = useState(false);

  /* ---------------- FETCH STUDENTS ---------------- */

  const fetchStudents = async (filters) => {
    setLoading(true);
    setHasSearched(true);

    try {
      const query = {
        ...(filters.search && { search: filters.search }),
        ...(filters.class !== "all" && { classId: filters.class }),
        ...(filters.section !== "all" && { sectionId: filters.section }),
        ...(filters.status !== "all" && { status: filters.status }),
        ...(sortBy === "name_desc"
          ? { sortBy: "name", order: "desc" }
          : { sortBy: "name", order: "asc" }),
      };

      const res = await getStudentsWithQuery(query);
      setStudents(res || []);
      setAppliedFilters(filters);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- SORT CHANGE ---------------- */
  useEffect(() => {
    if (appliedFilters) {
      fetchStudents(appliedFilters);
    }
  }, [sortBy]);

  /* ---------------- APPLY FILTERS ---------------- */
  const handleApplyFilters = (filters) => {
    fetchStudents(filters);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* ================= HEADER ================= */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-lg">
          <div className="px-4 sm:px-6 py-4 flex justify-between flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="h-9 w-9 p-0 bg-red-700 rounded-md text-white hover:bg-red-800"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-xl font-bold">All Students</h1>
                <p className="text-xs text-gray-500">
                  Search and view students
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge variant="secondary" className={"h-9 w-9"}>
                {students.length}
              </Badge>
              <Button
                className="bg-red-700 flex-1 hover:bg-red-800 text-white"
                onClick={() => navigate("/school/frontdesk/admission")}
              >
                <UserPlus className="h-4 w-4" />
                Add Student
              </Button>
            </div>
          </div>
        </div>

        {/* ================= SORT ================= */}
        {hasSearched && (
          <div className="bg-white p-4 rounded-lg border">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-44 h-9">
                <SortAsc className="h-4 w-4" />
                <SelectValue placeholder="Sort" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* ================= FILTERS ================= */}
        <StudentFilters onApply={handleApplyFilters} />

        {/* ================= INITIAL EMPTY STATE ================= */}
        {!hasSearched && !loading && (
          <div className="bg-white border rounded-lg p-12 text-center">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="font-semibold text-gray-900">
              Select filters to fetch students
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Choose class, section or status and click Search
            </p>
          </div>
        )}

        {/* ================= LOADING ================= */}
        {loading && <LoadingComponent />}

        {/* ================= NO RESULTS ================= */}
        {hasSearched && !loading && students.length === 0 && (
          <div className="bg-white rounded-lg border p-12 text-center">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-3" />
            <h3 className="font-semibold">No students found</h3>
            <p className="text-sm text-gray-500">Try adjusting the filters</p>
          </div>
        )}

        {/* ================= RESULTS ================= */}
        {students.length > 0 && (
          <>
            {/* Applied Filter Summary */}
            <div className="text-sm text-gray-600">
              Showing students from{" "}
              <span className="font-medium">
                {appliedFilters?.class !== "all"
                  ? `${appliedFilters.className}`
                  : "All Classes"}
                {appliedFilters?.section !== "all" &&
                  ` | Section ${appliedFilters.sectionName}`}
                {appliedFilters?.status !== "all" &&
                  ` | (${appliedFilters.status})`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {students.map((student) => (
                <StudentCard
                  key={student._id}
                  student={student}
                  refresh={() => fetchStudents(appliedFilters)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
