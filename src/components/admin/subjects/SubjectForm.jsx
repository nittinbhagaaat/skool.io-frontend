/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BookOpen, User, Plus, Save, Edit, Users } from "lucide-react";
import { toast } from "sonner";
import { createSubject, updateSubjectById } from "@/services/subject.service";
import { getTeachersWithQuery } from "@/services/teacher.service";
import { getAllClasses } from "@/services/class.service";
import Modal from "@/components/common/Modal";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

function calcProgress(subject, selectedClasses) {
  const requiredFields = [
    subject?.subjectName,
    subject?.subjectCode,
    subject?.attendee,
  ];
  const completed = requiredFields.filter(
    (f) => f && f.toString().trim()
  ).length;
  const classesSelected = selectedClasses.length > 0 ? 1 : 0;
  const total = requiredFields.length + 1;
  return Math.round(((completed + classesSelected) / total) * 100);
}

export function SubjectForm({
  edit = false,
  subject = null,
  fetchSubjects = null,
}) {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [teachers, setTeachers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loadingData, setLoadingData] = useState(false);

  const [formData, setFormData] = useState({
    subjectName: "",
    subjectCode: "",
    description: "",
    attendee: "",
  });

  const [selectedClasses, setSelectedClasses] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetchTeachersAndClasses();
    }
  }, [isOpen]);

  const fetchTeachersAndClasses = async () => {
    try {
      setLoadingData(true);
      const [teachersData, classesData] = await Promise.all([
        getTeachersWithQuery(),
        getAllClasses(),
      ]);
      setTeachers(teachersData || []);
      setClasses(classesData || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    if (edit && subject?._id) {
      setFormData((prev) => {
        const newData = {
          subjectName: subject.subjectName || "",
          subjectCode: subject.subjectCode || "",
          description: subject.description || "",
          attendee: subject.attendee?._id || subject.attendee || "",
        };

        if (
          prev.subjectName === newData.subjectName &&
          prev.subjectCode === newData.subjectCode &&
          prev.description === newData.description &&
          prev.attendee === newData.attendee
        ) {
          return prev;
        }

        return newData;
      });

      setSelectedClasses((prev) => {
        const newClasses =
          subject.classes?.map((cls) =>
            typeof cls === "object" ? cls._id : cls
          ) || [];

        const prevSorted = [...prev].sort().join(",");
        const newSorted = [...newClasses].sort().join(",");

        if (prevSorted === newSorted) {
          return prev;
        }

        return newClasses;
      });
    } else if (!edit) {
      setFormData({
        subjectName: "",
        subjectCode: "",
        description: "",
        attendee: "",
      });
      setSelectedClasses([]);
    }
  }, [isOpen, edit, subject?._id]);

  const handleChange = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const toggleClass = useCallback((classId) => {
    setSelectedClasses((prev) => {
      if (prev.includes(classId)) {
        return prev.filter((id) => id !== classId);
      }
      return [...prev, classId];
    });
  }, []);

  const selectedTeacher = useMemo(
    () => teachers.find((t) => t._id === formData.attendee),
    [teachers, formData.attendee]
  );

  const handleReset = useCallback(() => {
    setFormData({
      subjectName: "",
      subjectCode: "",
      description: "",
      attendee: "",
    });
    setSelectedClasses([]);
    setIsOpen(false);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.subjectName || !formData.subjectCode || !formData.attendee) {
      return toast.error("Please fill in all required fields.");
    }

    if (selectedClasses.length === 0) {
      return toast.error("Please select at least one class.");
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        classes: selectedClasses,
      };

      if (edit) {
        let updatedSubject = await updateSubjectById(subject._id, payload);
        if (updatedSubject) {
          fetchSubjects();
        }
      } else {
        let createdSubject = await createSubject(payload);
        if (createdSubject) {
          fetchSubjects();
        }
      }
      handleReset();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {edit ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIsOpen(true)}
          className="border-blue-200 text-blue-600 hover:bg-blue-50 h-8 text-xs"
        >
          <Edit className="h-3.5 w-3.5 mr-1" /> Edit
        </Button>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          style={{ backgroundColor: primaryColor }}
          className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
        >
          <Plus className="h-4 w-4 stroke-[3]" /> Add Subject
        </Button>
      )}

      <Modal
        isOpen={isOpen}
        onClose={handleReset}
        title={edit ? "Edit Subject" : "Add New Subject"}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
              <span>Form Completion</span>
              <span>{calcProgress(formData, selectedClasses)}%</span>
            </div>
            <Progress value={calcProgress(formData, selectedClasses)} className="h-1.5 bg-gray-100" />
          </div>

          {loadingData ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-red-700"></div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Subject Name */}
                <div className="space-y-1.5">
                  <Label htmlFor="subjectName" className="text-xs font-bold text-gray-800">
                    Subject Name <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <Input
                      id="subjectName"
                      value={formData.subjectName}
                      onChange={(e) => handleChange("subjectName", e.target.value)}
                      placeholder="e.g., Mathematics"
                      className="pl-9 h-9 text-xs border-gray-300"
                      required
                    />
                  </div>
                </div>

                {/* Subject Code */}
                <div className="space-y-1.5">
                  <Label htmlFor="subjectCode" className="text-xs font-bold text-gray-800">
                    Subject Code <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <Input
                      id="subjectCode"
                      value={formData.subjectCode}
                      onChange={(e) => handleChange("subjectCode", e.target.value.toUpperCase())}
                      placeholder="e.g., MATH101"
                      className="pl-9 h-9 text-xs border-gray-300"
                      required
                    />
                  </div>
                </div>

                {/* Subject Teacher */}
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="attendee" className="text-xs font-bold text-gray-800">
                    Subject Teacher <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
                    <Select
                      value={formData.attendee}
                      onValueChange={(val) => handleChange("attendee", val)}
                      required
                    >
                      <SelectTrigger className="pl-9 h-9 text-xs border-gray-300">
                        <SelectValue placeholder="Select a teacher" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {teachers.length === 0 ? (
                          <div className="p-3 text-xs text-gray-500 text-center">
                            No teachers available
                          </div>
                        ) : (
                          teachers.map((teacher) => (
                            <SelectItem key={teacher._id} value={teacher._id}>
                              <span className="font-medium text-xs">{teacher.name}</span> ({teacher.email})
                            </SelectItem>
                          ))
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Class Selection */}
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Assign to Classes <span className="text-red-500">*</span>
                </Label>
                <div className="border border-gray-200 rounded-xl bg-gray-50 p-2 max-h-44 overflow-y-auto">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {classes.map((classItem) => {
                      const isSelected = selectedClasses.includes(classItem._id);
                      return (
                        <label
                          key={classItem._id}
                          className={`flex items-center gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                            isSelected
                              ? "bg-red-50 border-red-300 font-bold text-red-900"
                              : "bg-white border-gray-200 text-gray-700 hover:bg-gray-100"
                          }`}
                        >
                          <Checkbox
                            checked={isSelected}
                            onCheckedChange={() => toggleClass(classItem._id)}
                          />
                          <span>{classItem.className}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <Label htmlFor="description" className="text-xs font-bold text-gray-800">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={3}
                  placeholder="Optional description..."
                  className="text-xs border-gray-300 resize-none"
                />
              </div>
            </div>
          )}

          {/* MODAL FOOTER BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="secondary"
              onClick={handleReset}
              className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                loading ||
                loadingData ||
                !formData.subjectName.trim() ||
                !formData.subjectCode.trim() ||
                !formData.attendee ||
                selectedClasses.length === 0
              }
              style={{ backgroundColor: primaryColor }}
              className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
            >
              {loading ? (
                "Saving..."
              ) : (
                <>
                  <Save className="h-4 w-4 mr-1.5" />
                  {edit ? "Update Subject" : "Create Subject"}
                </>
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
