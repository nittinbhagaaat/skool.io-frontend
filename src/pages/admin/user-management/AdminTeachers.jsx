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
import {
  SortAsc,
  UserPlus,
  Users,
  ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import TeacherCard from "@/components/admin/teachers/TeacherCard";
import LoadingComponent from "@/components/common/LoadingComponent";
import { TeacherFilters } from "@/components/admin/teachers/TeacherFilters";

import { getTeachersWithQuery } from "@/services/teacher.service";

/* ---------------- CONSTANTS ---------------- */

const sortOptions = [
  { value: "name", label: "Name (A-Z)" },
  { value: "name_desc", label: "Name (Z-A)" },
  { value: "joining_date", label: "Joining Date" },
  { value: "username", label: "Username" },
];

/* ---------------- COMPONENT ---------------- */

export default function AdminTeachers() {
  const navigate = useNavigate();

  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [sortBy, setSortBy] = useState("name");

  // 🔥 applied only after clicking Search
  const [appliedFilters, setAppliedFilters] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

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

  /* ---------------- SORT CHANGE ---------------- */
  useEffect(() => {
    if (appliedFilters) {
      fetchTeachers(appliedFilters);
    }
  }, [sortBy]);

  /* ---------------- APPLY FILTERS ---------------- */
  const handleApplyFilters = (filters) => {
    fetchTeachers(filters);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* ================= HEADER ================= */}
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 py-6 flex justify-between flex-col md:flex-row gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="bg-red-700 rounded-md text-white hover:text-white hover:bg-red-800"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  All Teachers
                </h1>
                <p className="text-xs text-gray-500">
                  Search teachers using filters
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Badge variant="secondary" className={"h-9 w-9"}>{teachers.length}</Badge>
              <Button
                className="flex-1 bg-red-700 hover:bg-red-800 text-white"
                onClick={() => navigate("/school/hr/recruit")}
              >
                <UserPlus className="h-4 w-4" />
                Add Teacher
              </Button>
            </div>
          </div>
        </div>

        {/* ================= SORT ================= */}
        {hasSearched && (
          <div className="bg-white p-4 rounded-lg border">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48 h-9">
                <SortAsc className="h-4 w-4 mr-1" />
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
        <TeacherFilters onApply={handleApplyFilters} />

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
            <p className="text-sm text-gray-500">
              Try adjusting the filters
            </p>
          </div>
        )}

        {/* ================= RESULTS ================= */}
        {teachers.length > 0 && (
          <>
            {/* Applied Filters Summary */}
            <div className="text-sm text-gray-600">
              Showing teachers{" "}
              {appliedFilters?.status !== "all" &&
                `(${appliedFilters.status})`}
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
