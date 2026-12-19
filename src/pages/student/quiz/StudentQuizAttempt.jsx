import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  EyeOff,
  Send,
} from "lucide-react";
import {
  saveStudentQuizProgress,
  startOrResumeStudentQuiz,
  submitStudentQuiz,
} from "@/services/quiz.service";
import styles from "@/theme/styles";

const makeItemKey = (questionId, subQuestionId = null) =>
  `${String(questionId)}:${subQuestionId ? String(subQuestionId) : "root"}`;

const formatCountdown = (seconds) => {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}h ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

export default function StudentQuizAttempt() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState(null);
  const [responses, setResponses] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(null);
  const autoSubmittedRef = useRef(false);
  const responsesRef = useRef({});

  useEffect(() => {
    responsesRef.current = responses;
  }, [responses]);

  const hydrateFromAttempt = useCallback((data) => {
    setAttempt(data);
    const map = {};
    (data?.answers || []).forEach((ans) => {
      map[makeItemKey(ans.questionId, ans.subQuestionId)] = {
        questionId: ans.questionId,
        subQuestionId: ans.subQuestionId || null,
        selectedOptionIds: (ans.selectedOptionIds || []).map(String),
        textAnswer: ans.textAnswer || "",
      };
    });
    setResponses(map);
    responsesRef.current = map;

    const effectiveDeadline =
      data?.expiresAt || (data?.quiz?.closesAt ? data.quiz.closesAt : null);
    if (data?.status === "in_progress" && effectiveDeadline) {
      const diffSec = Math.max(
        0,
        Math.ceil((new Date(effectiveDeadline).getTime() - Date.now()) / 1000)
      );
      setRemainingSeconds(diffSec);
    } else {
      setRemainingSeconds(null);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const initAttempt = async () => {
      setLoading(true);
      autoSubmittedRef.current = false;
      try {
        const data = await startOrResumeStudentQuiz(quizId);
        if (active && data) {
          hydrateFromAttempt(data);
        }
      } catch (error) {
        console.error("Error loading quiz attempt:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    initAttempt();
    return () => {
      active = false;
    };
  }, [quizId, hydrateFromAttempt]);

  const buildAnswersPayload = (sourceMap = responsesRef.current) =>
    Object.values(sourceMap).map((entry) => ({
      questionId: entry.questionId,
      subQuestionId: entry.subQuestionId || null,
      selectedOptionIds: entry.selectedOptionIds || [],
      textAnswer: entry.textAnswer || "",
    }));

  const handleSubmit = useCallback(
    async (isAuto = false) => {
      if (submitting || (isAuto && autoSubmittedRef.current)) return;
      if (isAuto) autoSubmittedRef.current = true;

      try {
        setSubmitting(true);
        const result = await submitStudentQuiz(
          quizId,
          buildAnswersPayload(),
          isAuto
        );
        if (result) {
          hydrateFromAttempt(result);
        }
      } finally {
        setSubmitting(false);
      }
    },
    [quizId, submitting, hydrateFromAttempt]
  );

  // Live timer countdown for timed or scheduled-closing quizzes
  useEffect(() => {
    const effectiveDeadline = attempt?.expiresAt || attempt?.quiz?.closesAt;
    if (!attempt || attempt.status !== "in_progress" || !effectiveDeadline) {
      return undefined;
    }

    const interval = setInterval(() => {
      const diffSec = Math.max(
        0,
        Math.ceil((new Date(effectiveDeadline).getTime() - Date.now()) / 1000)
      );
      setRemainingSeconds(diffSec);
      if (diffSec <= 0 && !autoSubmittedRef.current) {
        clearInterval(interval);
        handleSubmit(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [attempt, handleSubmit]);

  // Debounced autosave while taking quiz
  useEffect(() => {
    if (!attempt || attempt.status !== "in_progress") return undefined;
    const timer = setTimeout(() => {
      saveStudentQuizProgress(quizId, buildAnswersPayload());
    }, 1200);
    return () => clearTimeout(timer);
  }, [responses, attempt, quizId]);

  const answerLookup = useMemo(() => {
    const map = new Map();
    (attempt?.answers || []).forEach((ans) => {
      map.set(makeItemKey(ans.questionId, ans.subQuestionId), ans);
    });
    return map;
  }, [attempt]);

  const updateResponse = (questionId, subQuestionId, updater) => {
    const key = makeItemKey(questionId, subQuestionId);
    setResponses((prev) => {
      const existing = prev[key] || {
        questionId,
        subQuestionId: subQuestionId || null,
        selectedOptionIds: [],
        textAnswer: "",
      };
      return {
        ...prev,
        [key]: updater(existing),
      };
    });
  };

  const renderInteractiveQuestion = (qItem, questionId, subQuestionId, label) => {
    const key = makeItemKey(questionId, subQuestionId);
    const resp = responses[key] || {
      selectedOptionIds: [],
      textAnswer: "",
    };
    const submittedAns = answerLookup.get(key);
    const isReadOnly = attempt?.status !== "in_progress";
    const marksVisible = Boolean(attempt?.marksVisible);

    return (
      <div
        key={key}
        className={`space-y-3 ${
          subQuestionId
            ? "p-4 rounded-xl border border-[var(--color-primary-border)]/70 bg-[var(--color-background)]"
            : ""
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)] font-bold"
            >
              Q{label}
            </Badge>
            <Badge variant="outline" className="uppercase text-[10px]">
              {qItem.type === "msq" ? "MSQ (Multiple Choice)" : qItem.type}
            </Badge>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            {isReadOnly && marksVisible && submittedAns ? (
              <span className="text-[var(--color-primary)]">
                Score: {submittedAns.awardedMarks} / {qItem.marks}
              </span>
            ) : (
              <span>{qItem.marks} Marks</span>
            )}
          </div>
        </div>

        <p className="text-sm sm:text-base font-medium text-slate-900">
          {qItem.questionText}
        </p>

        {qItem.type === "descriptive" ? (
          <Textarea
            rows={4}
            disabled={isReadOnly}
            value={resp.textAnswer || ""}
            onChange={(e) =>
              updateResponse(questionId, subQuestionId, (curr) => ({
                ...curr,
                textAnswer: e.target.value,
              }))
            }
            placeholder="Write your descriptive answer here..."
            className="bg-white text-sm"
          />
        ) : (
          <div className="space-y-2">
            {(qItem.options || []).map((opt) => {
              const optId = String(opt._id);
              const selected = (resp.selectedOptionIds || []).includes(optId);
              const showCorrectHighlight =
                isReadOnly && marksVisible && typeof opt.isCorrect === "boolean";

              return (
                <button
                  key={optId}
                  type="button"
                  disabled={isReadOnly}
                  onClick={() => {
                    if (isReadOnly) return;
                    updateResponse(questionId, subQuestionId, (curr) => {
                      if (qItem.type === "mcq") {
                        return { ...curr, selectedOptionIds: [optId] };
                      }
                      const currList = curr.selectedOptionIds || [];
                      const exists = currList.includes(optId);
                      return {
                        ...curr,
                        selectedOptionIds: exists
                          ? currList.filter((id) => id !== optId)
                          : [...currList, optId],
                      };
                    });
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-3 transition-colors ${
                    showCorrectHighlight && opt.isCorrect
                      ? "bg-emerald-50 border-emerald-400 text-emerald-900"
                      : selected
                      ? "bg-[var(--color-primary-light)] border-[var(--color-primary)] text-slate-900 font-medium"
                      : "bg-white border-slate-200 text-slate-700 hover:border-[var(--color-primary-border)]"
                  } disabled:cursor-default`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`w-4 h-4 flex items-center justify-center border shrink-0 ${
                        qItem.type === "mcq" ? "rounded-full" : "rounded"
                      } ${
                        selected
                          ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                    <span>{opt.text}</span>
                  </span>

                  {showCorrectHighlight && (
                    <span className="text-xs font-semibold">
                      {opt.isCorrect ? "Correct Key" : selected ? "Your Choice" : ""}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {isReadOnly && submittedAns?.feedback && (
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <strong>Teacher Feedback:</strong> {submittedAns.feedback}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return <LoadingComponent />;
  }

  if (!attempt || !attempt.quiz) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <Card className={styles.cardPadded}>
            <div className="text-center py-8 space-y-3">
              <p className="text-sm text-slate-600">Quiz could not be loaded.</p>
              <Button
                variant="outline"
                onClick={() => navigate("/student/classroom")}
              >
                <ArrowLeft className="h-4 w-4 mr-1.5" />
                Back to Classroom
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const { quiz } = attempt;
  const isInProgress = attempt.status === "in_progress";
  const isUrgent =
    remainingSeconds !== null && remainingSeconds <= 120;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title={quiz.title}
          elements={[
            <Button
              key="back"
              variant="outline"
              size="sm"
              onClick={() =>
                navigate(
                  quiz.subject?._id
                    ? `/student/classroom/subject/${quiz.subject._id}?tab=quizzes`
                    : "/student/classroom/quizzes"
                )
              }
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              Back to Classroom
            </Button>,
          ]}
        />

        {/* Status / Timer Banner */}
        <Card className={styles.cardPadded}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                {quiz.subject?.subjectName && (
                  <Badge variant="outline" className={styles.badge.primary}>
                    {quiz.subject.subjectName}
                  </Badge>
                )}
                <Badge variant="outline">
                  Total Marks: {attempt.totalMarks}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {attempt.status.replace("_", " ")}
                </Badge>
              </div>
              {quiz.description && (
                <p className="text-sm text-slate-600 pt-1">
                  {quiz.description}
                </p>
              )}
            </div>

            {isInProgress ? (
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-bold ${
                    quiz.isTimed
                      ? isUrgent
                        ? "bg-[var(--color-primary-light)] border-[var(--color-primary)] text-[var(--color-primary)]"
                        : "bg-slate-50 border-slate-200 text-slate-800"
                      : "bg-slate-50 border-slate-200 text-slate-700"
                  }`}
                >
                  <Clock className="h-4 w-4" />
                  {remainingSeconds !== null ? (
                    <span data-testid="quiz-timer">
                      {quiz.isTimed ? "Time Left: " : "Closes In: "}
                      {formatCountdown(remainingSeconds)}
                    </span>
                  ) : (
                    <span>Untimed Quiz</span>
                  )}
                </div>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      disabled={submitting}
                      className={styles.button.primary}
                    >
                      <Send className="h-4 w-4 mr-1.5" />
                      {submitting ? "Submitting..." : "Submit Quiz"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Submit your quiz?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Once submitted, you cannot change your answers.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Review Answers</AlertDialogCancel>
                      <AlertDialogAction
                        className={styles.button.primary}
                        onClick={() => handleSubmit(false)}
                      >
                        Confirm Submit
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            ) : attempt.marksVisible ? (
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <div>
                  <p className="text-xs font-medium">Final Score Published</p>
                  <p className="text-lg font-bold">
                    {attempt.obtainedMarks} / {attempt.totalMarks}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs sm:text-sm">
                <EyeOff className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                <span>
                  Answers submitted. Marks will appear here once published by your
                  teacher.
                </span>
              </div>
            )}
          </div>
        </Card>

        {/* Questions List */}
        <div className="space-y-5">
          {(quiz.questions || []).map((q, qIdx) => {
            const qNum = `${qIdx + 1}`;
            const subQuestions = Array.isArray(q.subQuestions)
              ? q.subQuestions
              : [];
            const hasSub = subQuestions.length > 0;

            return (
              <Card key={q._id || qIdx} className={styles.card}>
                {hasSub ? (
                  <>
                    <CardHeader className="border-b border-slate-100 pb-4">
                      <div className="flex items-center justify-between gap-2">
                        <Badge
                          variant="outline"
                          className="bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-bold"
                        >
                          Q{qNum}
                        </Badge>
                        <span className="text-xs font-semibold text-slate-500">
                          {subQuestions.length} Parts
                        </span>
                      </div>
                      <CardTitle className="text-base sm:text-lg font-semibold text-slate-900 pt-2">
                        {q.questionText}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="pl-3 sm:pl-4 border-l-2 border-[var(--color-primary-border)] space-y-4">
                        {subQuestions.map((sq, sIdx) =>
                          renderInteractiveQuestion(
                            sq,
                            q._id,
                            sq._id,
                            `${qNum}.${sIdx + 1}`
                          )
                        )}
                      </div>
                    </CardContent>
                  </>
                ) : (
                  <CardContent className="p-6">
                    {renderInteractiveQuestion(q, q._id, null, qNum)}
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
