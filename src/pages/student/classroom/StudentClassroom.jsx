import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  BookOpen,
  ClipboardList,
  FileText,
  GraduationCap,
  RefreshCw,
  Search,
  User,
} from "lucide-react";
import { getStudentClassroomSubjects } from "@/services/quiz.service";
import { formatClassLabel } from "@/utils/formatClassLabel";
import { useQueryParam } from "@/hooks/useSearchQueryState";
import styles from "@/theme/styles";

export default function StudentClassroom({ defaultTab = "quizzes" }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [classroom, setClassroom] = useState({ classInfo: null, subjects: [] });
  const [search, setSearch] = useQueryParam("search", "");

  const fetchSubjects = async () => {
    setLoading(true);
    try {
      const data = await getStudentClassroomSubjects();
      setClassroom(data || { classInfo: null, subjects: [] });
    } catch (error) {
      console.error("Failed to fetch classroom subjects:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const filteredSubjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = classroom?.subjects || [];
    if (!query) return list;
    return list.filter(
      (sub) =>
        sub.subjectName?.toLowerCase().includes(query) ||
        sub.subjectCode?.toLowerCase().includes(query) ||
        sub.teacher?.name?.toLowerCase().includes(query)
    );
  }, [classroom, search]);

  if (loading) {
    return <LoadingComponent />;
  }

  const { classInfo, subjects = [] } = classroom;

  const pageTitle =
    defaultTab === "homework"
      ? "Classroom • Homework & Assignments"
      : defaultTab === "quizzes" && window.location.pathname.endsWith("/quizzes")
      ? "Classroom • Quizzes"
      : "Classroom";

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <CommonHeader
          title={pageTitle}
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={fetchSubjects}
            >
              <RefreshCw className="h-4 w-4 mr-1.5" />
              Refresh
            </Button>,
          ]}
        />

        {/* Class Summary & Filter Bar */}
        <Card className={styles.cardPadded}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <GraduationCap className="h-4 w-4 text-[var(--color-primary)]" />
                  {formatClassLabel(classInfo, { prefixClass: true }) ||
                    "Your Classroom Subjects"}
                </span>
                {classInfo?.classTeacher?.name && (
                  <Badge variant="outline" className="text-xs">
                    Class Teacher: {classInfo.classTeacher.name}
                  </Badge>
                )}
                <Badge variant="outline" className={styles.badge.primary}>
                  {subjects.length} {subjects.length === 1 ? "Subject" : "Subjects"}
                </Badge>
              </div>
              <p className="text-xs text-slate-500">
                Select a subject to view its quizzes, homework, and assignments.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search subjects or teachers..."
                className="pl-9"
              />
            </div>
          </div>
        </Card>

        {filteredSubjects.length === 0 ? (
          <Card className={styles.cardPadded}>
            <div className="text-center py-10 space-y-2">
              <BookOpen className="h-10 w-10 text-slate-300 mx-auto" />
              <h3 className="text-base font-semibold text-slate-900">
                {subjects.length === 0
                  ? "No subjects assigned to your class yet"
                  : "No matching subjects found"}
              </h3>
              <p className="text-sm text-slate-500">
                {subjects.length === 0
                  ? "Once subjects are assigned to your class, they will appear here."
                  : "Try clearing or changing your search filter."}
              </p>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSubjects.map((sub) => (
              <Card
                key={sub._id}
                role="button"
                tabIndex={0}
                onClick={() =>
                  navigate(
                    `/student/classroom/subject/${sub._id}?tab=${defaultTab}`
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    navigate(
                      `/student/classroom/subject/${sub._id}?tab=${defaultTab}`
                    );
                  }
                }}
                className={`${styles.card} cursor-pointer transition-all hover:shadow-md hover:border-[var(--color-primary)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30`}
              >
                <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                          <BookOpen className="h-4 w-4 text-[var(--color-primary)]" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-slate-900 truncate">
                            {sub.subjectName}
                          </h3>
                          {sub.subjectCode && (
                            <span className="text-xs font-medium text-slate-500">
                              Code: {sub.subjectCode}
                            </span>
                          )}
                        </div>
                      </div>
                      {sub.openQuizzesCount > 0 && (
                        <Badge
                          variant="outline"
                          className="bg-emerald-50 text-emerald-700 border-emerald-200 shrink-0 text-[11px]"
                        >
                          {sub.openQuizzesCount} Live Quiz
                        </Badge>
                      )}
                    </div>

                    {sub.description && (
                      <p className="text-xs text-slate-600 line-clamp-2">
                        {sub.description}
                      </p>
                    )}

                    <div className="flex items-center gap-1.5 text-xs text-slate-600">
                      <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">
                        {sub.teacher?.name
                          ? `Teacher: ${sub.teacher.name}`
                          : "Teacher not assigned"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-lg bg-slate-50 px-2 py-2">
                        <div className="text-sm font-bold text-slate-900 flex items-center justify-center gap-1">
                          <ClipboardList className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {sub.quizzesCount}
                        </div>
                        <p className="text-[11px] text-slate-500">Quizzes</p>
                      </div>
                      <div className="rounded-lg bg-slate-50 px-2 py-2">
                        <div className="text-sm font-bold text-slate-900 flex items-center justify-center gap-1">
                          <BookOpen className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {sub.homeworksCount}
                        </div>
                        <p className="text-[11px] text-slate-500">Homework</p>
                      </div>
                      <div className="rounded-lg bg-slate-50 px-2 py-2">
                        <div className="text-sm font-bold text-slate-900 flex items-center justify-center gap-1">
                          <FileText className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                          {sub.assignmentsCount}
                        </div>
                        <p className="text-[11px] text-slate-500">
                          Assignments
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-primary)]">
                      <span>Open Subject Classroom</span>
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
