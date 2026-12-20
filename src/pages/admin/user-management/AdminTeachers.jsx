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

import TeacherCard from "@/components/admin/teachers/TeacherCard";
import LoadingComponent from "@/components/common/LoadingComponent";
import { TeacherFilters } from "@/components/admin/teachers/TeacherFilters";

import { getTeachersWithQuery } from "@/services/teacher.service";
import AdminUserManagementTeacherHeader from "@/components/admin/user-management/AdminUserManagementTeacherHeader";
import { updateUrlSearchParams } from "@/hooks/useSearchQueryState";

/* ---------------- CONSTANTS ---------------- */

const sortOptions = [
  { value: "name", label: "Name (A-Z)" },
  { value: "name_desc", label: "Name (Z-A)" },
  { value: "joining_date", label: "Joining Date" },
  { value: "username", label: "Username" },
];

/* ---------------- COMPONENT ---------------- */

export default function AdminTeachers() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialFilters = {
    search: searchParams.get("search") || "",
    status: searchParams.get("status") || "all",
  };
  const shouldRestoreSearch =
    searchParams.get("searched") === "1" ||
    Boolean(initialFilters.search) ||
    initialFilters.status !== "all";

  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "name");

  // 🔥 applied only after clicking Search
  const [appliedFilters, setAppliedFilters] = useState(
    shouldRestoreSearch ? initialFilters : null
  );
  const [hasSearched, setHasSearched] = useState(shouldRestoreSearch);

  /* ---------------- FETCH TEACHERS ---------------- */

  const fetchTeachers = async (filters) => {
    setLoading(true);
    setHasSearched(true);

    try {
      const query = {
        ...(filters.search && { search: filters.search }),
        ...(filters.status !== "all" && { status: filters.status }),
        ...(sortBy === "name_desc"
          ? { sortBy: "name", order: "desc" }
          : sortBy === "joining_date"
            ? { sortBy: "joiningDate", order: "desc" }
            : sortBy === "username"
              ? { sortBy: "username", order: "asc" }
              : { sortBy: "name", order: "asc" }),
      };

      const res = await getTeachersWithQuery(query);
      setTeachers(res || []);
      setAppliedFilters(filters);
    } catch (err) {
      console.error("Error fetching teachers:", err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- AUTO-RESTORE FROM URL ---------------- */
  useEffect(() => {
    if (shouldRestoreSearch) {
      fetchTeachers(initialFilters);
    }
  }, []);

  /* ---------------- SORT CHANGE ---------------- */
  useEffect(() => {
    if (appliedFilters) {
      updateUrlSearchParams(setSearchParams, { sort: sortBy }, { sort: "name" });
      fetchTeachers(appliedFilters);
    }
  }, [sortBy]);

  /* ---------------- APPLY FILTERS ---------------- */
  const handleApplyFilters = (filters) => {
    updateUrlSearchParams(
      setSearchParams,
      {
        search: filters.search,
        status: filters.status,
        sort: sortBy,
        searched: filters.cleared ? "" : "1",
      },
      { search: "", status: "all", sort: "name" }
    );
    fetchTeachers(filters);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* ================= HEADER ================= */}
        <AdminUserManagementTeacherHeader teachersLength={teachers?.length} />

        {/* ================= FILTERS ================= */}
        <TeacherFilters
          initialFilters={initialFilters}
          onApply={handleApplyFilters}
        />

        {/* ================= INITIAL EMPTY STATE ================= */}
        {!hasSearched && !loading && (
          <div className="bg-white border rounded-lg p-12 text-center">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="font-semibold text-gray-900">
              Select filters to fetch teachers
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Choose status or search and click Search
            </p>
          </div>
        )}

        {/* ================= LOADING ================= */}
        {loading && <LoadingComponent />}

        {/* ================= NO RESULTS ================= */}
        {hasSearched && !loading && teachers.length === 0 && (
          <div className="bg-white rounded-lg border p-12 text-center">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-3" />
            <h3 className="font-semibold">No teachers found</h3>
            <p className="text-sm text-gray-500">Try adjusting the filters</p>
          </div>
        )}

        {/* ================= RESULTS ================= */}
        {teachers.length > 0 && (
          <>
            {/* Applied Filters Summary */}
            <div className="text-sm text-gray-600">
              Showing teachers{" "}
              {appliedFilters?.status !== "all" && `(${appliedFilters.status})`}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {teachers.map((teacher) => (
                <TeacherCard
                  key={teacher._id}
                  teacher={teacher}
                  refresh={() => fetchTeachers(appliedFilters)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
