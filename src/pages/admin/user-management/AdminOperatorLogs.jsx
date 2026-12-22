import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  RefreshCw,
  RotateCcw,
  Search,
} from "lucide-react";
import CommonHeader from "@/components/common/CommonHeader";
import DataTable from "@/components/common/DataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getOperatorLogs } from "@/services/operator.service";
import { OPERATOR_MODULES } from "@/utils/operatorPermissions";
import {
  formatCleanActivityText,
  formatLogTimestamp,
  getOperatorLogColumns,
} from "@/components/admin/user-management/operatorLogColumns";
import {
  OperatorLogClearActions,
  useOperatorLogSelection,
} from "@/components/admin/user-management/OperatorLogClearControls";

const ACTION_OPTIONS = [
  { value: "all", label: "All Actions" },
  { value: "CREATE", label: "Create / Add" },
  { value: "UPDATE", label: "Update / Edit" },
  { value: "DELETE", label: "Delete" },
  { value: "LOGIN", label: "Login" },
  { value: "GRANT_ACCESS", label: "Grant Teacher Access" },
  { value: "REVOKE_ACCESS", label: "Revoke Teacher Access" },
  { value: "TOGGLE_STATUS", label: "Toggle Status" },
  { value: "ACCESS_DENIED", label: "Blocked / Denied" },
];

export default function AdminOperatorLogs() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const logSelection = useOperatorLogSelection(logs);

  const [search, setSearch] = useState("");
  const [moduleFilter, setModuleFilter] = useState("all");
  const [actionFilter, setActionFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const fetchLogs = async (targetPage = page) => {
    setLoading(true);
    try {
      const data = await getOperatorLogs({
        page: targetPage,
        limit: 25,
        search: search.trim() || undefined,
        module: moduleFilter !== "all" ? moduleFilter : undefined,
        action: actionFilter !== "all" ? actionFilter : undefined,
        actorRole: roleFilter !== "all" ? roleFilter : undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
      });
      setLogs(data.logs || []);
      setTotal(data.total || 0);
      setPage(data.page || targetPage);
      setTotalPages(data.totalPages || 1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleFilter, actionFilter, roleFilter, startDate, endDate]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchLogs(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setModuleFilter("all");
    setActionFilter("all");
    setRoleFilter("all");
    setStartDate("");
    setEndDate("");
  };

  const handleExportCsv = () => {
    const csvRows = [
      ["Timestamp", "Actor", "Username", "Role", "Module", "Action", "Activity"],
      ...logs.map((l) => [
        `"${formatLogTimestamp(l.createdAt)}"`,
        `"${String(l.actorName || "").replace(/"/g, '""')}"`,
        l.actorUsername || "",
        l.actorRole || "",
        l.module || "",
        l.action || "",
        `"${formatCleanActivityText(l.description || "").replace(/"/g, '""')}"`,
      ]),
    ];
    const blob = new Blob([csvRows.map((r) => r.join(",")).join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `operator-logs-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title="Operator Activity Logs"
          description="Complete audit trail of operator & teacher-operator actions across school modules"
          elements={[
            <Button
              key="back"
              variant="outline"
              onClick={() => navigate("/school/user-management/operators")}
              className="gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Operators
            </Button>,
            <Button
              key="refresh"
              variant="outline"
              onClick={() => fetchLogs(page)}
              disabled={loading}
              className="gap-1.5"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </Button>,
            <Button
              key="export"
              variant="primary"
              onClick={handleExportCsv}
              disabled={logs.length === 0}
              className="gap-1.5"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>,
          ]}
        />

        {/* Filter Toolbar */}
        <Card className="border border-gray-200/80 shadow-2xs rounded-xl bg-white">
          <CardContent className="p-4 space-y-3">
            <form
              onSubmit={handleSearchSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center"
            >
              <div className="relative lg:col-span-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  placeholder="Search operator name, username, action..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-white"
                />
              </div>

              <Select value={moduleFilter} onValueChange={setModuleFilter}>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="All Modules" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Modules</SelectItem>
                  {OPERATOR_MODULES.map((m) => (
                    <SelectItem key={m.key} value={m.key}>
                      {m.label}
                    </SelectItem>
                  ))}
                  <SelectItem value="operators">Operators Management</SelectItem>
                  <SelectItem value="auth">Sign In / Auth</SelectItem>
                </SelectContent>
              </Select>

              <Select value={actionFilter} onValueChange={setActionFilter}>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="All Actions" />
                </SelectTrigger>
                <SelectContent>
                  {ACTION_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="flex items-center gap-2">
                <Button type="submit" variant="primary" className="flex-1">
                  Search
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleResetFilters}
                  title="Clear Filters"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </form>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100 text-xs">
              <div className="flex items-center gap-1.5 bg-gray-100/80 rounded-lg p-1">
                {[
                  { value: "all", label: "All Roles" },
                  { value: "OPERATOR", label: "Operators" },
                  { value: "TEACHER", label: "Teacher-Operators" },
                  { value: "SCHOOL", label: "Admin Grants" },
                ].map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setRoleFilter(tab.value)}
                    className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                      roleFilter === tab.value
                        ? "bg-white text-red-700 shadow-2xs"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-gray-500 font-medium">From:</span>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="h-8 w-auto text-xs bg-white"
                />
                <span className="text-gray-500 font-medium">To:</span>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="h-8 w-auto text-xs bg-white"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Logs Table */}
        <DataTable
          title="All Activity Logs"
          titleIcon={<Activity className="h-4 w-4" />}
          headerBadge={`${total} Records`}
          headerActions={
            <OperatorLogClearActions
              selectedIds={logSelection.selectedIds}
              totalCount={total}
              clearSelection={logSelection.clearSelection}
              onCleared={() => fetchLogs(1)}
            />
          }
          columns={getOperatorLogColumns({ selection: logSelection })}
          data={logs}
          isLoading={loading}
          itemsPerPage={25}
          emptyMessage="No operator activity logs found for the selected filters"
          emptyIcon={<Activity className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* Server-Side Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between bg-white border border-gray-200/80 rounded-xl px-4 py-3 text-xs text-gray-600">
            <span>
              Page <strong className="text-gray-900">{page}</strong> of{" "}
              <strong className="text-gray-900">{totalPages}</strong> ({total} total logs)
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1 || loading}
                onClick={() => fetchLogs(page - 1)}
                className="gap-1 h-8"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages || loading}
                onClick={() => fetchLogs(page + 1)}
                className="gap-1 h-8"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
