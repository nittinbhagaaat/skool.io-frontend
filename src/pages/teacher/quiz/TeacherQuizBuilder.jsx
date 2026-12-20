import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import MultiStepForm from "@/components/common/MultiStepForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  GitBranch,
  Plus,
  Settings,
  Trash2,
} from "lucide-react";
import {
  createQuiz,
  getTeacherEligibleClassesAndSubjects,
  getTeacherQuizById,
  updateQuiz,
} from "@/services/quiz.service";
import QuizQuestionEditorFields from "@/components/teacher/quiz/QuizQuestionEditorFields";
import QuizSettingsDialog from "@/components/teacher/quiz/QuizSettingsDialog";
import { formatClassLabel } from "@/utils/formatClassLabel";
import styles from "@/theme/styles";

const createEmptyQuestion = (type = "mcq") => ({
  questionText: "",
  type,
  marks: type === "descriptive" ? 5 : 2,
  options:
    type === "descriptive"
      ? []
      : [
          { text: "", isCorrect: true },
          { text: "", isCorrect: false },
        ],
  subQuestions: [],
});

const createEmptySubQuestion = (type = "mcq") => ({
  questionText: "",
  type,
  marks: type === "descriptive" ? 3 : 1,
  options:
    type === "descriptive"
      ? []
      : [
          { text: "", isCorrect: true },
          { text: "", isCorrect: false },
        ],
});

const formatWindowDateTime = (value) => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function validateQuestionUnit(item, label) {
  if (!String(item?.questionText || "").trim()) {
    return `${label}: question prompt is required.`;
  }
  const marksNum = Number(item?.marks);
  if (!Number.isFinite(marksNum) || marksNum <= 0) {
    return `${label}: marks must be greater than 0.`;
  }
  if (item.type === "mcq" || item.type === "msq") {
    const opts = Array.isArray(item.options) ? item.options : [];
    if (opts.length < 2) {
      return `${label}: at least 2 options are required.`;
    }
    if (opts.some((opt) => !String(opt?.text || "").trim())) {
      return `${label}: options cannot be empty.`;
    }
    const correctCount = opts.filter((opt) => Boolean(opt.isCorrect)).length;
    if (item.type === "mcq" && correctCount !== 1) {
      return `${label}: select exactly 1 correct answer.`;
    }
    if (item.type === "msq" && correctCount < 1) {
      return `${label}: select at least 1 correct answer.`;
    }
  }
  return true;
}

