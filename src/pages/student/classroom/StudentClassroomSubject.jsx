import { useCallback, useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import StudentTaskInfoModal from "@/components/student/task/StudentTaskInfoModal";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  EyeOff,
  FileText,
  PlayCircle,
  RefreshCw,
  User,
} from "lucide-react";
import { getStudentSubjectClassroom } from "@/services/quiz.service";
import styles from "@/theme/styles";

const QUIZ_STATUS_BADGE = {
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

const VALID_TABS = new Set(["quizzes", "homework", "assignments"]);

const formatDateShort = (dateStr) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export default function StudentClassroomSubject() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramTab = searchParams.get("tab");
  const activeTab = VALID_TABS.has(paramTab) ? paramTab : "quizzes";

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const fetchSubjectClassroom = useCallback(async () => {
    setLoading(true);
    try {
      const response = await getStudentSubjectClassroom(subjectId);
      setData(response);
    } catch (error) {
      console.error("Failed to fetch subject classroom:", error);
    } finally {
      setLoading(false);
    }
  }, [subjectId]);

  useEffect(() => {
    fetchSubjectClassroom();
  }, [fetchSubjectClassroom]);

  const handleTabChange = (nextTab) => {
    setSearchParams({ tab: nextTab }, { replace: true });
  };

  if (loading) {
    return <LoadingComponent />;
  }

  if (!data?.subject) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          <Card className={styles.cardPadded}>
            <div className="text-center py-10 space-y-3">
              <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-semibold text-slate-900">
                Subject not found in your classroom
              </h3>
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

  const {
    subject,
    quizzes = [],
    homeworks = [],
    assignments = [],
  } = data;

  const renderTaskCards = (items, emptyTitle, emptySubtitle) => {
    if (items.length === 0) {
      return (
        <Card className={styles.cardPadded}>
          <div className="text-center py-10 space-y-2">
            <FileText className="h-10 w-10 text-slate-300 mx-auto" />
            <h3 className="text-base font-semibold text-slate-900">
              {emptyTitle}
            </h3>
            <p className="text-sm text-slate-500">{emptySubtitle}</p>
          </div>
        </Card>
      );
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((task) => {
          const isOverdue =
            task.dueDate && new Date(task.dueDate).getTime() < Date.now();
          const questions = Array.isArray(task.questions) ? task.questions : [];

          return (
            <Card key={task._id} className={styles.card}>
              <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge
                      variant="outline"
                      className={
                        task.type === "homework"
                          ? "bg-blue-50 text-blue-700 border-blue-200 capitalize"
                          : "bg-amber-50 text-amber-800 border-amber-200 capitalize"
                      }
                    >
                      {task.type}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={
                        isOverdue
                          ? "bg-red-50 text-red-700 border-red-200"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }
                    >
                      <Calendar className="h-3 w-3 mr-1" />
                      Due: {formatDateShort(task.dueDate)}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {task.title}
                    </h3>
                    {task.uploadedBy?.name && (
                      <p className="text-xs text-slate-500 mt-0.5">
                        Assigned by {task.uploadedBy.name}
                      </p>
                    )}
                  </div>

                  {questions.length > 0 && (
                    <div className="rounded-lg bg-slate-50 p-3 text-xs text-slate-600 space-y-1">
                      <p className="font-medium text-slate-700">
                        {questions.length}{" "}
                        {questions.length === 1 ? "Question" : "Questions"}
                      </p>
                      <p className="line-clamp-2">{questions[0]}</p>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Posted {formatDateShort(task.createdAt)}
                  </span>
                  <StudentTaskInfoModal task={task} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title={subject.subjectName}
          elements={[
            <Button
              key="back"
              variant="outline"
              size="sm"
              onClick={() => navigate("/student/classroom")}
            >
              <ArrowLeft className="h-4 w-4 mr-1.5" />
              All Subjects
            </Button>,
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={fetchSubjectClassroom}
            >
              <RefreshCw className="h-4 w-4 mr-1.5" />
              Refresh
            </Button>,
          ]}
        />

        {/* Subject Info Card */}
        <Card className={styles.cardPadded}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  {subject.subjectName}
                </h2>
                {subject.subjectCode && (
                  <Badge variant="outline" className={styles.badge.primary}>
                    {subject.subjectCode}
                  </Badge>
                )}
              </div>
              {subject.description && (
                <p className="text-xs text-slate-600">{subject.description}</p>
              )}
              <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-0.5">
                <User className="h-3.5 w-3.5 text-slate-400" />
                <span>
                  {subject.teacher?.name
                    ? `Subject Teacher: ${subject.teacher.name}`
                    : "Subject Teacher: Not assigned"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="py-1 px-2.5 text-xs">
                {quizzes.length} Quizzes
              </Badge>
              <Badge variant="outline" className="py-1 px-2.5 text-xs">
                {homeworks.length} Homework
              </Badge>
              <Badge variant="outline" className="py-1 px-2.5 text-xs">
                {assignments.length} Assignments
              </Badge>
            </div>
          </div>
        </Card>

        {/* Subject Work Tabs */}
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="quizzes" className="gap-1.5">
              <ClipboardList className="h-4 w-4" />
              Quizzes ({quizzes.length})
            </TabsTrigger>
            <TabsTrigger value="homework" className="gap-1.5">
              <BookOpen className="h-4 w-4" />
              Homework ({homeworks.length})
            </TabsTrigger>
            <TabsTrigger value="assignments" className="gap-1.5">
              <FileText className="h-4 w-4" />
              Assignments ({assignments.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="quizzes" className="mt-4">
            {quizzes.length === 0 ? (
              <Card className={styles.cardPadded}>
                <div className="text-center py-10 space-y-2">
                  <ClipboardList className="h-10 w-10 text-slate-300 mx-auto" />
                  <h3 className="text-base font-semibold text-slate-900">
                    No quizzes for {subject.subjectName} yet
                  </h3>
                  <p className="text-sm text-slate-500">
                    Published quizzes for this subject will appear here.
                  </p>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {quizzes.map((quiz) => {
                  const statusInfo =
                    QUIZ_STATUS_BADGE[quiz.attemptStatus] ||
                    QUIZ_STATUS_BADGE.not_started;
                  const isSubmitted =
                    quiz.attemptStatus === "submitted" ||
                    quiz.attemptStatus === "graded";

                  return (
                    <Card key={quiz._id} className={styles.card}>
                      <CardContent className="p-6 flex flex-col justify-between h-full gap-4">
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <Badge variant="outline" className={statusInfo.cls}>
                              {statusInfo.label}
                            </Badge>
                            <Badge
                              variant="outline"
                              className={styles.badge.primary}
                            >
                              {subject.subjectName}
                            </Badge>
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
                                : quiz.availabilityState === "ended" ||
                                  quiz.status === "closed"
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
                            <Button
                              size="sm"
                              disabled
                              className={styles.button.outline}
                            >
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
                              <Link to={`/student/classroom/quiz/${quiz._id}`}>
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
          </TabsContent>

          <TabsContent value="homework" className="mt-4">
            {renderTaskCards(
              homeworks,
              `No homework for ${subject.subjectName}`,
              "Homework assigned for this subject will appear here."
            )}
          </TabsContent>

          <TabsContent value="assignments" className="mt-4">
            {renderTaskCards(
              assignments,
              `No assignments for ${subject.subjectName}`,
              "Assignments assigned for this subject will appear here."
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
