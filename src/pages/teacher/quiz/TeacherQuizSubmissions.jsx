import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Eye,
  Save,
  Send,
} from "lucide-react";
import {
  getQuizSubmissions,
  gradeQuizSubmission,
  updateQuizMarksSettings,
} from "@/services/quiz.service";
import { formatClassLabel } from "@/utils/formatClassLabel";
import styles from "@/theme/styles";

export default function TeacherQuizSubmissions() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [quiz, setQuiz] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubId, setSelectedSubId] = useState(null);
  const [gradeDrafts, setGradeDrafts] = useState({});
  const [savingGrades, setSavingGrades] = useState(false);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const data = await getQuizSubmissions(quizId);
      setQuiz(data?.quiz || null);
      const subs = data?.submissions || [];
      setSubmissions(subs);
      if (subs.length > 0 && !selectedSubId) {
        selectSubmission(subs[0]);
      }
    } catch (error) {
      console.error("Failed to load submissions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizId]);

  const selectSubmission = (sub) => {
    setSelectedSubId(sub._id);
    const nextDrafts = {};
    (sub.answers || []).forEach((ans) => {
      const key = `${ans.questionId}:${ans.subQuestionId || "root"}`;
      nextDrafts[key] = {
        questionId: ans.questionId,
        subQuestionId: ans.subQuestionId || null,
        awardedMarks: String(ans.awardedMarks ?? 0),
        feedback: ans.feedback || "",
      };
    });
    setGradeDrafts(nextDrafts);
  };

  const handleToggleShowMarks = async (checked) => {
    const updated = await updateQuizMarksSettings(quizId, {
      showMarksToStudents: checked,
    });
    setQuiz((prev) => ({ ...prev, ...updated }));
  };

  const handleTogglePublishMarks = async () => {
    if (!quiz) return;
    const nextPublished = !quiz.marksPublished;
    const updated = await updateQuizMarksSettings(quizId, {
      marksPublished: nextPublished,
      ...(nextPublished ? { showMarksToStudents: true } : {}),
    });
    setQuiz((prev) => ({ ...prev, ...updated }));
  };

  const selectedSubmission =
    submissions.find((s) => s._id === selectedSubId) || null;

  const resolveOptionTextMap = () => {
    const map = new Map();
    (quiz?.questions || []).forEach((q) => {
      const subs = Array.isArray(q.subQuestions) ? q.subQuestions : [];
      if (subs.length > 0) {
        subs.forEach((sq) => {
          map.set(`${q._id}:${sq._id}`, sq.options || []);
        });
      } else {
        map.set(`${q._id}:root`, q.options || []);
      }
    });
    return map;
  };

  const handleSaveGrades = async () => {
    if (!selectedSubmission) return;
    try {
      setSavingGrades(true);
      const grades = Object.values(gradeDrafts).map((entry) => ({
        questionId: entry.questionId,
        subQuestionId: entry.subQuestionId,
        awardedMarks: Number(entry.awardedMarks || 0),
        feedback: entry.feedback || "",
      }));

      const updatedSub = await gradeQuizSubmission(
        quizId,
        selectedSubmission._id,
        grades
      );
      setSubmissions((prev) =>
        prev.map((s) =>
          s._id === updatedSub._id
            ? { ...s, ...updatedSub, student: s.student }
            : s
        )
      );
    } finally {
      setSavingGrades(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const optionMap = resolveOptionTextMap();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title={quiz ? `${quiz.title} — Submissions` : "Quiz Submissions"}
          elements={[
            <Button
              key="back"
              variant="outline"
              size="sm"
              onClick={() => navigate("/teacher/academics/quizzes")}
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              Back to Quizzes
            </Button>,
          ]}
        />

        {quiz && (
          <Card className={styles.cardPadded}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)]"
                  >
                    {formatClassLabel(quiz.class) || "Class"}
                  </Badge>
                  {quiz.subject?.subjectName && (
                    <Badge variant="outline">{quiz.subject.subjectName}</Badge>
                  )}
                  <Badge variant="outline">
                    Total Marks: {quiz.totalMarks}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500">
                  Control whether students can see scores and publish results
                  when grading is complete.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                  <Eye className="h-4 w-4 text-[var(--color-primary)]" />
                  <span className="text-xs font-medium text-slate-700">
                    Show Marks to Students
                  </span>
                  <Switch
                    checked={Boolean(quiz.showMarksToStudents)}
                    onCheckedChange={handleToggleShowMarks}
                    aria-label="Show marks to students"
                  />
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant={quiz.marksPublished ? "outline" : "default"}
                  onClick={handleTogglePublishMarks}
                  className={
                    quiz.marksPublished
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                      : styles.button.primary
                  }
                >
                  {quiz.marksPublished ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-1.5" />
                      Marks Published (Click to Unpublish)
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-1.5" />
                      Publish Marks Now
                    </>
                  )}
                </Button>
              </div>
            </div>
          </Card>
        )}

        {submissions.length === 0 ? (
          <Card className={styles.cardPadded}>
            <div className="text-center py-10 space-y-2">
              <ClipboardList className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-semibold text-slate-900">
                No student submissions yet
              </h3>
              <p className="text-sm text-slate-500">
                Student attempts and descriptive responses will appear here as
                they submit the quiz.
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Student List */}
            <div className="lg:col-span-4 space-y-3">
              {submissions.map((sub) => {
                const active = sub._id === selectedSubId;
                return (
                  <button
                    key={sub._id}
                    type="button"
                    onClick={() => selectSubmission(sub)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      active
                        ? "bg-[var(--color-primary-light)] border-[var(--color-primary)] shadow-xs"
                        : "bg-white border-slate-200 hover:border-[var(--color-primary-border)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {sub.student?.name || "Student"}
                        </p>
                        <p className="text-xs text-slate-500">
                          Adm #{sub.student?.admissionNumber || "-"}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="capitalize text-[11px]"
                      >
                        {sub.status}
                      </Badge>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-700">
                      <span>
                        Score:{" "}
                        <strong className="text-[var(--color-primary)]">
                          {sub.obtainedMarks} / {sub.totalMarks}
                        </strong>
                      </span>
                      {sub.autoSubmitted && (
                        <span className="text-[11px] text-amber-700 font-medium">
                          Timer Ended
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Detailed Review & Grading Panel */}
            <div className="lg:col-span-8">
              {selectedSubmission && (
                <Card className={styles.card}>
                  <CardHeader className="border-b border-slate-200 flex flex-row flex-wrap items-center justify-between gap-3">
                    <div>
                      <CardTitle className="text-base font-bold text-slate-900">
                        {selectedSubmission.student?.name || "Student Response"}
                      </CardTitle>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Total Score: {selectedSubmission.obtainedMarks} /{" "}
                        {selectedSubmission.totalMarks}
                      </p>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      disabled={savingGrades}
                      onClick={handleSaveGrades}
                      className={styles.button.primary}
                    >
                      <Save className="h-4 w-4 mr-1.5" />
                      {savingGrades ? "Saving..." : "Save Grades"}
                    </Button>
                  </CardHeader>

                  <CardContent className="p-6 space-y-4">
                    {(selectedSubmission.answers || []).map((ans) => {
                      const key = `${ans.questionId}:${ans.subQuestionId || "root"}`;
                      const draft = gradeDrafts[key] || {
                        questionId: ans.questionId,
                        subQuestionId: ans.subQuestionId || null,
                        awardedMarks: String(ans.awardedMarks ?? 0),
                        feedback: ans.feedback || "",
                      };
                      const opts = optionMap.get(key) || [];
                      const selectedSet = new Set(
                        (ans.selectedOptionIds || []).map(String)
                      );

                      return (
                        <div
                          key={key}
                          className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Badge
                                variant="outline"
                                className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)] font-bold"
                              >
                                Q{ans.itemLabel}
                              </Badge>
                              <Badge variant="outline" className="uppercase text-[10px]">
                                {ans.questionType}
                              </Badge>
                              {ans.isAutoGraded && (
                                <span className="text-[11px] text-emerald-700 font-medium">
                                  Auto-graded
                                </span>
                              )}
                            </div>

                            <span className="text-xs font-semibold text-slate-600">
                              Max Marks: {ans.maxMarks}
                            </span>
                          </div>

                          {ans.questionType === "descriptive" ? (
                            <div className="p-3 rounded-lg bg-white border border-slate-200 text-sm text-slate-800 whitespace-pre-wrap">
                              {ans.textAnswer?.trim()
                                ? ans.textAnswer
                                : "No descriptive response submitted."}
                            </div>
                          ) : (
                            <div className="space-y-1.5">
                              {opts.map((opt) => {
                                const picked = selectedSet.has(String(opt._id));
                                return (
                                  <div
                                    key={opt._id}
                                    className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between ${
                                      picked
                                        ? opt.isCorrect
                                          ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                                          : "bg-[var(--color-primary-light)] border-[var(--color-primary-border)] text-[var(--color-primary)]"
                                        : opt.isCorrect
                                        ? "bg-white border-emerald-300 text-emerald-700"
                                        : "bg-white border-slate-200 text-slate-600"
                                    }`}
                                  >
                                    <span>{opt.text}</span>
                                    <span className="font-semibold">
                                      {picked ? "Selected" : ""}
                                      {picked && opt.isCorrect ? " • " : ""}
                                      {opt.isCorrect ? "Correct Key" : ""}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          <div className="grid sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200">
                            <div className="space-y-1">
                              <Label className="text-xs text-slate-600">
                                Marks (0–{ans.maxMarks})
                              </Label>
                              <Input
                                type="number"
                                min="0"
                                max={ans.maxMarks}
                                step="0.5"
                                value={draft.awardedMarks}
                                onChange={(e) =>
                                  setGradeDrafts((prev) => ({
                                    ...prev,
                                    [key]: {
                                      ...draft,
                                      awardedMarks: e.target.value,
                                    },
                                  }))
                                }
                                className="h-8 text-sm bg-white"
                              />
                            </div>
                            <div className="sm:col-span-3 space-y-1">
                              <Label className="text-xs text-slate-600">
                                Teacher Feedback (Optional)
                              </Label>
                              <Input
                                value={draft.feedback}
                                onChange={(e) =>
                                  setGradeDrafts((prev) => ({
                                    ...prev,
                                    [key]: {
                                      ...draft,
                                      feedback: e.target.value,
                                    },
                                  }))
                                }
                                placeholder="Add remarks for student..."
                                className="h-8 text-sm bg-white"
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