export default function TeacherQuizBuilder() {
  const { quizId } = useParams();
  const isEditMode = Boolean(quizId);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [eligibleClasses, setEligibleClasses] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [status, setStatus] = useState("published");

  const [quizSettings, setQuizSettings] = useState({
    isTimed: false,
    durationMinutes: 30,
    opensAt: null,
    closesAt: null,
    showMarksToStudents: false,
    marksPublished: false,
  });

  const [questions, setQuestions] = useState([createEmptyQuestion("mcq")]);

  useEffect(() => {
    let active = true;
    const loadInitial = async () => {
      setLoading(true);
      try {
        const targetsData = await getTeacherEligibleClassesAndSubjects();
        if (!active) return;
        const normalizedTargets = Array.isArray(targetsData) ? targetsData : [];
        setEligibleClasses(normalizedTargets);

        if (quizId) {
          const existing = await getTeacherQuizById(quizId);
          if (!active || !existing) return;
          setTitle(existing.title || "");
          setDescription(existing.description || "");
          setSelectedClass(existing.class?._id || existing.class || "");
          setSelectedSubject(existing.subject?._id || existing.subject || "");
          setStatus(existing.status || "published");
          setQuizSettings({
            isTimed: Boolean(existing.isTimed),
            durationMinutes: existing.durationMinutes || 30,
            opensAt: existing.opensAt || null,
            closesAt: existing.closesAt || null,
            showMarksToStudents: Boolean(existing.showMarksToStudents),
            marksPublished: Boolean(existing.marksPublished),
          });
          setQuestions(
            Array.isArray(existing.questions) && existing.questions.length > 0
              ? existing.questions.map((q) => ({
                  ...q,
                  marks: q.marks ?? 1,
                  options: q.options || [],
                  subQuestions: (q.subQuestions || []).map((sq) => ({
                    ...sq,
                    marks: sq.marks ?? 1,
                    options: sq.options || [],
                  })),
                }))
              : [createEmptyQuestion("mcq")]
          );
        }
      } catch (err) {
        console.error("Failed to initialize quiz builder:", err);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadInitial();
    return () => {
      active = false;
    };
  }, [quizId]);

  const summary = useMemo(() => {
    let answerableCount = 0;
    let totalMarks = 0;

    questions.forEach((q) => {
      const subs = Array.isArray(q.subQuestions) ? q.subQuestions : [];
      if (subs.length > 0) {
        subs.forEach((sq) => {
          answerableCount += 1;
          totalMarks += Number(sq.marks) || 0;
        });
      } else {
        answerableCount += 1;
        totalMarks += Number(q.marks) || 0;
      }
    });

    return {
      topLevelCount: questions.length,
      answerableCount,
      totalMarks,
    };
  }, [questions]);

  const handleQuestionUpdate = (qIdx, nextQuestion) => {
    setQuestions((prev) =>
      prev.map((q, idx) => (idx === qIdx ? nextQuestion : q))
    );
  };

  const handleAddTopQuestion = () => {
    setQuestions((prev) => [...prev, createEmptyQuestion("mcq")]);
  };

  const handleRemoveTopQuestion = (qIdx) => {
    if (questions.length <= 1) return;
    setQuestions((prev) => prev.filter((_, idx) => idx !== qIdx));
  };

  const handleAddSubQuestion = (qIdx) => {
    setQuestions((prev) =>
      prev.map((q, idx) => {
        if (idx !== qIdx) return q;
        const currentSubs = Array.isArray(q.subQuestions) ? q.subQuestions : [];
        return {
          ...q,
          subQuestions: [...currentSubs, createEmptySubQuestion("mcq")],
        };
      })
    );
  };

  const handleUpdateSubQuestion = (qIdx, subIdx, nextSub) => {
    setQuestions((prev) =>
      prev.map((q, idx) => {
        if (idx !== qIdx) return q;
        return {
          ...q,
          subQuestions: (q.subQuestions || []).map((sq, sIdx) =>
            sIdx === subIdx ? nextSub : sq
          ),
        };
      })
    );
  };

  const handleRemoveSubQuestion = (qIdx, subIdx) => {
    setQuestions((prev) =>
      prev.map((q, idx) => {
        if (idx !== qIdx) return q;
        const nextSubs = (q.subQuestions || []).filter(
          (_, sIdx) => sIdx !== subIdx
        );
        return {
          ...q,
          subQuestions: nextSubs,
          type: nextSubs.length === 0 && q.type === "group" ? "mcq" : q.type,
          options:
            nextSubs.length === 0 && (!q.options || q.options.length < 2)
              ? [
                  { text: "", isCorrect: true },
                  { text: "", isCorrect: false },
                ]
              : q.options,
        };
      })
    );
  };

  const handleResetBuilder = () => {
    if (isEditMode) return;
    setTitle("");
    setDescription("");
    setSelectedClass("");
    setSelectedSubject("");
    setStatus("published");
    setQuizSettings({
      isTimed: false,
      durationMinutes: 30,
      opensAt: null,
      closesAt: null,
      showMarksToStudents: false,
      marksPublished: false,
    });
    setQuestions([createEmptyQuestion("mcq")]);
  };

  const handleSubmit = async () => {
    const payload = {
      title: title.trim(),
      description: description.trim(),
      class: selectedClass,
      subject: selectedSubject,
      status,
      isTimed: quizSettings.isTimed,
      durationMinutes: quizSettings.isTimed
        ? Number(quizSettings.durationMinutes)
        : null,
      opensAt: quizSettings.opensAt || null,
      closesAt: quizSettings.closesAt || null,
      showMarksToStudents: quizSettings.showMarksToStudents,
      marksPublished: quizSettings.showMarksToStudents
        ? quizSettings.marksPublished
        : false,
      questions: questions.map((q) => {
        const subs = Array.isArray(q.subQuestions) ? q.subQuestions : [];
        if (subs.length > 0) {
          return {
            ...(q._id ? { _id: q._id } : {}),
            questionText: q.questionText,
            subQuestions: subs.map((sq) => ({
              ...(sq._id ? { _id: sq._id } : {}),
              questionText: sq.questionText,
              type: sq.type,
              marks: Number(sq.marks),
              options: sq.type === "descriptive" ? [] : sq.options,
            })),
          };
        }

        return {
          ...(q._id ? { _id: q._id } : {}),
          questionText: q.questionText,
          type: q.type,
          marks: Number(q.marks),
          options: q.type === "descriptive" ? [] : q.options,
          subQuestions: [],
        };
      }),
    };

    try {
      setSaving(true);
      if (isEditMode) {
        await updateQuiz(quizId, payload);
      } else {
        await createQuiz(payload);
      }
      navigate("/teacher/academics/quizzes");
    } catch {
      // Service displays exact error toast
    } finally {
      setSaving(false);
    }
  };

  const activeClassObj = useMemo(
    () => eligibleClasses.find((c) => c._id === selectedClass) || null,
    [eligibleClasses, selectedClass]
  );

  const availableSubjects = useMemo(
    () => activeClassObj?.subjects || [],
    [activeClassObj]
  );

  const handleClassChange = (nextClassId) => {
    setSelectedClass(nextClassId);
    const nextClass = eligibleClasses.find((c) => c._id === nextClassId);
    const nextSubjects = nextClass?.subjects || [];
    const stillValid = nextSubjects.some((s) => s._id === selectedSubject);
    if (!stillValid) {
      setSelectedSubject(nextSubjects.length === 1 ? nextSubjects[0]._id : "");
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const classLabel = formatClassLabel(activeClassObj) || "Not selected";
  const subjectLabel =
    availableSubjects.find((s) => s._id === selectedSubject)?.subjectName ||
    "Not selected";

  const steps = [
    {
      id: "details",
      title: "Quiz Details",
      description: "Class, subject & instructions",
      validate: () => {
        if (!title.trim()) return "Quiz title is required.";
        if (!selectedClass) return "Please select a target class.";
        if (!selectedSubject) return "Please select a subject.";
        return true;
      },
      content: (
        <div className="space-y-5">
          {eligibleClasses.length === 0 && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
              No eligible classes or subjects found. Quizzes can only be created
              for your assigned subjects or classes where you are the class
              teacher.
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <Label htmlFor="quiz-title">Quiz Title *</Label>
              <Input
                id="quiz-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Chapter 4 Science Assessment"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Class *</Label>
              <Select value={selectedClass} onValueChange={handleClassChange}>
                <SelectTrigger aria-label="Target class">
                  <SelectValue placeholder="Select class" />
                </SelectTrigger>
                <SelectContent>
                  {eligibleClasses.map((cls) => (
                    <SelectItem key={cls._id} value={cls._id}>
                      {formatClassLabel(cls)}
                      {cls.isClassTeacher ? " — Class Teacher" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <Label>Subject *</Label>
                {activeClassObj?.isClassTeacher && (
                  <Badge variant="outline" className="text-[10px] py-0">
                    Class Teacher Access
                  </Badge>
                )}
              </div>
              <Select
                value={selectedSubject}
                onValueChange={setSelectedSubject}
                disabled={!selectedClass || availableSubjects.length === 0}
              >
                <SelectTrigger aria-label="Subject">
                  <SelectValue
                    placeholder={
                      !selectedClass
                        ? "Select class first"
                        : availableSubjects.length === 0
                        ? "No subjects in class"
                        : "Select subject"
                    }
                  />
                </SelectTrigger>
                <SelectContent>
                  {availableSubjects.map((sub) => (
                    <SelectItem key={sub._id} value={sub._id}>
                      {sub.subjectName}
                      {sub.subjectCode ? ` (${sub.subjectCode})` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-1.5">
              <Label htmlFor="quiz-description">Instructions / Notes</Label>
              <Textarea
                id="quiz-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add instructions for students before they start..."
                className="resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label>Quiz Status</Label>
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger aria-label="Quiz status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="published">
                    Published (Visible to Class)
                  </SelectItem>
                  <SelectItem value="draft">Draft (Hidden from Class)</SelectItem>
                  <SelectItem value="closed">
                    Closed (No New Attempts)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Timing / Schedule / Marks Configuration Bar */}
          <div className="p-4 rounded-xl border border-[var(--color-primary-border)]/70 bg-[var(--color-primary-light)]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Configured Timing, Schedule & Marks
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  {quizSettings.isTimed
                    ? `Timed (${quizSettings.durationMinutes} min)`
                    : "Non-Timed"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarClock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  {quizSettings.opensAt || quizSettings.closesAt
                    ? `${
                        quizSettings.opensAt
                          ? `Opens ${formatWindowDateTime(quizSettings.opensAt)}`
                          : "Open now"
                      } • ${
                        quizSettings.closesAt
                          ? `Ends ${formatWindowDateTime(quizSettings.closesAt)}`
                          : "No end limit"
                      }`
                    : "Always open"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  {quizSettings.showMarksToStudents ? (
                    <Eye className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                  ) : (
                    <EyeOff className="h-3.5 w-3.5 text-slate-500" />
                  )}
                  {quizSettings.showMarksToStudents
                    ? quizSettings.marksPublished
                      ? "Marks Visible & Published"
                      : "Marks Allowed (Publish later)"
                    : "Marks Hidden"}
                </span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setSettingsOpen(true)}
              className="border-[var(--color-primary-border)] bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] shrink-0"
            >
              <Settings className="h-4 w-4 mr-1.5" />
              Configure Settings
            </Button>
          </div>
        </div>
      ),
    },
    {
      id: "questions",
      title: "Questions",
      description: "MCQ, MSQ, Descriptive & 1.1/1.2 parts",
      validate: () => {
        if (!Array.isArray(questions) || questions.length === 0) {
          return "At least one question is required.";
        }
        for (let i = 0; i < questions.length; i += 1) {
          const q = questions[i];
          const subs = Array.isArray(q.subQuestions) ? q.subQuestions : [];
          if (subs.length > 0) {
            if (!String(q.questionText || "").trim()) {
              return `Question ${i + 1}: main prompt or passage is required.`;
            }
            for (let j = 0; j < subs.length; j += 1) {
              const res = validateQuestionUnit(
                subs[j],
                `Question ${i + 1}.${j + 1}`
              );
              if (res !== true) return res;
            }
          } else {
            const res = validateQuestionUnit(q, `Question ${i + 1}`);
            if (res !== true) return res;
          }
        }
        return true;
      },
      content: (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-600">
              Build standalone questions (`1`, `2`) or split a question into
              nested sub-questions (`1.1`, `1.2`).
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddTopQuestion}
              className="border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add Question
            </Button>
          </div>

          <div className="space-y-4">
            {questions.map((question, qIdx) => {
              const qNumber = `${qIdx + 1}`;
              const subQuestions = Array.isArray(question.subQuestions)
                ? question.subQuestions
                : [];
              const hasSub = subQuestions.length > 0;
              const parentGroupMarks = hasSub
                ? subQuestions.reduce(
                    (sum, sq) => sum + (Number(sq.marks) || 0),
                    0
                  )
                : Number(question.marks) || 0;

              return (
                <div
                  key={qIdx}
                  className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-white space-y-4"
                >
                  {!hasSub ? (
                    <div className="space-y-4">
                      <QuizQuestionEditorFields
                        item={question}
                        numberLabel={qNumber}
                        onChange={(updated) =>
                          handleQuestionUpdate(qIdx, updated)
                        }
                        onRemove={() => handleRemoveTopQuestion(qIdx)}
                        canRemove={questions.length > 1}
                      />
                      <div className="pt-3 border-t border-slate-100 flex justify-end">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleAddSubQuestion(qIdx)}
                          className="h-8 text-xs border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
                        >
                          <GitBranch className="h-3.5 w-3.5 mr-1.5" />
                          Add Sub-Questions ({qNumber}.1, {qNumber}.2...)
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className="bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-bold"
                          >
                            Q{qNumber} Group
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {subQuestions.length} sub-question
                            {subQuestions.length > 1 ? "s" : ""} •{" "}
                            {parentGroupMarks} marks
                          </Badge>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleAddSubQuestion(qIdx)}
                            className="h-8 text-xs border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
                          >
                            <Plus className="h-3.5 w-3.5 mr-1" />
                            Add {qNumber}.{subQuestions.length + 1}
                          </Button>
                          {questions.length > 1 && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveTopQuestion(qIdx)}
                              className="h-8 px-2 text-slate-500 hover:text-[var(--color-primary)]"
                              aria-label={`Remove question group ${qNumber}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-slate-700">
                          Question {qNumber} Main Prompt / Passage *
                        </Label>
                        <Textarea
                          rows={2}
                          value={question.questionText}
                          onChange={(e) =>
                            handleQuestionUpdate(qIdx, {
                              ...question,
                              questionText: e.target.value,
                            })
                          }
                          placeholder={`Enter passage or shared context for ${qNumber}.1, ${qNumber}.2...`}
                          className="resize-none text-sm"
                        />
                      </div>

                      <div className="pl-3 sm:pl-5 border-l-2 border-[var(--color-primary-border)] space-y-3">
                        {subQuestions.map((sq, sIdx) => (
                          <QuizQuestionEditorFields
                            key={sIdx}
                            item={sq}
                            numberLabel={`${qNumber}.${sIdx + 1}`}
                            isSubQuestion
                            canRemove
                            onChange={(updatedSub) =>
                              handleUpdateSubQuestion(qIdx, sIdx, updatedSub)
                            }
                            onRemove={() =>
                              handleRemoveSubQuestion(qIdx, sIdx)
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: "review",
      title: "Review & Save",
      description: "Verify settings & questions",
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-[11px] text-slate-500">Quiz Title</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5 truncate">
                {title || "-"}
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-[11px] text-slate-500">Class & Subject</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5 truncate">
                {classLabel} • {subjectLabel}
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-[11px] text-slate-500">Timer & Schedule</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">
                {quizSettings.isTimed
                  ? `${quizSettings.durationMinutes} min limit`
                  : "Untimed"}
              </p>
              {(quizSettings.opensAt || quizSettings.closesAt) && (
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {quizSettings.opensAt
                    ? `Opens: ${formatWindowDateTime(quizSettings.opensAt)}`
                    : ""}
                  {quizSettings.opensAt && quizSettings.closesAt ? " | " : ""}
                  {quizSettings.closesAt
                    ? `Till: ${formatWindowDateTime(quizSettings.closesAt)}`
                    : ""}
                </p>
              )}
            </div>
            <div className="p-3.5 rounded-xl border border-[var(--color-primary-border)] bg-[var(--color-primary-light)]">
              <p className="text-[11px] text-slate-600">Summary</p>
              <p className="text-sm font-bold text-[var(--color-primary)] mt-0.5">
                {summary.answerableCount} items • {summary.totalMarks} marks
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                {quizSettings.showMarksToStudents
                  ? quizSettings.marksPublished
                    ? "Marks published immediately"
                    : "Marks allowed (publish later)"
                  : "Marks hidden"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 bg-white">
            {questions.map((q, qIdx) => {
              const subs = Array.isArray(q.subQuestions) ? q.subQuestions : [];
              return (
                <div key={qIdx} className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        Q{qIdx + 1}: {q.questionText}
                      </span>
                    </div>
                    <Badge variant="outline" className="text-[11px] shrink-0">
                      {subs.length > 0
                        ? `${subs.length} Sub-Questions`
                        : `${q.type.toUpperCase()} • ${q.marks}m`}
                    </Badge>
                  </div>

                  {subs.length > 0 && (
                    <div className="pl-6 space-y-1">
                      {subs.map((sq, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center justify-between text-xs text-slate-600"
                        >
                          <span className="truncate">
                            Q{qIdx + 1}.{sIdx + 1}: {sq.questionText}
                          </span>
                          <span className="shrink-0 ml-2 font-medium">
                            {sq.type.toUpperCase()} • {sq.marks}m
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title={isEditMode ? "Edit Quiz" : "Create Quiz"}
          elements={[
            <Button
              key="settings"
              type="button"
              variant="outline"
              size="sm"
              aria-label="Quiz Settings"
              onClick={() => setSettingsOpen(true)}
              className="border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
            >
              <Settings className="h-4 w-4 mr-1.5" />
              Settings
            </Button>,
            <Button
              key="back"
              type="button"
              variant="outline"
              size="sm"
              onClick={() => navigate("/teacher/academics/quizzes")}
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              All Quizzes
            </Button>,
          ]}
        />

        <MultiStepForm
          steps={steps}
          onSubmit={handleSubmit}
          onReset={isEditMode ? undefined : handleResetBuilder}
          submitLabel={isEditMode ? "Update Quiz" : "Save Quiz"}
          submittingLabel="Saving Quiz..."
          isSubmitting={saving}
          allowFreeNavigation={isEditMode}
          bodyHeightClass="h-[calc(100vh-20rem)] min-h-[380px] max-h-[540px]"
          footerExtra={
            <span className="text-xs font-medium text-slate-600">
              {summary.answerableCount} items •{" "}
              <strong className="text-[var(--color-primary)]">
                {summary.totalMarks} marks
              </strong>
            </span>
          }
        />

        <QuizSettingsDialog
          open={settingsOpen}
          onOpenChange={setSettingsOpen}
          settings={quizSettings}
          onApply={setQuizSettings}
        />
      </div>
    </div>
  );
}
