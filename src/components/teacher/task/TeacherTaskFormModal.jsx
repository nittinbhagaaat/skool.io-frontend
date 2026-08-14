import React, { useState, useEffect } from "react";
import Modal from "@/components/common/Modal";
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
import { Progress } from "@/components/ui/progress";
import {
  Plus,
  Trash2,
  Save,
  BookMarked,
  List,
  Layers,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { createTask, updateTaskById } from "@/services/task.service";

export default function TeacherTaskFormModal({
  isOpen,
  onClose,
  editTask = null,
  type = "homework",
  classes = [],
  subjects = [],
  initialClass = "",
  onSuccess,
}) {
  const [loading, setLoading] = useState(false);
  const [selectedClass, setSelectedClass] = useState(initialClass || "");
  const [formData, setFormData] = useState({
    title: "",
    questions: [""],
    subject: "",
    dueDate: "",
  });

  useEffect(() => {
    if (isOpen) {
      if (editTask) {
        setSelectedClass(editTask.class?._id || editTask.class || initialClass || "");
        setFormData({
          title: editTask.title || "",
          questions: editTask.questions && editTask.questions.length > 0 ? editTask.questions : [""],
          subject: editTask.subject?._id || editTask.subject || "",
          dueDate: editTask.dueDate
            ? new Date(editTask.dueDate).toISOString().split("T")[0]
            : "",
        });
      } else {
        setSelectedClass(initialClass || "");
        setFormData({
          title: "",
          questions: [""],
          subject: "",
          dueDate: "",
        });
      }
    }
  }, [isOpen, editTask, initialClass]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addQuestion = () => {
    setFormData((prev) => ({
      ...prev,
      questions: [...prev.questions, ""],
    }));
  };

  const updateQuestion = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) => (i === index ? value : q)),
    }));
  };

  const removeQuestion = (index) => {
    if (formData.questions.length === 1) {
      toast.error("At least one question is required");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index),
    }));
  };

  const calculateProgress = () => {
    const required = [
      selectedClass,
      formData.subject,
      formData.title,
      formData.questions.some((q) => q.trim()),
      type === "assignment" ? formData.dueDate : "not_required",
    ];
    const completed = required.filter((item) => Boolean(item)).length;
    return Math.round((completed / required.length) * 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (!formData.subject) {
      toast.error("Please select a subject");
      return;
    }

    if (!formData.title) {
      toast.error("Please enter a title");
      return;
    }

    const validQuestions = formData.questions.filter((q) => q.trim() !== "");
    if (validQuestions.length === 0) {
      toast.error("Please add at least one question");
      return;
    }

    if (type === "assignment" && !formData.dueDate) {
      toast.error("Please select a due date for assignment");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        questions: validQuestions,
        type,
        class: selectedClass,
      };

      if (editTask) {
        await updateTaskById(editTask._id, payload);
        toast.success(
          `${type.charAt(0).toUpperCase() + type.slice(1)} updated successfully!`
        );
      } else {
        await createTask(payload);
        toast.success(
          `${type.charAt(0).toUpperCase() + type.slice(1)} created successfully!`
        );
      }

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error saving task:", error);
    } finally {
      setLoading(false);
    }
  };

  const isEditing = Boolean(editTask);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? `Edit ${type.charAt(0).toUpperCase() + type.slice(1)}` : `Create New ${type.charAt(0).toUpperCase() + type.slice(1)}`}
      maxWidth="max-w-3xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Subtitle / Instructions Card */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-blue-900 font-medium">
          <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
          <div>
            Fill in the target class, subject, title, and questions below to {isEditing ? "update" : "publish"} this {type} for students.
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-gray-700">
            <span>Form Completion</span>
            <span className="text-red-700">{calculateProgress()}%</span>
          </div>
          <Progress value={calculateProgress()} className="h-1.5 bg-gray-100" />
        </div>

        {/* Class & Subject Row */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="h-4 w-4 text-red-700" />
            Target Class & Subject
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Select Class */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Select Class <span className="text-red-700">*</span>
              </Label>
              <Select
                value={selectedClass}
                onValueChange={setSelectedClass}
              >
                <SelectTrigger className="h-9 text-xs border-gray-300">
                  <SelectValue placeholder="Choose a class" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {classes.map((cls) => (
                    <SelectItem key={cls._id} value={cls._id}>
                      <span className="font-medium text-xs">
                        {cls.className} {cls.section?.name ? `(${cls.section.name})` : ""}
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Select Subject */}
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Select Subject <span className="text-red-700">*</span>
              </Label>
              <Select
                value={formData.subject}
                onValueChange={(val) => handleInputChange("subject", val)}
              >
                <SelectTrigger className="h-9 text-xs border-gray-300">
                  <SelectValue placeholder="Choose a subject" />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {subjects.map((subj) => (
                    <SelectItem key={subj._id} value={subj._id}>
                      <span className="font-medium text-xs">{subj.subjectName}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Title & Details */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <BookMarked className="h-4 w-4 text-red-700" />
            {type.charAt(0).toUpperCase() + type.slice(1)} Details
          </h3>

          {/* Title Input */}
          <div className="space-y-1.5">
            <Label className="text-xs font-bold text-gray-800">
              Title <span className="text-red-700">*</span>
            </Label>
            <Input
              type="text"
              placeholder={`Enter ${type} title (e.g. Chapter 4 Exercises)`}
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              className="h-9 text-xs border-gray-300"
              required
            />
          </div>

          {/* Due Date (for assignments) */}
          {type === "assignment" && (
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Due Date <span className="text-red-700">*</span>
              </Label>
              <div className="relative">
                <Input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleInputChange("dueDate", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>
            </div>
          )}
        </div>

        {/* Questions Section */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
              <List className="h-4 w-4 text-red-700" />
              Questions ({formData.questions.length}) <span className="text-red-700">*</span>
            </h3>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={addQuestion}
              className="h-8 text-xs border-gray-300 font-semibold"
            >
              <Plus className="h-3.5 w-3.5 mr-1 text-red-700" />
              Add Question
            </Button>
          </div>

          <div className="space-y-3">
            {formData.questions.map((question, index) => (
              <div
                key={index}
                className="flex gap-2 items-start bg-gray-50 p-3 rounded-lg border border-gray-200"
              >
                <div className="shrink-0 w-7 h-7 bg-red-100 text-red-800 rounded-lg flex items-center justify-center text-xs font-bold mt-1">
                  {index + 1}
                </div>
                <Input
                  type="text"
                  placeholder={`Enter Question #${index + 1}`}
                  value={question}
                  onChange={(e) => updateQuestion(index, e.target.value)}
                  className="flex-1 h-9 text-xs border-gray-300 bg-white"
                />
                {formData.questions.length > 1 && (
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeQuestion(index)}
                    className="shrink-0 h-9 w-9 text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-200">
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
            disabled={loading}
            className="w-full sm:w-1/2 bg-red-700 hover:bg-red-800 text-white font-bold h-10 text-xs shadow-md transition-all"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                {isEditing ? "Updating..." : "Saving..."}
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-1.5" />
                {isEditing ? `Update ${type}` : `Create ${type}`}
              </>
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
