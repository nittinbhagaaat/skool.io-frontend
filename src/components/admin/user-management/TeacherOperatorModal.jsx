import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, Shield, ShieldCheck } from "lucide-react";
import Modal from "@/components/common/Modal";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PermissionsMatrixTable from "@/components/admin/user-management/PermissionsMatrixTable";
import { updateTeacherOperatorAccess } from "@/services/teacher.service";
import {
  countActiveOperatorModules,
  createEmptyOperatorPermissions,
  normalizeOperatorPermissions,
} from "@/utils/operatorPermissions";

export default function TeacherOperatorModal({
  isOpen,
  onClose,
  teacher = null,
  teachersList = [],
  onSaved,
}) {
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [isOperator, setIsOperator] = useState(true);
  const [permissions, setPermissions] = useState(createEmptyOperatorPermissions);
  const [saving, setSaving] = useState(false);

  const activeTeacher =
    teacher ||
    teachersList.find((t) => String(t._id) === String(selectedTeacherId)) ||
    null;

  useEffect(() => {
    if (!isOpen) return;
    if (teacher) {
      setSelectedTeacherId(teacher._id);
      setIsOperator(teacher.isOperator ?? true);
      setPermissions(normalizeOperatorPermissions(teacher.operatorPermissions));
    } else {
      setSelectedTeacherId("");
      setIsOperator(true);
      setPermissions(createEmptyOperatorPermissions());
    }
  }, [isOpen, teacher]);

  const handleSelectTeacher = (id) => {
    setSelectedTeacherId(id);
    const found = teachersList.find((t) => String(t._id) === String(id));
    if (found) {
      setIsOperator(found.isOperator ? true : true);
      setPermissions(normalizeOperatorPermissions(found.operatorPermissions));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!activeTeacher?._id) {
      toast.error("Please select a teacher first");
      return;
    }

    if (isOperator && countActiveOperatorModules(permissions) === 0) {
      toast.error("Please grant at least one module permission when enabling Operator access");
      return;
    }

    setSaving(true);
    try {
      const updated = await updateTeacherOperatorAccess(activeTeacher._id, {
        isOperator,
        operatorPermissions: permissions,
      });
      if (updated) {
        onSaved?.(updated);
        onClose();
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        teacher
          ? `Operator Access — ${teacher.name}`
          : "Assign Teacher as Operator"
      }
      subtitle="Allow a teacher to switch to the Operator Portal with selected admin module permissions"
      maxWidth="max-w-4xl"
    >
      <form onSubmit={handleSave} className="space-y-5">
        {!teacher && (
          <div className="space-y-1.5">
            <Label htmlFor="operator-teacher-select">Select Faculty Member *</Label>
            <Select
              value={selectedTeacherId}
              onValueChange={handleSelectTeacher}
            >
              <SelectTrigger id="operator-teacher-select" className="bg-white">
                <SelectValue placeholder="Choose a teacher to grant operator access" />
              </SelectTrigger>
              <SelectContent>
                {teachersList.map((t) => (
                  <SelectItem key={t._id} value={t._id}>
                    {t.name} ({t.username || t.email})
                    {t.isOperator ? " — Active Operator" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Dual Role Toggle */}
        <div className="flex items-center justify-between gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/70">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-red-50 text-red-700 border border-red-100 mt-0.5">
              {isOperator ? (
                <ShieldCheck className="h-5 w-5" />
              ) : (
                <Shield className="h-5 w-5" />
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">
                Enable Dual Teacher + Operator Access
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                When enabled, this teacher sees a portal switch in their Teacher Portal to open the Operator Portal with the permissions below.
              </p>
            </div>
          </div>
          <Switch
            checked={isOperator}
            onCheckedChange={setIsOperator}
            aria-label="Enable dual operator access"
          />
        </div>

        <PermissionsMatrixTable
          permissions={permissions}
          onChange={setPermissions}
          disabled={!isOperator}
        />

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            disabled={saving || !activeTeacher}
            className="gap-2"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {isOperator ? "Save Operator Access" : "Save & Revoke Operator Access"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
