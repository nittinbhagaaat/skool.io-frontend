import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { AlertCircle, Bell, GraduationCap, Save, User, UserCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

const NoticeForm = ({
  notice = null,
  onClose,
  onSuccess,
  updateNotice,
  createNotice,
}) => {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    audience: "all",
  });

  const isEditing = !!notice;

  useEffect(() => {
    if (notice) {
      setFormData({
        title: notice.title || "",
        message: notice.message || "",
        audience: notice.audience || "all",
      });
    } else {
      setFormData({
        title: "",
        message: "",
        audience: "all",
      });
    }
  }, [notice]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.message.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEditing) {
        await updateNotice(notice._id, formData);
      } else {
        await createNotice(formData);
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error saving notice:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Title Field */}
        <div className="space-y-1.5">
          <Label htmlFor="title" className="text-xs font-bold text-gray-800">
            Notice Title <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <Bell className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              placeholder="Enter notice title"
              className="pl-9 h-9 text-xs border-gray-300"
              required
            />
          </div>
        </div>

        {/* Audience Field */}
        <div className="space-y-1.5">
          <Label htmlFor="audience" className="text-xs font-bold text-gray-800">
            Target Audience <span className="text-red-500">*</span>
          </Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
            <Select
              value={formData.audience}
              onValueChange={(value) => handleInputChange("audience", value)}
            >
              <SelectTrigger className="pl-9 h-9 text-xs border-gray-300">
                <SelectValue placeholder="Select target audience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  <div className="flex items-center gap-2 text-xs">
                    <Users className="h-3.5 w-3.5" />
                    <span>All</span>
                  </div>
                </SelectItem>
                <SelectItem value="teacher">
                  <div className="flex items-center gap-2 text-xs">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>Teachers Only</span>
                  </div>
                </SelectItem>
                <SelectItem value="student">
                  <div className="flex items-center gap-2 text-xs">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>Students Only</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Message Field */}
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="message" className="text-xs font-bold text-gray-800">
            Notice Message <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="message"
            value={formData.message}
            onChange={(e) => handleInputChange("message", e.target.value)}
            placeholder="Enter detailed notice message..."
            rows={4}
            className="text-xs border-gray-300 resize-none"
            required
          />
        </div>
      </div>

      {/* Form Guidelines */}
      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800">
        <div className="flex items-start gap-2">
          <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-bold">Target Audience Visibility:</p>
            <p className="mt-0.5">
              Notice will be published for{" "}
              <span className="font-bold">
                {formData.audience === "all"
                  ? "All Users (Teachers & Students)"
                  : formData.audience === "teacher"
                  ? "Teachers Only"
                  : "Students Only"}
              </span>
              .
            </p>
          </div>
        </div>
      </div>

      {/* MODAL FOOTER BUTTONS */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={
            isSubmitting || !formData.title.trim() || !formData.message.trim()
          }
          style={{ backgroundColor: primaryColor }}
          className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
        >
          {isSubmitting ? (
            "Saving..."
          ) : (
            <>
              <Save className="h-4 w-4 mr-1.5" />
              {isEditing ? "Update Notice" : "Create Notice"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default NoticeForm;
