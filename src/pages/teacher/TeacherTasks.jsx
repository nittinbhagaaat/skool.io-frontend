/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import CommonHeader from "@/components/common/CommonHeader";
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
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  ClipboardList,
  Plus,
  Trash2,
  Edit,
  Calendar,
  AlertCircle,
  List,
} from "lucide-react";
import { getAllClasses } from "../../services/class.service";
import { getSubjectsByTeacher } from "../../services/subject.service";
import {
  deleteTaskById,
  getTeacherAssignments,
  getTeacherHomeworks,
} from "../../services/task.service";
import TeacherTaskInfoModal from "../../components/teacher/task/TeacherTaskInfoModal";
import TeacherTaskFormModal from "../../components/teacher/task/TeacherTaskFormModal";
import LoadingComponent from "@/components/common/LoadingComponent";
import { updateUrlSearchParams, useQueryParam } from "@/hooks/useSearchQueryState";
import { formatClassLabel } from "@/utils/formatClassLabel";

export default function TeacherTasks() {
  const { type: routeType } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const resolvedType =
    routeType === "assignment" || searchParams.get("type") === "assignment"
      ? "assignment"
      : "homework";
  const type = resolvedType;

  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [selectedClass, setSelectedClass] = useQueryParam("class", "");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const fetchInitialData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [classesData, subjectsData] = await Promise.all([
        getAllClasses(),
        getSubjectsByTeacher(),
      ]);

      if (classesData && classesData.length > 0) {
        setClasses(classesData);
      }

      if (subjectsData && subjectsData.length > 0) {
        setSubjects(subjectsData);
      }
    } catch (error) {
      console.error("Error fetching initial data:", error);
      setError("Failed to load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchHomeworksOrAssignments = async () => {
    if (selectedClass && type) {
      if (type === "homework") {
        const homeworks = await getTeacherHomeworks(selectedClass);
        setTasks(homeworks || []);
      } else {
        const assignments = await getTeacherAssignments(selectedClass);
        setTasks(assignments || []);
      }
    } else {
      setTasks([]);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    fetchHomeworksOrAssignments();
  }, [selectedClass, type]);

  const handleTypeSwitch = (nextType) => {
    if (nextType === type) return;
    if (routeType) {
      const query = selectedClass ? `?class=${encodeURIComponent(selectedClass)}` : "";
      navigate(`/teacher/academics/tasks/${nextType}${query}`);
    } else {
      updateUrlSearchParams(setSearchParams, {
        type: nextType === "homework" ? "" : nextType,
      });
    }
  };

  const handleOpenCreateModal = () => {
    if (!selectedClass) {
      toast.error("Please select a class first");
      return;
    }
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDelete = async (taskId) => {
    const isDeleted = await deleteTaskById(taskId);
    if (isDeleted) {
      toast.success(
        `${type?.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`
      );
      fetchHomeworksOrAssignments();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formattedType = type ? type.charAt(0).toUpperCase() + type.slice(1) : "Task";

  if (loading) {
    return <LoadingComponent />;
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-700 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Unable to Load Data
            </h2>
            <p className="text-sm text-gray-600 mb-4">{error}</p>
            <Button
              onClick={fetchInitialData}
              className="bg-red-700 hover:bg-red-800"
            >
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Header */}
        <CommonHeader
          title={`Student Tasks — ${formattedType}`}
          description="Switch between Homework and Assignments and upload tasks for your classes."
          elements={[
            <Button
              key="add-task-btn"
              variant="primary"
              size="sm"
              onClick={handleOpenCreateModal}
            >
              <Plus className="h-4 w-4" /> Upload {formattedType}
            </Button>,
          ]}
        />

        {/* Task Type Tabs & Class Selector */}
        <Card className="border border-gray-200 shadow-xs bg-white rounded-xl">
          <CardContent className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-gray-600 block">
                  Task Category
                </Label>
                <div
                  role="tablist"
                  aria-label="Student task categories"
                  className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-1 gap-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={type === "homework"}
                    onClick={() => handleTypeSwitch("homework")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      type === "homework"
                        ? "bg-[var(--color-primary)] text-white shadow-xs"
                        : "text-gray-700 hover:bg-white"
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Homework
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={type === "assignment"}
                    onClick={() => handleTypeSwitch("assignment")}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      type === "assignment"
                        ? "bg-[var(--color-primary)] text-white shadow-xs"
                        : "text-gray-700 hover:bg-white"
                    }`}
                  >
                    <ClipboardList className="h-3.5 w-3.5" />
                    Assignments
                  </button>
                </div>
              </div>

              <div className="w-full sm:w-72">
                <Label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Select Class <span className="text-[var(--color-primary)]">*</span>
                </Label>
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="border-gray-300 w-full">
                    <SelectValue placeholder="Choose a class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classes.map((cls) => (
                      <SelectItem key={cls._id} value={cls._id}>
                        {formatClassLabel(cls)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks Table */}
        <DataTable
          title={`${formattedType} List`}
          titleIcon={<BookOpen className="h-4 w-4 text-red-700" />}
          headerBadge={selectedClass ? `${tasks.length} ${formattedType}s` : undefined}
          columns={[
            {
              key: "title",
              label: "Title",
              render: (task) => (
                <p className="font-bold text-sm text-gray-900">{task.title}</p>
              ),
            },
            {
              key: "subject",
              label: "Subject",
              render: (task) => (
                <Badge
                  variant="outline"
                  className="bg-gray-50 text-gray-700 border-gray-200 text-xs font-semibold"
                >
                  {task.subject?.subjectName || "N/A"}
                </Badge>
              ),
            },
            {
              key: "questions",
              label: "Questions",
              render: (task) => (
                <Badge
                  variant="outline"
                  className="bg-blue-50 text-blue-800 border-blue-200 text-xs font-semibold"
                >
                  <List className="h-3 w-3 mr-1" />
                  {task.questions?.length || 0} questions
                </Badge>
              ),
            },
            ...(type === "assignment"
              ? [
                  {
                    key: "dueDate",
                    label: "Due Date",
                    render: (task) => (
                      <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold">
                        <Calendar className="h-3.5 w-3.5 text-amber-600" />
                        {formatDate(task.dueDate)}
                      </div>
                    ),
                  },
                ]
              : []),
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-center",
              className: "text-center",
              render: (task) => (
                <div className="flex items-center justify-center gap-1.5">
                  <TeacherTaskInfoModal task={task} />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleOpenEditModal(task)}
                    className="h-8 text-xs border-gray-300 text-gray-700 hover:bg-gray-50 p-1.5"
                  >
                    <Edit className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline ml-1">Edit</span>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 text-xs border-red-200 text-red-600 hover:bg-red-50 p-1.5"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>
                          Delete {formattedType}
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{task.title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(task._id)}
                          className="bg-red-700 hover:bg-red-800"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ),
            },
          ]}
          data={selectedClass ? tasks : []}
          isLoading={loading}
          emptyMessage={
            selectedClass
              ? `No ${type}s found for this class. Click "Add New ${formattedType}" to create one.`
              : `Please select a class above to view ${type}s.`
          }
          emptyIcon={<BookOpen className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />

        {/* Task Form Modal for Create & Edit */}
        <TeacherTaskFormModal
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          editTask={editingTask}
          type={type}
          classes={classes}
          subjects={subjects}
          initialClass={selectedClass}
          onSuccess={fetchHomeworksOrAssignments}
        />
      </div>
    </div>
  );
}
