/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SortAsc, Users } from "lucide-react";

import StudentCard from "@/components/admin/students/StudentCard";
import LoadingComponent from "@/components/common/LoadingComponent";
import { StudentFilters } from "@/components/admin/students/StudentFilters";

import { getStudentsWithQuery } from "@/services/student.service";
import AdminUserManagementStudentHeader from "@/components/admin/user-management/AdminUserManagementStudentHeader";
import { updateUrlSearchParams } from "@/hooks/useSearchQueryState";

/* ---------------- COMPONENT ---------------- */

export default function AdminStudents() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFilters = {
    search: searchParams.get("search") || "",
    class: searchParams.get("class") || "all",
    section: searchParams.get("section") || "all",
    status: searchParams.get("status") || "all",
  };
  const shouldRestoreSearch =
    searchParams.get("searched") === "1" ||
    Boolean(initialFilters.search) ||
    initialFilters.class !== "all" ||
    initialFilters.section !== "all" ||
    initialFilters.status !== "all";

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "name");
  const [filterMeta, setFilterMeta] = useState({ classList: [], sectionList: [] });

  // 🔥 Applied filters (only set after clicking Search)
  const [appliedFilters, setAppliedFilters] = useState(
    shouldRestoreSearch ? initialFilters : null
  );

  // 🔥 To control initial empty state
  const [hasSearched, setHasSearched] = useState(shouldRestoreSearch);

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

  /* ---------------- AUTO-RESTORE FROM URL ---------------- */
  useEffect(() => {
    if (shouldRestoreSearch) {
      fetchStudents(initialFilters);
    }
  }, []);

  /* ---------------- SORT CHANGE ---------------- */
  useEffect(() => {
    if (appliedFilters) {
      updateUrlSearchParams(setSearchParams, { sort: sortBy }, { sort: "name" });
      fetchStudents(appliedFilters);
    }
  }, [sortBy]);

  /* ---------------- APPLY FILTERS ---------------- */
  const handleApplyFilters = (filters) => {
    updateUrlSearchParams(
      setSearchParams,
      {
        search: filters.search,
        class: filters.class,
        section: filters.section,
        status: filters.status,
        sort: sortBy,
        searched: filters.cleared ? "" : "1",
      },
      { search: "", class: "all", section: "all", status: "all", sort: "name" }
    );
    fetchStudents(filters);
  };

  const resolvedClassName =
    appliedFilters?.className ||
    filterMeta.classList.find((c) => c._id === appliedFilters?.class)?.className ||
    "Selected Class";
  const resolvedSectionName =
    appliedFilters?.sectionName ||
    filterMeta.sectionList.find((s) => s._id === appliedFilters?.section)?.name ||
    "Selected";

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* ================= HEADER ================= */}
        <AdminUserManagementStudentHeader studentsLength={students?.length} />

        {/* ================= FILTERS ================= */}
        <StudentFilters
          initialFilters={initialFilters}
          onApply={handleApplyFilters}
          onMetadataLoaded={(meta) => setFilterMeta(meta)}
        />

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
                  ? `${resolvedClassName}`
                  : "All Classes"}
                {appliedFilters?.section !== "all" &&
                  ` | Section ${resolvedSectionName}`}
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
