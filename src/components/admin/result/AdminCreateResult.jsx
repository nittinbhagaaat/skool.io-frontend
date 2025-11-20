/* eslint-disable no-unused-vars */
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
import { ArrowLeft, FileText } from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { getAllExaminations } from "@/services/examination.service";
import { getSubjectsByClass } from "@/services/subject.service";
import { getStudentsByClass } from "@/services/student.service";
import { createResult } from "@/services/result.service"; // Must accept an array of those objects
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

export default function AdminSubjectResults() {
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

  const navigate = useNavigate();

  // Fetch class/exam on load
  useEffect(() => {
    async function fetchInitialData() {
      setLoading(true);
      try {
        const [cls, exs] = await Promise.all([
          getAllClasses(),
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.classId || !form.studentId || !form.examId) {
      toast.error("Select class, student, and exam");
      return;
    }
    if (
      entries.length === 0 ||
      entries.some(
        (e) => !e.minMarks || !e.maxMarks || !e.obtainedMarks || !e.grade
      )
    ) {
      toast.error("All fields in the table are required");
      return;
    }
    try {
      setSubmitting(true);

      // Send as an array of promises for individual entries
      const createPromises = entries.map(({ subjectName, ...entry }) =>
        createResult(entry)
      );

      await Promise.all(createPromises);

      toast.success("All subject entries submitted!");
      setEntries([]);
      setSubjects([]);
      setForm(initialForm);
      setStudents([]);
    } catch {
      toast.error("Failed to submit entries");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex flex-col items-center justify-between sm:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Create Results
                  </h1>
                  <p className="text-xs text-gray-600 mt-1">
                    Create student results
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        {/* Entry Form */}
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Selections */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Class */}
                <div className="space-y-2">
                  <Label>Class *</Label>
                  <Select
                    value={form.classId}
                    onValueChange={(v) => handleFormChange("classId", v)}
                  >
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      {classes.length > 0 ? (
                        classes.map((cls) => (
                          <SelectItem key={cls._id} value={cls._id}>
                            {cls.className}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-sm text-muted-foreground">
                          No classes available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                </div>
                {/* Student */}
                <div className="space-y-2">
                  <Label>Student *</Label>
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
                  <Label>Exam *</Label>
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
              </div>
              {/* Subjects grid */}
              {entries.length > 0 ? (
                <div className="overflow-x-auto mt-4">
                  <Table className="min-w-full table-fixed border border-gray-200">
                    <TableHeader>
                      <TableRow className="bg-gray-100">
                        <TableHead className="border px-4 py-2">
                          Subject
                        </TableHead>
                        <TableHead className="border px-4 py-2">
                          Min Marks
                        </TableHead>
                        <TableHead className="border px-4 py-2">
                          Max Marks
                        </TableHead>
                        <TableHead className="border px-4 py-2">
                          Obtained
                        </TableHead>
                        <TableHead className="border px-4 py-2">
                          Grade
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {entries.map((entry, idx) => (
                        <TableRow key={entry.subjectId}>
                          <TableCell className="border px-4 py-2">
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
                              required
                            />
                          </TableCell>
                          <TableCell className="border px-4 py-2">
                            <Input
                              value={entry.grade}
                              maxLength={2}
                              onChange={(e) =>
                                handleEntryChange(idx, "grade", e.target.value)
                              }
                              required
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <div className="mt-4 text-right">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="bg-green-600 hover:bg-green-700 px-7"
                    >
                      {submitting ? "Submitting..." : "Save All Subjects"}
                    </Button>
                  </div>
                </div>
              ) : (
                form.classId &&
                form.studentId &&
                form.examId && (
                  <div className="text-center py-10 text-gray-500 border-t">
                    <FileText className="h-14 w-14 text-gray-300 mx-auto mb-2" />
                    No subjects found for this class.
                  </div>
                )
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
