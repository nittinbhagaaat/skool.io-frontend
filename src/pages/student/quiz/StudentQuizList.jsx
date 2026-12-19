import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  EyeOff,
  PlayCircle,
  RefreshCw,
} from "lucide-react";
import { getStudentQuizzes } from "@/services/quiz.service";
import styles from "@/theme/styles";

const STATUS_BADGE = {
  not_started: {
    label: "Not Started",
    cls: "bg-slate-100 text-slate-700 border-slate-200",
  },
  in_progress: {
    label: "In Progress",
    cls: "bg-amber-50 text-amber-800 border-amber-200",
  },
  submitted: {
    label: "Submitted",
    cls: "bg-blue-50 text-blue-800 border-blue-200",
  },
  graded: {
    label: "Graded",
    cls: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
};

export default function StudentQuizList() {
  const [loading, setLoading] = useState(true);
  const [quizzes, setQuizzes] = useState([]);

  const fetchQuizzes = async () => {
    setLoading(true);
    try {
      const data = await getStudentQuizzes();
      setQuizzes(data || []);
    } catch (error) {
      console.error("Failed to fetch student quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title="Quizzes"
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={fetchQuizzes}
            >
              <RefreshCw className="h-4 w-4 mr-1.5" />
              Refresh
            </Button>,
          ]}
        />

        {quizzes.length === 0 ? (
          <Card className={styles.cardPadded}>
            <div className="text-center py-10 space-y-2">
              <ClipboardList className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-semibold text-slate-900">
                No quizzes assigned yet
              </h3>
              <p className="text-sm text-slate-500">
                Published quizzes for your class will appear here automatically.
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {quizzes.map((quiz) => {
              const statusInfo =
                STATUS_BADGE[quiz.attemptStatus] || STATUS_BADGE.not_started;
              const isSubmitted =
                quiz.attemptStatus === "submitted" ||
                quiz.attemptStatus === "graded";

              return (
                <Card key={quiz._id} className={styles.card}>
                  <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge
                          variant="outline"
                          className={statusInfo.cls}
                        >
                          {statusInfo.label}
                        </Badge>
                        {quiz.subject?.subjectName && (
                          <Badge
                            variant="outline"
                            className={styles.badge.primary}
                          >
                            {quiz.subject.subjectName}
                          </Badge>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {quiz.title}
                        </h3>
                        {quiz.createdBy?.name && (
                          <p className="text-xs text-slate-500 mt-0.5">
                            By {quiz.createdBy.name}
                          </p>
                        )}
                      </div>

                      {quiz.description && (
                        <p className="text-sm text-slate-600 line-clamp-2">
                          {quiz.description}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {quiz.isTimed
                            ? `Timed • ${quiz.durationMinutes} min`
                            : "Untimed"}
                        </span>
                        {(quiz.opensAt || quiz.closesAt) && (
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarClock className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                            {quiz.opensAt
                              ? `Opens ${new Date(quiz.opensAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`
                              : "Open"}
                            {quiz.closesAt
                              ? ` • Till ${new Date(quiz.closesAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`
                              : ""}
                          </span>
                        )}
                        <span>
                          <strong>{quiz.questionCount}</strong> items
                        </span>
                        <span>
                          Max Marks: <strong>{quiz.totalMarks}</strong>
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      {isSubmitted ? (
                        quiz.marksVisible ? (
                          <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
                            <CheckCircle2 className="h-4 w-4" />
                            Score: {quiz.obtainedMarks} / {quiz.totalMarks}
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                            <EyeOff className="h-3.5 w-3.5" />
                            Marks not published yet
                          </div>
                        )
                      ) : (
                        <span className="text-xs text-slate-500">
                          {quiz.availabilityState === "upcoming"
                            ? `Opens ${new Date(quiz.opensAt).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`
                            : quiz.availabilityState === "ended" || quiz.status === "closed"
                            ? "Quiz window closed"
                            : quiz.attemptStatus === "in_progress"
                            ? "Resume where you left off"
                            : "Ready to start"}
                        </span>
                      )}

                      {!isSubmitted &&
                      (quiz.availabilityState === "upcoming" ||
                        quiz.availabilityState === "ended" ||
                        quiz.status === "closed") ? (
                        <Button size="sm" disabled className={styles.button.outline}>
                          {quiz.availabilityState === "upcoming"
                            ? "Upcoming"
                            : "Window Closed"}
                        </Button>
                      ) : (
                        <Button
                          asChild
                          size="sm"
                          className={styles.button.primary}
                        >
                          <Link to={`/student/quizzes/${quiz._id}`}>
                            <PlayCircle className="h-4 w-4 mr-1.5" />
                            {isSubmitted
                              ? "View Submission"
                              : quiz.attemptStatus === "in_progress"
                              ? "Resume Quiz"
                              : "Start Quiz"}
                          </Link>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
