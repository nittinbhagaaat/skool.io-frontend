import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  CheckCircle2,
  CalendarClock,
  ClipboardCheck,
  ClipboardList,
  Clock,
  Edit,
  Eye,
  EyeOff,
  Plus,
  Send,
  Trash2,
  Users,
} from "lucide-react";
import { getAllClasses } from "@/services/class.service";
import {
  deleteQuiz,
  getTeacherQuizzes,
  updateQuizMarksSettings,
} from "@/services/quiz.service";
import { formatClassLabel } from "@/utils/formatClassLabel";
import { useQueryParam } from "@/hooks/useSearchQueryState";
import styles from "@/theme/styles";

export default function TeacherQuizList() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [quizzes, setQuizzes] = useState([]);
  const [classes, setClasses] = useState([]);
  const [classFilter, setClassFilter] = useQueryParam("class", "all");
  const [busyId, setBusyId] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [quizList, classList] = await Promise.all([
        getTeacherQuizzes(),
        getAllClasses(),
      ]);
      setQuizzes(quizList || []);
      setClasses(classList || []);
    } catch (error) {
      console.error("Failed to fetch teacher quizzes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleShowMarks = async (quiz) => {
    try {
      setBusyId(quiz._id);
      const updated = await updateQuizMarksSettings(quiz._id, {
        showMarksToStudents: !quiz.showMarksToStudents,
      });
      setQuizzes((prev) =>
        prev.map((q) => (q._id === quiz._id ? { ...q, ...updated } : q))
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleTogglePublishMarks = async (quiz) => {
    try {
      setBusyId(quiz._id);
      const nextPublished = !quiz.marksPublished;
      const updated = await updateQuizMarksSettings(quiz._id, {
        marksPublished: nextPublished,
        ...(nextPublished ? { showMarksToStudents: true } : {}),
      });
      setQuizzes((prev) =>
        prev.map((q) => (q._id === quiz._id ? { ...q, ...updated } : q))
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    try {
      setBusyId(quizId);
      await deleteQuiz(quizId);
      setQuizzes((prev) => prev.filter((q) => q._id !== quizId));
    } finally {
      setBusyId(null);
    }
  };

  const filteredQuizzes =
    classFilter === "all"
      ? quizzes
      : quizzes.filter((q) => (q.class?._id || q.class) === classFilter);

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title="Class Quizzes"
          elements={[
            <Button
              key="create"
              size="sm"
              className={styles.button.primary}
              onClick={() => navigate("/teacher/academics/quizzes/create")}
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Create Quiz
            </Button>,
          ]}
        />

        {/* Filter Bar */}
        <Card className={styles.cardPadded}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <ClipboardList className="h-4 w-4 text-[var(--color-primary)]" />
              <span>
                {filteredQuizzes.length} Quiz
                {filteredQuizzes.length !== 1 ? "zes" : ""}
              </span>
            </div>

            <div className="w-56">
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger aria-label="Filter by class">
                  <SelectValue placeholder="All Classes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Classes</SelectItem>
                  {classes.map((cls) => (
                    <SelectItem key={cls._id} value={cls._id}>
                      {cls.className}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>

        {/* Quizzes List */}
        {filteredQuizzes.length === 0 ? (
          <Card className={styles.cardPadded}>
            <div className="text-center py-10 space-y-3">
              <ClipboardCheck className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-semibold text-slate-900">
                No quizzes created yet
              </h3>
              <p className="text-sm text-slate-500">
                Create your first timed or untimed class quiz with MCQ, MSQ,
                descriptive, or nested questions.
              </p>
              <Button
                className={styles.button.primary}
                onClick={() => navigate("/teacher/academics/quizzes/create")}
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Create Quiz
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredQuizzes.map((quiz) => {
              const isBusy = busyId === quiz._id;
              return (
                <Card key={quiz._id} className={styles.card}>
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-2 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-900">
                            {quiz.title}
                          </h3>
                          <Badge
                            variant="outline"
                            className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)]"
                          >
                            {formatClassLabel(quiz.class) || "Class"}
                          </Badge>
                          {quiz.subject?.subjectName && (
                            <Badge variant="outline">
                              {quiz.subject.subjectName}
                            </Badge>
                          )}
                          <Badge
                            variant="outline"
                            className="capitalize text-xs"
                          >
                            {quiz.status}
                          </Badge>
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
                              ? `Timed (${quiz.durationMinutes} min)`
                              : "Non-Timed"}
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
                            <strong>{quiz.questions?.length || 0}</strong> main
                            questions
                          </span>
                          <span>
                            Total Marks: <strong>{quiz.totalMarks}</strong>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-slate-500" />
                            <strong>{quiz.submissionCount || 0}</strong>{" "}
                            submitted ({quiz.gradedCount || 0} graded)
                          </span>
                        </div>
                      </div>

                      {/* Visibility & Publish Marks Controls + Actions */}
                      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-end xl:items-center gap-3 shrink-0">
                        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50">
                          {quiz.showMarksToStudents ? (
                            <Eye className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          ) : (
                            <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                          )}
                          <span className="text-xs font-medium text-slate-700">
                            Show Marks
                          </span>
                          <Switch
                            disabled={isBusy}
                            checked={Boolean(quiz.showMarksToStudents)}
                            onCheckedChange={() => handleToggleShowMarks(quiz)}
                            aria-label={`Toggle show marks for ${quiz.title}`}
                          />
                        </div>

                        <Button
                          type="button"
                          size="sm"
                          disabled={isBusy}
                          variant={quiz.marksPublished ? "outline" : "default"}
                          onClick={() => handleTogglePublishMarks(quiz)}
                          className={
                            quiz.marksPublished
                              ? "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                              : styles.button.primary
                          }
                        >
                          {quiz.marksPublished ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                              Marks Published
                            </>
                          ) : (
                            <>
                              <Send className="h-3.5 w-3.5 mr-1.5" />
                              Publish Marks
                            </>
                          )}
                        </Button>

                        <div className="flex items-center gap-1.5">
                          <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className={styles.button.outline}
                          >
                            <Link to={`/teacher/academics/quizzes/${quiz._id}/submissions`}>
                              Grade & Submissions
                            </Link>
                          </Button>
                          <Button
                            asChild
                            size="icon"
                            variant="outline"
                            aria-label={`Edit ${quiz.title}`}
                          >
                            <Link to={`/teacher/academics/quizzes/edit/${quiz._id}`}>
                              <Edit className="h-4 w-4" />
                            </Link>
                          </Button>

                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="text-slate-500 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
                                aria-label={`Delete ${quiz.title}`}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>
                                  Delete "{quiz.title}"?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                  This permanently removes the quiz and all
                                  student submissions associated with it.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  className={styles.button.primary}
                                  onClick={() => handleDeleteQuiz(quiz._id)}
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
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
