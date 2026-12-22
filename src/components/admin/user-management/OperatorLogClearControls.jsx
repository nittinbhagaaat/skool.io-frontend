import { useCallback, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { clearOperatorLogs } from "@/services/operator.service";

export function useOperatorLogSelection(logs = []) {
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    const validIds = new Set((logs || []).map((l) => l._id).filter(Boolean));
    setSelectedIds((prev) => prev.filter((id) => validIds.has(id)));
  }, [logs]);

  const allRowIds = (logs || []).map((l) => l._id).filter(Boolean);
  const isAllSelected =
    allRowIds.length > 0 && allRowIds.every((id) => selectedIds.includes(id));

  const toggleOne = useCallback((id) => {
    if (!id) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleAll = useCallback(() => {
    setSelectedIds((prev) =>
      allRowIds.length > 0 && allRowIds.every((id) => prev.includes(id))
        ? []
        : allRowIds
    );
  }, [allRowIds]);

  const clearSelection = useCallback(() => setSelectedIds([]), []);

  return {
    selectedIds,
    isAllSelected,
    hasRows: allRowIds.length > 0,
    onToggleOne: toggleOne,
    onToggleAll: toggleAll,
    clearSelection,
  };
}

export function OperatorLogClearActions({
  selectedIds = [],
  totalCount = 0,
  onCleared,
  clearSelection,
}) {
  const [confirmMode, setConfirmMode] = useState(null); // "selected" | "all" | null
  const [clearing, setClearing] = useState(false);

  const handleConfirmClear = async () => {
    if (!confirmMode) return;
    setClearing(true);
    try {
      await clearOperatorLogs({
        mode: confirmMode,
        ids: confirmMode === "selected" ? selectedIds : [],
      });
      clearSelection?.();
      setConfirmMode(null);
      await onCleared?.();
    } catch {
      // Error toast handled in service
    } finally {
      setClearing(false);
    }
  };

  if (totalCount === 0 && selectedIds.length === 0) {
    return null;
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {selectedIds.length > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setConfirmMode("selected")}
            className="text-xs font-semibold text-red-700 border-red-200 hover:bg-red-50 gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Selected ({selectedIds.length})
          </Button>
        )}

        {totalCount > 0 && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setConfirmMode("all")}
            className="text-xs font-semibold text-gray-700 border-gray-200 hover:text-red-700 hover:border-red-200 hover:bg-red-50 gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear All Logs
          </Button>
        )}
      </div>

      <AlertDialog
        open={Boolean(confirmMode)}
        onOpenChange={(open) => {
          if (!open && !clearing) setConfirmMode(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-gray-900 font-bold">
              {confirmMode === "all"
                ? "Clear all operator logs?"
                : `Clear ${selectedIds.length} selected log(s)?`}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-500 text-sm">
              {confirmMode === "all"
                ? "This will permanently remove all recorded operator activity logs for your school. This action cannot be undone."
                : `This will permanently delete the ${selectedIds.length} selected log entry(s). This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={clearing} className="border-gray-200">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={clearing}
              onClick={handleConfirmClear}
              className="bg-red-700 hover:bg-red-800 text-white"
            >
              {clearing
                ? "Clearing..."
                : confirmMode === "all"
                ? "Clear All Logs"
                : "Delete Selected"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
