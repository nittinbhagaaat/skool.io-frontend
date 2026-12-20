import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Search, Filter, X, Users, UserCheck, UserX } from "lucide-react";

import { getAllClasses } from "@/services/class.service";
import { getAllSections } from "@/services/section.service";

const STATUS_OPTIONS = [
  { value: "all", label: "All Status", icon: Users },
  { value: "active", label: "Active", icon: UserCheck },
  { value: "inactive", label: "Inactive", icon: UserX },
];

export function StudentFilters({ initialFilters = {}, onApply, onMetadataLoaded }) {
  const [search, setSearch] = useState(initialFilters.search || "");
  const [studentClass, setStudentClass] = useState(initialFilters.class || "all");
  const [section, setSection] = useState(initialFilters.section || "all");
  const [status, setStatus] = useState(initialFilters.status || "all");

  const [classList, setClassList] = useState([]);
  const [sectionList, setSectionList] = useState([]);

  /* fetch metadata once */
  useEffect(() => {
    (async () => {
      const [classes, sections] = await Promise.all([
        getAllClasses(),
        getAllSections(),
      ]);
      const safeClasses = classes || [];
      const safeSections = sections || [];
      setClassList(safeClasses);
      setSectionList(safeSections);
      onMetadataLoaded?.({ classList: safeClasses, sectionList: safeSections });
    })();
  }, []);

  const applyFilters = () => {
    onApply({
      search,
      class: studentClass,
      className: classList.find((c) => c._id === studentClass)?.className,
      section,
      sectionName: sectionList.find((s) => s._id === section)?.name,
      status,
    });
  };

  const clearFilters = () => {
    setSearch("");
    setStudentClass("all");
    setSection("all");
    setStatus("all");

    onApply({
      search: "",
      class: "all",
      section: "all",
      status: "all",
      cleared: true,
    });
  };

  const activeCount = [
    search,
    studentClass !== "all",
    section !== "all",
    status !== "all",
  ].filter(Boolean).length;

  return (
    <div className="bg-white rounded-lg border p-4">
      <div className="flex justify-between mb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-red-700" />
          <h3 className="font-semibold">Filter Students</h3>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 text-xs bg-red-100 text-red-700 rounded-full">
              {activeCount} active
            </span>
          )}
        </div>

        {activeCount > 0 && (
          <Button variant="outline" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
            className="pl-9"
          />
        </div>

        {/* Class */}
        <Select value={studentClass} onValueChange={setStudentClass}>
          <SelectTrigger className="w-full sm:w-44">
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

        {/* Section */}
        <Select value={section} onValueChange={setSection}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Section" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sections</SelectItem>
            {sectionList.map((sec) => (
              <SelectItem key={sec._id} value={sec._id}>
                Section {sec.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status */}
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* APPLY BUTTON */}
        <Button
          className="bg-red-700 hover:bg-red-800 text-white sm:w-32"
          onClick={applyFilters}
        >
          <Search className="h-4 w-4" />
          Search
        </Button>
      </div>
    </div>
  );
}
