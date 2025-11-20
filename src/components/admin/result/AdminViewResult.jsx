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
import { ArrowLeft, FileText, Edit2, Save, Printer, X } from "lucide-react";
import { toast } from "sonner";
import { getAllClasses } from "@/services/class.service";
import { getAllExaminations } from "@/services/examination.service";
import { getStudentsByClass } from "@/services/student.service";
import { getStudentResult, updateResult } from "@/services/result.service";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function AdminViewResult() {
  const [classes, setClasses] = useState([]);
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ classId: "", examId: "", studentId: "" });

  const [results, setResults] = useState([]);
  const [editData, setEditData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [fetchingResult, setFetchingResult] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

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

  // Fetch students on class change
  useEffect(() => {
    setStudents([]);
    setForm((f) => ({ ...f, studentId: "" }));
    if (!form.classId) return;
    setStudentsLoading(true);
    getStudentsByClass(form.classId)
      .then((studs) => setStudents(studs || []))
      .catch(() => setStudents([]))
      .finally(() => setStudentsLoading(false));
  }, [form.classId]);

  // Fetch result array when all selected
  useEffect(() => {
    setResults([]);
    setEditData([]);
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
  }, [form.classId, form.examId, form.studentId, form]);

  const handleEdit = () => setEditing(true);

  const handleMarkChange = (idx, field, value) => {
    setEditData((arr) =>
      arr.map((entry, i) => (i === idx ? { ...entry, [field]: value } : entry))
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updatePromises = editData.map((entry) => {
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
        return updateResult(_id, {
          classId: classId || form.classId,
          subjectId: subject || entry.subjectId,
          examId: examination || entry.examId,
          studentId: student || form.studentId,
          minMarks,
          maxMarks,
          obtainedMarks,
          grade,
        });
      });

      await Promise.all(updatePromises);

      setResults(editData.map((obj) => ({ ...obj })));
      setEditing(false);
      toast.success("Result updated!");
    } catch {
      toast.error("Failed to update result");
    } finally {
      setSaving(false);
    }
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCancelEdit = async () => {
    setEditing(!editing);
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
                    View Results
                  </h1>
                  <p className="text-xs text-gray-600 mt-1">
                    View and update results
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className={"p-0"}>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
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
              <div className="space-y-2">
                <Label>Student *</Label>
                <Select
                  value={form.studentId}
                  onValueChange={(v) => handleFormChange("studentId", v)}
                  disabled={!form.classId}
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
              <div className="w-full text-center text-gray-400 py-10">
                Loading result...
              </div>
            ) : results.length > 0 ? (
              <>
                <div className="overflow-x-auto">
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
                      {(editing ? editData : results).map((entry, idx) => (
                        <TableRow key={entry._id || idx}>
                          <TableCell className="border px-4 py-2">
                            {entry.subjectName ||
                              entry.subject?.subjectName ||
                              ""}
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
                            />
                          </TableCell>
                          <TableCell className="border px-4 py-2">
                            <Input
                              value={entry.grade}
                              maxLength={2}
                              disabled={!editing}
                              onChange={(e) =>
                                handleMarkChange(idx, "grade", e.target.value)
                              }
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <div className="flex gap-2 justify-end mt-6">
                  {!editing && (
                    <Button
                      variant="outline"
                      onClick={handleEdit}
                      className="rounded-md border-blue-500 text-blue-700"
                    >
                      <Edit2 className="h-4 w-4" />
                      Edit
                    </Button>
                  )}
                  {editing && (
                    <Button
                      onClick={handleSave}
                      disabled={saving}
                      className="bg-red-700 text-white hover:bg-red-800 rounded-md"
                    >
                      <Save className="h-4 w-4" />
                      {saving ? "Saving..." : "Save"}
                    </Button>
                  )}
                  {editing && (
                    <Button
                      variant="outline"
                      onClick={handleCancelEdit}
                      className="rounded-md border-blue-500 text-blue-700"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                  )}
                </div>
              </>
            ) : (
              form.classId &&
              form.examId &&
              form.studentId && (
                <div className="w-full text-center text-gray-400 py-10">
                  <FileText className="h-12 w-12 text-gray-200 mx-auto mb-2" />
                  No result found for this selection.
                </div>
              )
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
