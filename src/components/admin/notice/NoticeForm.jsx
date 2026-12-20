import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  AlertCircle,
  Bell,
  Pin,
  Save,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { NOTICE_CATEGORIES, NOTICE_PRIORITIES } from "@/utils/noticeMeta";

const INITIAL_FORM = {
  title: "",
  message: "",
  audience: "all",
  category: "general",
  priority: "normal",
  expiresAt: "",
  isPinned: false,
};

const NoticeForm = ({
  notice = null,
  onClose,
  onSuccess,
  updateNotice,
  createNotice,
}) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);

  const isEditing = Boolean(notice);

  useEffect(() => {
    if (notice) {
      setFormData({
        title: notice.title || "",
        message: notice.message || notice.description || "",
        audience: notice.audience || "all",
        category: notice.category || "general",
        priority: notice.priority || "normal",
        expiresAt: notice.expiresAt
          ? new Date(notice.expiresAt).toISOString().slice(0, 10)
          : "",
        isPinned: Boolean(notice.isPinned),
      });
    } else {
      setFormData(INITIAL_FORM);
    }
  }, [notice]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.message.trim()) {
      toast.error("Please fill in title and message");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        title: formData.title.trim(),
        message: formData.message.trim(),
        expiresAt: formData.expiresAt || null,
      };

      if (isEditing) {
        await updateNotice(notice._id, payload);
      } else {
        await createNotice(payload);
      }

      onSuccess?.();
      onClose?.();
    } catch (error) {
      console.error("Error saving notice:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="notice-title" className="text-xs font-semibold text-gray-800">
            Notice Title <span className="text-[var(--color-primary)]">*</span>
          </Label>
          <div className="relative">
            <Bell className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <Input
              id="notice-title"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="e.g. Winter Break Schedule & Exam Guidelines"
              className="pl-9 h-9 text-sm border-gray-300"
              required
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-800">
            Target Audience <span className="text-[var(--color-primary)]">*</span>
          </Label>
          <Select
            value={formData.audience}
            onValueChange={(value) => handleInputChange("audience", value)}
          >
            <SelectTrigger className="h-9 text-xs border-gray-300">
              <SelectValue placeholder="Select audience" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Users (Teachers & Students)</SelectItem>
              <SelectItem value="teacher">Teachers Only</SelectItem>
              <SelectItem value="student">Students Only</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-800">
            Category
          </Label>
          <Select
            value={formData.category}
            onValueChange={(value) => handleInputChange("category", value)}
          >
            <SelectTrigger className="h-9 text-xs border-gray-300">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {NOTICE_CATEGORIES.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-gray-800">
            Priority
          </Label>
          <Select
            value={formData.priority}
            onValueChange={(value) => handleInputChange("priority", value)}
          >
            <SelectTrigger className="h-9 text-xs border-gray-300">
              <SelectValue placeholder="Select priority" />
            </SelectTrigger>
            <SelectContent>
              {NOTICE_PRIORITIES.map((pri) => (
                <SelectItem key={pri.value} value={pri.value}>
                  {pri.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="notice-expiry" className="text-xs font-semibold text-gray-800">
            Expires On (Optional)
          </Label>
          <Input
            id="notice-expiry"
            type="date"
            value={formData.expiresAt}
            onChange={(e) => handleInputChange("expiresAt", e.target.value)}
            className="h-9 text-xs border-gray-300"
          />
        </div>

        <div className="sm:col-span-2 flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-xs">
            <Pin className="h-4 w-4 text-[var(--color-primary)]" />
            <div>
              <p className="font-semibold text-gray-800">Pin Notice to Top</p>
              <p className="text-gray-500">
                Keep this notice highlighted at the top of notice boards.
              </p>
            </div>
          </div>
          <Switch
            checked={formData.isPinned}
            onCheckedChange={(checked) => handleInputChange("isPinned", checked)}
            aria-label="Pin notice to top"
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="notice-message" className="text-xs font-semibold text-gray-800">
            Notice Message <span className="text-[var(--color-primary)]">*</span>
          </Label>
          <Textarea
            id="notice-message"
            value={formData.message}
            onChange={(e) => handleInputChange("message", e.target.value)}
            placeholder="Write clear instructions or announcement details..."
            rows={4}
            className="text-sm border-gray-300 resize-none"
            required
          />
        </div>
      </div>

      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800 flex items-start gap-2">
        <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
        <p>
          Visibility:{" "}
          <strong>
            {formData.audience === "all"
              ? "All Users (Teachers & Students)"
              : formData.audience === "teacher"
              ? "Teachers Only"
              : "Students Only"}
          </strong>
          {formData.expiresAt
            ? ` · Auto-hides from feeds after ${formData.expiresAt}`
            : ""}
          .
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-end gap-2.5 pt-3 border-t border-gray-100">
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={
            isSubmitting || !formData.title.trim() || !formData.message.trim()
          }
          className="w-full sm:w-auto"
        >
          <Save className="h-4 w-4" />
          {isSubmitting
            ? "Saving..."
            : isEditing
            ? "Update Notice"
            : "Publish Notice"}
        </Button>
      </div>
    </form>
  );
};

export default NoticeForm;
