// pages/teacher/result/TeacherViewResult.jsx

/* eslint-disable react-hooks/exhaustive-deps */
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
import { ArrowLeft, FileText, Edit2, Save, X, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import { getAttendeeClasses } from "@/services/class.service";
import { getAllExaminations } from "@/services/examination.service";
import { getStudentsByClass } from "@/services/student.service";
import { getSubjectsByClass } from "@/services/subject.service";
import {
  getStudentResult,
  updateResult,
  deleteResult,
  createResult,
} from "@/services/result.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function TeacherViewResult() {
  const [classes, setClasses] = useState([]);
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [allSubjects, setAllSubjects] = useState([]);
  const [form, setForm] = useState({ classId: "", examId: "", studentId: "" });

  const [results, setResults] = useState([]);
  const [editData, setEditData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [fetchingResult, setFetchingResult] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);
  const [selectedSubjectToAdd, setSelectedSubjectToAdd] = useState("");

  const navigate = useNavigate();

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

  useEffect(() => {
    setStudents([]);
    setAllSubjects([]);
    setForm((f) => ({ ...f, studentId: "" }));
    if (!form.classId) return;
    
    setStudentsLoading(true);
    Promise.all([
      getStudentsByClass(form.classId),
      getSubjectsByClass(form.classId),
    ])
      .then(([studs, subs]) => {
        setStudents(studs || []);
        setAllSubjects(subs || []);
      })
      .catch(() => {
        setStudents([]);
        setAllSubjects([]);
      })
      .finally(() => setStudentsLoading(false));
  }, [form.classId]);

  useEffect(() => {
    setResults([]);
    setEditData([]);
    setEditing(false);
    setShowAddSubject(false);
    if (!(form.classId && form.examId && form.studentId)) return;
    
    setFetchingResult(true);
    getStudentResult(form)
      .then((data) => {
        setResults(Array.isArray(data) ? data : []);
        setEditData(Array.isArray(data) ? data.map((obj) => ({ ...obj })) : []);
      })
      .catch(() => {
        setResults([]);
        setEditData([]);
        toast.error("No result found for selected student.");
      })
      .finally(() => setFetchingResult(false));
  }, [form.classId, form.examId, form.studentId]);

  const handleEdit = () => setEditing(true);

  const handleMarkChange = (idx, field, value) => {
    setEditData((arr) =>
      arr.map((entry, i) => (i === idx ? { ...entry, [field]: value } : entry))
    );
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCancelEdit = () => {
    setEditData(results.map((obj) => ({ ...obj })));
    setEditing(false);
    setShowAddSubject(false);
    setSelectedSubjectToAdd("");
  };

  // ✅ FIXED: Get available subjects (not in current results OR editData)
  const getAvailableSubjects = () => {
    // Get subject IDs from editData (includes newly added subjects)
    const currentSubjectIds = new Set(
      editData.map((r) => r.subject?._id || r.subjectId)
    );
    
    // Filter out subjects that are already in editData
    return allSubjects.filter((sub) => !currentSubjectIds.has(sub._id));
  };

  // ✅ FIXED: Validate all fields before adding subject
  const handleAddSubject = async () => {
    if (!selectedSubjectToAdd) {
      toast.error("Please select a subject to add");
      return;
    }

    const selectedSubject = allSubjects.find(
      (s) => s._id === selectedSubjectToAdd
    );

    if (!selectedSubject) {
      toast.error("Subject not found");
      return;
    }

    // ✅ CHECK: Prevent duplicate subjects in editData
    const alreadyExists = editData.some(
      (entry) =>
        (entry.subject?._id || entry.subjectId) === selectedSubject._id
    );

    if (alreadyExists) {
      toast.error(`${selectedSubject.subjectName} is already in the list`);
      return;
    }

    // Add new empty entry to editData
    const newEntry = {
      _id: null,
      classId: form.classId,
      studentId: form.studentId,
      examId: form.examId,
      subjectId: selectedSubject._id,
      subject: selectedSubject,
      minMarks: "",
      maxMarks: "",
      obtainedMarks: "",
      grade: "",
      isNew: true,
    };

    setEditData((prev) => [...prev, newEntry]);
    setSelectedSubjectToAdd("");
    setShowAddSubject(false);
    toast.success(`${selectedSubject.subjectName} added. Enter marks and save.`);
  };

  // ✅ DELETE: Remove subject from editData (and backend if exists)
  const handleDeleteSubject = async (entry, idx, subjectName) => {
    if (!confirm(`Are you sure you want to delete result for ${subjectName}?`)) {
      return;
    }

    // If it has an _id, delete from backend
    if (entry._id) {
      try {
        await deleteResult(entry._id);
        toast.success("Subject result deleted successfully");
      } catch (error) {
        console.log(error)
        toast.error("Failed to delete subject result");
        return;
      }
    }

    // Remove from editData
    setEditData((prev) => prev.filter((_, i) => i !== idx));
    
    // Also remove from results if it exists there
    if (entry._id) {
      setResults((prev) => prev.filter((r) => r._id !== entry._id));
    }
  };

  // ✅ FIXED: Validate before saving
  const validateResults = () => {
    const errors = [];

    editData.forEach((entry, idx) => {
      const subjectName = entry.subjectName || entry.subject?.subjectName || `Subject ${idx + 1}`;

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

  // ✅ FIXED: Save with validation
  const handleSaveWithNew = async () => {
    // Validate before saving
    const validationErrors = validateResults();
    
    if (validationErrors.length > 0) {
      toast.error("Please fix the following errors:");
      validationErrors.forEach((error) => {
        toast.error(error, { duration: 4000 });
      });
      return;
    }

    setSaving(true);
    try {
      const updatePromises = [];
      const createPromises = [];

      editData.forEach((entry) => {
        if (entry.isNew || !entry._id) {
          // Create new result
          createPromises.push(
            createResult({
              classId: form.classId,
              studentId: form.studentId,
              examId: form.examId,
              subjectId: entry.subject?._id || entry.subjectId,
              minMarks: entry.minMarks,
              maxMarks: entry.maxMarks,
              obtainedMarks: entry.obtainedMarks,
              grade: entry.grade,
            })
          );
        } else {
          // Update existing result
          const {
            _id,
            class: classId,
            subject,
            examination,
            student,
            minMarks,
            maxMarks,
            obtainedMarks,
            grade,
          } = entry;
          updatePromises.push(
            updateResult(_id, {
              classId: classId || form.classId,
              subjectId: subject?._id || subject || entry.subjectId,
              examId: examination?._id || examination || entry.examId,
              studentId: student?._id || student || form.studentId,
              minMarks,
              maxMarks,
              obtainedMarks,
              grade,
            })
          );
        }
      });

      await Promise.all([...updatePromises, ...createPromises]);

      // Refetch results
      const freshData = await getStudentResult(form);
      setResults(Array.isArray(freshData) ? freshData : []);
      setEditData(Array.isArray(freshData) ? freshData.map((obj) => ({ ...obj })) : []);
      
      setEditing(false);
      setShowAddSubject(false);
      setSelectedSubjectToAdd("");
      toast.success("Results saved successfully!");
    } catch (error) {
      console.error("Save error:", error);
      toast.error("Failed to save results");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const availableSubjects = getAvailableSubjects();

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
                    View & Edit Results
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    View, edit, add, and delete student results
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

        {/* Filter Form */}
        {classes.length > 0 && (
          <Card className="shadow-sm">
            <CardContent className="p-6">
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
                          !form.classId ? "Select class first" : "Select exam"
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
              </div>

              {/* Results Table */}
              {fetchingResult ? (
                <div className="text-center text-gray-400 py-12 mt-6">
                  <LoadingComponent />
                  <p className="mt-4">Loading results...</p>
                </div>
              ) : results.length > 0 || editData.length > 0 ? (
                <div className="mt-6">
                  {/* Add Subject Button */}
                  {editing && availableSubjects.length > 0 && (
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

                  {/* Info message when all subjects are added */}
                  {editing && availableSubjects.length === 0 && (
                    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
                      <p className="text-sm text-blue-800">
                        ℹ️ All subjects for this class have been added.
                      </p>
                    </div>
                  )}

                  <div className="overflow-x-auto">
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
                          {editing && (
                            <TableHead className="border px-4 py-3 font-semibold text-center">
                              Actions
                            </TableHead>
                          )}
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {(editing ? editData : results).map((entry, idx) => (
                          <TableRow 
                            key={entry._id || `new-${idx}`}
                            className={entry.isNew ? "bg-green-50" : ""}
                          >
                            <TableCell className="border px-4 py-3 font-medium">
                              {entry.subjectName ||
                                entry.subject?.subjectName ||
                                "N/A"}
                              {entry.isNew && (
                                <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                                  NEW
                                </span>
                              )}
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                type="number"
                                value={entry.minMarks}
                                disabled={!editing}
                                onChange={(e) =>
                                  handleMarkChange(
                                    idx,
                                    "minMarks",
                                    e.target.value
                                  )
                                }
                                placeholder="0"
                                className={!editing ? "bg-gray-50" : ""}
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                type="number"
                                value={entry.maxMarks}
                                disabled={!editing}
                                onChange={(e) =>
                                  handleMarkChange(
                                    idx,
                                    "maxMarks",
                                    e.target.value
                                  )
                                }
                                placeholder="100"
                                className={!editing ? "bg-gray-50" : ""}
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                type="number"
                                value={entry.obtainedMarks}
                                disabled={!editing}
                                onChange={(e) =>
                                  handleMarkChange(
                                    idx,
                                    "obtainedMarks",
                                    e.target.value
                                  )
                                }
                                placeholder="0"
                                className={!editing ? "bg-gray-50" : ""}
                                required
                              />
                            </TableCell>
                            <TableCell className="border px-4 py-2">
                              <Input
                                value={entry.grade}
                                maxLength={2}
                                disabled={!editing}
                                onChange={(e) =>
                                  handleMarkChange(
                                    idx,
                                    "grade",
                                    e.target.value.toUpperCase()
                                  )
                                }
                                placeholder="A+"
                                className={!editing ? "bg-gray-50" : ""}
                                required
                              />
                            </TableCell>
                            {editing && (
                              <TableCell className="border px-4 py-2 text-center">
                                <Button
                                  type="button"
                                  variant="destructive"
                                  size="sm"
                                  onClick={() =>
                                    handleDeleteSubject(
                                      entry,
                                      idx,
                                      entry.subjectName ||
                                        entry.subject?.subjectName ||
                                        "this subject"
                                    )
                                  }
                                  className="h-8"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            )}
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  <div className="flex gap-3 justify-end mt-6">
                    {!editing ? (
                      <Button
                        onClick={handleEdit}
                        className="bg-red-700 hover:bg-red-800"
                      >
                        <Edit2 className="h-4 w-4 " />
                        Edit Results
                      </Button>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          onClick={handleCancelEdit}
                          disabled={saving}
                          className="border-gray-300"
                        >
                          <X className="h-4 w-4 " />
                          Cancel
                        </Button>
                        <Button
                          onClick={handleSaveWithNew}
                          disabled={saving}
                          className="bg-red-700 hover:bg-red-800"
                        >
                          <Save className="h-4 w-4 " />
                          {saving ? "Saving..." : "Save Changes"}
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                form.classId &&
                form.examId &&
                form.studentId && (
                  <div className="text-center py-12 text-gray-500 mt-6 border-t">
                    <FileText className="h-16 w-16 text-gray-300 mx-auto mb-3" />
                    <p className="font-medium">No results found</p>
                    <p className="text-sm mt-1">
                      No results exist for this selection.
                    </p>
                  </div>
                )
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
