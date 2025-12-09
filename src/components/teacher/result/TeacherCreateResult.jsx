/* eslint-disable no-unused-vars */
// pages/teacher/result/TeacherCreateResult.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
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
import { ArrowLeft, FileText, Trash2, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import { getAllExaminations } from "@/services/examination.service";
import { getSubjectsByClass } from "@/services/subject.service";
import { getStudentsByClass } from "@/services/student.service";
import { createResult } from "@/services/result.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";

const initialForm = { classId: "", studentId: "", examId: "" };

export default function TeacherCreateResult() {
  const [classes, setClasses] = useState([]);
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [subjectsLoading, setSubjectsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [selectedSubjectToAdd, setSelectedSubjectToAdd] = useState("");

  const navigate = useNavigate();

  // Fetch teacher's attended classes and exams
  useEffect(() => {
    async function fetchInitialData() {
      setLoading(true);
      try {
        const [cls, exs] = await Promise.all([
          getAttendeeClasses(),
          getAllExaminations(),
        ]);
        setClasses(cls || []);
        setExams(exs || []);
      } finally {
        setLoading(false);
      }
    }
    fetchInitialData();
  }, []);

  // When class changes, fetch students and subjects
  useEffect(() => {
    async function fetchClassData() {
      setForm((f) => ({ ...f, studentId: "", examId: "" }));
      setEntries([]);
      setStudents([]);
      setSubjects([]);
      setShowAddSubject(false);
      setSelectedSubjectToAdd("");
      
      if (form.classId) {
        setStudentsLoading(true);
        setSubjectsLoading(true);
        try {
          const [studs, subs] = await Promise.all([
            getStudentsByClass(form.classId),
            getSubjectsByClass(form.classId),
          ]);
          setStudents(studs || []);
          setSubjects(subs || []);
        } catch {
          setStudents([]);
          setSubjects([]);
        } finally {
          setStudentsLoading(false);
          setSubjectsLoading(false);
        }
      }
    }
    fetchClassData();
  }, [form.classId]);

  // When all three selections are done, initialize entries array per subject
  useEffect(() => {
    if (form.classId && form.studentId && form.examId && subjects.length > 0) {
      setEntries(
        subjects.map((sub) => ({
          classId: form.classId,
          studentId: form.studentId,
          examId: form.examId,
          subjectId: sub._id,
          minMarks: "",
          maxMarks: "",
          obtainedMarks: "",
          grade: "",
          subjectName: sub.subjectName,
        }))
      );
    } else {
      setEntries([]);
    }
  }, [form.classId, form.studentId, form.examId, subjects]);

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEntryChange = (idx, field, value) => {
    setEntries((arr) =>
      arr.map((entry, i) => (i === idx ? { ...entry, [field]: value } : entry))
    );
  };

  // ✅ Get available subjects (not in current entries)
  const getAvailableSubjects = () => {
    const currentSubjectIds = new Set(entries.map((e) => e.subjectId));
    return subjects.filter((sub) => !currentSubjectIds.has(sub._id));
  };

  // ✅ Add new subject
  const handleAddSubject = () => {
    if (!selectedSubjectToAdd) {
      toast.error("Please select a subject to add");
      return;
    }

    const selectedSubject = subjects.find((s) => s._id === selectedSubjectToAdd);

    if (!selectedSubject) {
      toast.error("Subject not found");
      return;
    }

    // Check if subject already exists
    const alreadyExists = entries.some((e) => e.subjectId === selectedSubject._id);

    if (alreadyExists) {
      toast.error(`${selectedSubject.subjectName} is already in the list`);
      return;
    }

    // Add new entry
    const newEntry = {
      classId: form.classId,
      studentId: form.studentId,
      examId: form.examId,
      subjectId: selectedSubject._id,
      minMarks: "",
      maxMarks: "",
      obtainedMarks: "",
      grade: "",
      subjectName: selectedSubject.subjectName,
    };

    setEntries((prev) => [...prev, newEntry]);
    setSelectedSubjectToAdd("");
    setShowAddSubject(false);
    toast.success(`${selectedSubject.subjectName} added. Enter marks and save.`);
  };

  // ✅ Delete subject from entries
  const handleDeleteSubject = (idx, subjectName) => {
    if (!confirm(`Are you sure you want to remove ${subjectName}?`)) {
      return;
    }

    setEntries((prev) => prev.filter((_, i) => i !== idx));
    toast.success(`${subjectName} removed from the list`);
  };

  // ✅ Validate entries before submission
  const validateEntries = () => {
    const errors = [];

    if (entries.length === 0) {
      errors.push("At least one subject is required");
      return errors;
    }

    entries.forEach((entry, idx) => {
      const subjectName = entry.subjectName || `Subject ${idx + 1}`;

      // Check if all required fields are filled
      if (!entry.minMarks || entry.minMarks === "") {
        errors.push(`${subjectName}: Min Marks is required`);
      }
      if (!entry.maxMarks || entry.maxMarks === "") {
        errors.push(`${subjectName}: Max Marks is required`);
      }
      if (!entry.obtainedMarks || entry.obtainedMarks === "") {
        errors.push(`${subjectName}: Obtained Marks is required`);
      }
      if (!entry.grade || entry.grade.trim() === "") {
        errors.push(`${subjectName}: Grade is required`);
      }

      // Validate marks logic
      const min = parseFloat(entry.minMarks);
      const max = parseFloat(entry.maxMarks);
      const obtained = parseFloat(entry.obtainedMarks);

      if (!isNaN(min) && !isNaN(max) && min > max) {
        errors.push(`${subjectName}: Min Marks cannot be greater than Max Marks`);
      }

      if (!isNaN(obtained) && !isNaN(max) && obtained > max) {
        errors.push(`${subjectName}: Obtained Marks cannot be greater than Max Marks`);
      }

      if (!isNaN(obtained) && !isNaN(min) && obtained < min) {
        errors.push(`${subjectName}: Obtained Marks cannot be less than Min Marks`);
      }
    });

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.classId || !form.studentId || !form.examId) {
      toast.error("Select class, student, and exam");
      return;
    }

    // Validate entries
    const validationErrors = validateEntries();
    
    if (validationErrors.length > 0) {
      toast.error("Please fix the following errors:");
      validationErrors.forEach((error) => {
        toast.error(error, { duration: 4000 });
      });
      return;
    }

    try {
      setSubmitting(true);

      // Send as an array of promises for individual entries
      const createPromises = entries.map(({ subjectName, ...entry }) =>
        createResult(entry)
      );

      await Promise.all(createPromises);

      toast.success("All subject results submitted successfully!");
      setEntries([]);
      setSubjects([]);
      setForm(initialForm);
      setStudents([]);
      setShowAddSubject(false);
      setSelectedSubjectToAdd("");
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("Failed to submit results");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const availableSubjects = getAvailableSubjects();
  const canAddSubjects = form.classId && form.studentId && form.examId;

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="border-gray-200 px-6 py-6">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className=" bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Create Student Results
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Create results for classes you attend
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* No Classes Warning */}
        {!loading && classes.length === 0 && (
          <Card className="bg-amber-50 border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <FileText className="h-6 w-6 text-amber-600" />
                <div>
                  <p className="font-semibold text-amber-900">
                    No Classes Available
                  </p>
                  <p className="text-sm text-amber-700">
                    You are not assigned as an attendee to any class. Please
                    contact the administrator.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Entry Form */}
        {classes.length > 0 && (
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Selections */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Class */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Class <span className="text-red-700">*</span>
                    </Label>
                    <Select
                      value={form.classId}
                      onValueChange={(v) => handleFormChange("classId", v)}
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem key={cls._id} value={cls._id}>
                            {cls.className}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Student */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Student <span className="text-red-700">*</span>
                    </Label>
                    <Select
                      value={form.studentId}
                      onValueChange={(v) => handleFormChange("studentId", v)}
                      disabled={!form.classId || studentsLoading}
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue
                          placeholder={
                            !form.classId
                              ? "Select class first"
                              : studentsLoading
                              ? "Loading..."
                              : "Select student"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {students.length > 0 ? (
                          students.map((stu) => (
                            <SelectItem key={stu._id} value={stu._id}>
                              {stu.name}
                            </SelectItem>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-muted-foreground">
                            No students available
                          </div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Exam */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Exam <span className="text-red-700">*</span>
                    </Label>
                    <Select
                      value={form.examId}
                      onValueChange={(v) => handleFormChange("examId", v)}
                      disabled={!form.classId}
                    >
                      <SelectTrigger className="h-10">
                        <SelectValue
                          placeholder={
                            !form.classId
                              ? "Select class first"
                              : "Select exam"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {exams.length > 0 ? (
                          exams.map((exam) => (
                            <SelectItem key={exam._id} value={exam._id}>
                              {exam.name}
                            </SelectItem>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-muted-foreground">
                            No exams available
                          </div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Subjects Table */}
                {canAddSubjects && (
                  <>
                    {/* Add Subject Button */}
                    {availableSubjects.length > 0 && (
                      <div className="mb-4">
                        {!showAddSubject ? (
                          <Button
                            type="button"
                            onClick={() => setShowAddSubject(true)}
                            variant="outline"
                            className="border-green-500 text-green-600 hover:bg-green-50"
                          >
                            <Plus className="h-4 w-4 " />
                            Add Subject
                          </Button>
                        ) : (
                          <div className="flex gap-2 items-end">
                            <div className="flex-1 max-w-xs">
                              <Label className="text-sm font-medium mb-2 block">
                                Select Subject to Add
                              </Label>
                              <Select
                                value={selectedSubjectToAdd}
                                onValueChange={setSelectedSubjectToAdd}
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Choose subject" />
                                </SelectTrigger>
                                <SelectContent>
                                  {availableSubjects.map((sub) => (
                                    <SelectItem key={sub._id} value={sub._id}>
                                      {sub.subjectName}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <Button
                              type="button"
                              onClick={handleAddSubject}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <Plus className="h-4 w-4 " />
                              Add
                            </Button>
                            <Button
                              type="button"
                              onClick={() => {
                                setShowAddSubject(false);
                                setSelectedSubjectToAdd("");
                              }}
                              variant="outline"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Info when all subjects added */}
                    {availableSubjects.length === 0 && entries.length > 0 && (
                      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                        <p className="text-sm text-blue-800">
                          ℹ️ All subjects for this class have been added.
                        </p>
                      </div>
                    )}
                  </>
                )}

                {entries.length > 0 ? (
                  <div className="overflow-x-auto mt-6">
                    <Table className="border border-gray-200">
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead className="border px-4 py-3 font-semibold">
                            Subject
                          </TableHead>
                          <TableHead className="border px-4 py-3 font-semibold">
                            Min Marks
                          </TableHead>
                          <TableHead className="border px-4 py-3 font-semibold">
                            Max Marks
                          </TableHead>
                          <TableHead className="border px-4 py-3 font-semibold">
                            Obtained Marks
                          </TableHead>
                          <TableHead className="border px-4 py-3 font-semibold">
                            Grade
                          </TableHead>
                          <TableHead className="border px-4 py-3 font-semibold text-center">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {entries.map((entry, idx) => (
                          <TableRow key={entry.subjectId}>
                            <TableCell className="border px-4 py-3 font-medium">
                              {entry.subjectName}
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                type="number"
                                value={entry.minMarks}
                                onChange={(e) =>
                                  handleEntryChange(
                                    idx,
                                    "minMarks",
                                    e.target.value
                                  )
                                }
                                placeholder="0"
                                min="0"
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                type="number"
                                value={entry.maxMarks}
                                onChange={(e) =>
                                  handleEntryChange(
                                    idx,
                                    "maxMarks",
                                    e.target.value
                                  )
                                }
                                placeholder="100"
                                min="0"
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                type="number"
                                value={entry.obtainedMarks}
                                onChange={(e) =>
                                  handleEntryChange(
                                    idx,
                                    "obtainedMarks",
                                    e.target.value
                                  )
                                }
                                placeholder="0"
                                min="0"
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                value={entry.grade}
                                maxLength={2}
                                onChange={(e) =>
                                  handleEntryChange(
                                    idx,
                                    "grade",
                                    e.target.value.toUpperCase()
                                  )
                                }
                                placeholder="A+"
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2 text-center">
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() =>
                                  handleDeleteSubject(idx, entry.subjectName)
                                }
                                className="h-8"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <div className="mt-6 flex justify-end">
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="bg-red-700 hover:bg-red-800 px-8"
                      >
                        {submitting ? "Submitting..." : "Save All Results"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  canAddSubjects &&
                  !subjectsLoading && (
                    <div className="text-center py-12 text-gray-500 border-t mt-6">
                      <FileText className="h-16 w-16 text-gray-300 mx-auto mb-3" />
                      <p className="font-medium">No subjects added yet</p>
                      <p className="text-sm mt-1">
                        {availableSubjects.length > 0
                          ? "Click 'Add Subject' button above to add subjects"
                          : "This class has no subjects assigned"}
                      </p>
                    </div>
                  )
                )}
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
