import React from "react";
import { Badge } from "@/components/ui/badge";

const ACTION_BADGE_MAP = {
  CREATE: "bg-emerald-50 text-emerald-700 border-emerald-200",
  UPDATE: "bg-blue-50 text-blue-700 border-blue-200",
  DELETE: "bg-rose-50 text-rose-700 border-rose-200",
  LOGIN: "bg-indigo-50 text-indigo-700 border-indigo-200",
  ACCESS_DENIED: "bg-red-100 text-red-800 border-red-300",
  GRANT_ACCESS: "bg-purple-50 text-purple-700 border-purple-200",
  REVOKE_ACCESS: "bg-amber-50 text-amber-800 border-amber-200",
  TOGGLE_STATUS: "bg-slate-100 text-slate-700 border-slate-200",
};

const ROLE_LABEL_MAP = {
  OPERATOR: {
    label: "Operator",
    cls: "bg-slate-100 text-slate-700 border-slate-200",
  },
  TEACHER: {
    label: "Teacher-Op",
    cls: "bg-amber-100 text-amber-800 border-amber-200",
  },
  SCHOOL: {
    label: "Admin",
    cls: "bg-red-50 text-red-700 border-red-200",
  },
};

export function formatLogTimestamp(isoDate) {
  if (!isoDate) return "-";
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatCleanActivityText(description = "") {
  return String(description || "-")
    .replace(/\s+via\s+\/api\/\S+/gi, "")
    .replace(/\s*\(\/api\/[^)]*\)/gi, "")
    .trim();
}

export function getOperatorLogColumns({ selection } = {}) {
  const columns = [];

  if (selection) {
    const selectedSet = new Set(selection.selectedIds || []);
    columns.push({
      key: "select",
      headerClassName: "w-10 text-center",
      className: "w-10 text-center",
      label: (
        <input
          type="checkbox"
          aria-label="Select all logs"
          checked={Boolean(selection.isAllSelected)}
          disabled={!selection.hasRows}
          onChange={selection.onToggleAll}
          className="h-4 w-4 rounded border-gray-300 accent-red-700 cursor-pointer disabled:opacity-40"
        />
      ),
      render: (log) => (
        <input
          type="checkbox"
          aria-label={`Select log for ${log.actorName || "entry"}`}
          checked={selectedSet.has(log._id)}
          onChange={() => selection.onToggleOne(log._id)}
          className="h-4 w-4 rounded border-gray-300 accent-red-700 cursor-pointer"
        />
      ),
    });
  }

  columns.push(
    {
      key: "createdAt",
      label: "Time",
      className: "whitespace-nowrap text-xs text-gray-600 font-medium",
      render: (log) => formatLogTimestamp(log.createdAt),
    },
    {
      key: "actorName",
      label: "Actor",
      render: (log) => {
        const roleMeta = ROLE_LABEL_MAP[log.actorRole] || ROLE_LABEL_MAP.OPERATOR;
        return (
          <div>
            <div className="font-semibold text-sm text-gray-900 flex items-center gap-1.5">
              <span>{log.actorName || "Unknown"}</span>
              <Badge
                variant="outline"
                className={`text-[10px] px-1.5 py-0 ${roleMeta.cls}`}
              >
                {roleMeta.label}
              </Badge>
            </div>
            {log.actorUsername && (
              <p className="text-[11px] text-gray-500 mt-0.5">
                @{log.actorUsername}
              </p>
            )}
          </div>
        );
      },
    },
    {
      key: "module",
      label: "Module",
      render: (log) => (
        <Badge
          variant="outline"
          className="text-[11px] capitalize bg-gray-50 border-gray-200 text-gray-700"
        >
          {log.module || "general"}
        </Badge>
      ),
    },
    {
      key: "action",
      label: "Action",
      render: (log) => (
        <Badge
          variant="outline"
          className={`text-[10px] font-bold uppercase ${
            ACTION_BADGE_MAP[log.action] || "bg-gray-100 text-gray-700 border-gray-200"
          }`}
        >
          {String(log.action || "UPDATE").replace(/_/g, " ")}
        </Badge>
      ),
    },
    {
      key: "description",
      label: "Activity",
      className: "max-w-lg",
      render: (log) => (
        <p className="text-xs sm:text-sm text-gray-800 font-medium line-clamp-2">
          {formatCleanActivityText(log.description)}
        </p>
      ),
    }
  );

  return columns;
}
