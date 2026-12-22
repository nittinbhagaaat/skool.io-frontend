import React from "react";
import { CheckSquare, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { OPERATOR_MODULES } from "@/utils/operatorPermissions";

export default function PermissionsMatrixTable({
  permissions = {},
  onChange,
  disabled = false,
}) {
  const toggleAction = (moduleKey, action) => {
    if (disabled) return;
    const current = permissions[moduleKey] || {
      read: false,
      add: false,
      edit: false,
      delete: false,
    };
    const nextModule = { ...current, [action]: !current[action] };
    // Enabling add/edit/delete automatically grants read so the sidebar item is visible
    if (action !== "read" && nextModule[action]) {
      nextModule.read = true;
    }
    onChange({
      ...permissions,
      [moduleKey]: nextModule,
    });
  };

  const applyPreset = (preset) => {
    if (disabled) return;
    const updated = {};
    OPERATOR_MODULES.forEach((m) => {
      if (preset === "full") {
        updated[m.key] = { read: true, add: true, edit: true, delete: true };
      } else if (preset === "read") {
        updated[m.key] = { read: true, add: false, edit: false, delete: false };
      } else {
        updated[m.key] = { read: false, add: false, edit: false, delete: false };
      }
    });
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
        <div>
          <h4 className="font-bold text-gray-900 text-sm">
            Module Access Control Matrix
          </h4>
          <p className="text-xs text-gray-500">
            Select modules and actions allowed for operator work
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => applyPreset("full")}
            className="text-xs h-7 px-2.5 text-red-700 border-red-200 hover:bg-red-50"
          >
            Grant All
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => applyPreset("read")}
            className="text-xs h-7 px-2.5"
          >
            Read Only
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => applyPreset("none")}
            className="text-xs h-7 px-2.5 text-gray-500"
          >
            Clear
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto border border-gray-200 rounded-xl max-h-[300px] overflow-y-auto">
        <Table>
          <TableHeader className="bg-slate-50 sticky top-0 z-10">
            <TableRow>
              <TableHead className="font-semibold text-slate-800 w-44">
                System Module
              </TableHead>
              <TableHead className="font-semibold text-slate-800 text-center">
                Read / View
              </TableHead>
              <TableHead className="font-semibold text-slate-800 text-center">
                Add / Create
              </TableHead>
              <TableHead className="font-semibold text-slate-800 text-center">
                Edit / Update
              </TableHead>
              <TableHead className="font-semibold text-slate-800 text-center">
                Delete
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {OPERATOR_MODULES.map((m) => {
              const modPerms = permissions[m.key] || {
                read: false,
                add: false,
                edit: false,
                delete: false,
              };
              return (
                <TableRow key={m.key} className="hover:bg-slate-50/50">
                  <TableCell className="font-semibold text-slate-900 text-sm">
                    {m.label}
                  </TableCell>
                  {["read", "add", "edit", "delete"].map((action) => (
                    <TableCell key={action} className="text-center">
                      <button
                        type="button"
                        disabled={disabled}
                        aria-label={`${m.label} ${action}`}
                        onClick={() => toggleAction(m.key, action)}
                        className="inline-flex p-1 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-40 cursor-pointer"
                      >
                        {modPerms[action] ? (
                          <CheckSquare className="h-5 w-5 text-red-700 fill-red-50" />
                        ) : (
                          <Square className="h-5 w-5 text-gray-300" />
                        )}
                      </button>
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
