/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  Plus,
  Trash2,
  Edit,
  Save,
  Calendar,
  X,
  AlertCircle,
  List,
  ArrowLeft,
} from "lucide-react";
import { getAllClasses } from "../../services/class.service";
import { getSubjectsByTeacher } from "../../services/subject.service";
import {
  createTask,
  deleteTaskById,
  getTeacherAssignments,
  getTeacherHomeworks,
  updateTaskById,
} from "../../services/task.service";
import TeacherTaskInfoModal from "../../components/teacher/task/TeacherTaskInfoModal";
import LoadingComponent from "@/components/common/LoadingComponent";

export default function TeacherTasks() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [editingId, setEditingId] = useState(null);
  const { type } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    questions: [""], // Array of questions
    subject: "",
    dueDate: "",
  });

  // Fetch all initial data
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
        if (homeworks) {
          setTasks(homeworks);
        }
      } else if (type === "assignment") {
        const assignments = await getTeacherAssignments(selectedClass);
        if (assignments) {
          setTasks(assignments);
        }
      }
    } else {
      return;
    }
  };

  useEffect(() => {
    setSelectedClass("");
    fetchInitialData();
  }, [type]);

  useEffect(() => {
    fetchHomeworksOrAssignments();
  }, [selectedClass, type]);

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Add new question
  const addQuestion = () => {
    setFormData((prev) => ({
      ...prev,
      questions: [...prev.questions, ""],
    }));
  };

  // Update question at index
  const updateQuestion = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.map((q, i) => (i === index ? value : q)),
    }));
  };

  // Remove question at index
  const removeQuestion = (index) => {
    if (formData.questions.length === 1) {
      toast.error("At least one question is required");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      questions: prev.questions.filter((_, i) => i !== index),
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      questions: [""],
      subject: "",
      dueDate: "",
    });
    // setSelectedClass(null);
    setEditingId(null);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (!formData.title) {
      toast.error("Please enter a title");
      return;
    }

    // Filter out empty questions
    const validQuestions = formData.questions.filter((q) => q.trim() !== "");

    if (validQuestions.length === 0) {
      toast.error("Please add at least one question");
      return;
    }

    if (!formData.subject) {
      toast.error("Please select a subject");
      return;
    }

    if (type === "assignment" && !formData.dueDate) {
      toast.error("Please select a due date for assignment");
      return;
    }

    if (editingId) {
      const task = {
        ...formData,
        questions: validQuestions,
        type,
        class: selectedClass,
      };
      await updateTaskById(editingId, task);
    } else {
      const newTask = {
        ...formData,
        questions: validQuestions,
        type,
        class: selectedClass,
      };
      await createTask(newTask);
    }

    resetForm();
    fetchHomeworksOrAssignments();
  };

  // Handle edit
  const handleEdit = (task) => {
    setFormData({
      title: task?.title,
      questions: task?.questions || [""],
      subject: task?.subject?._id || "",
      dueDate: task?.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    });
    setEditingId(task?._id);
    setSelectedClass(task?.class);
  };

  // Handle delete
  const handleDelete = async (taskId) => {
    const isDeleted = await deleteTaskById(taskId);
    if (isDeleted) {
      toast.success(
        `${type?.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`
      );
      fetchHomeworksOrAssignments();
    }
  };

  // Filter tasks by selected class and type
  const filteredTasks = tasks.filter(
    (task) => task.class === selectedClass && task.type === type
  );

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Loading State
  if (loading) {
    return <LoadingComponent />;
  }

  // Error State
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
            <div className="flex items-center gap-3">
              <Button
                className="bg-red-700 hover:bg-red-800 cursor-pointer rounded-lg h-10 w-10 flex items-center justify-center"
                onClick={() => navigate(-1)}
              >
                <ArrowLeft className="h-5 w-5 text-white" />
              </Button>
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  {type?.charAt(0)?.toUpperCase() + type?.slice(1)} Management
                </CardTitle>
                <p className="text-sm text-gray-600 mt-1">
                  Create and manage {type}s
                </p>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0 overflow-hidden pb-6">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Plus className="h-5 w-5 text-red-700" />
                  {editingId ? `Edit ${type}` : `Add New ${type}`}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Class Selection */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-gray-700">
                      Select Class <span className="text-red-700">*</span>
                    </Label>
                    <Select
                      value={selectedClass}
                      onValueChange={setSelectedClass}
                      disabled={editingId !== null}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Choose a class" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem key={cls._id} value={cls._id}>
                            {cls.className}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Subject Selection */}
                  {selectedClass && (
                    <div className="space-y-2">
                      <Label className="text-sm font-medium text-gray-700">
                        Select Subject <span className="text-red-700">*</span>
                      </Label>
                      <Select
                        value={formData.subject}
                        onValueChange={(value) =>
                          handleInputChange("subject", value)
                        }
                      >
                        <SelectTrigger className="border-gray-300">
                          <SelectValue placeholder="Choose a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((subj) => (
                            <SelectItem key={subj._id} value={subj._id}>
                              {subj.subjectName}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* Show form only when class is selected */}
                  {selectedClass && (
                    <>
                      {/* Title */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          Title <span className="text-red-700">*</span>
                        </Label>
                        <Input
                          type="text"
                          placeholder={`Enter ${type} title`}
                          value={formData.title}
                          onChange={(e) =>
                            handleInputChange("title", e.target.value)
                          }
                          className="border-gray-300"
                          required
                        />
                      </div>

                      {/* Questions */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <Label className="text-sm font-medium text-gray-700">
                            Questions <span className="text-red-700">*</span>
                          </Label>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={addQuestion}
                            className="border-gray-300 text-xs"
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add Question
                          </Button>
                        </div>

                        <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                          {formData.questions.map((question, index) => (
                            <div
                              key={index}
                              className="flex gap-2 items-start bg-gray-50 p-3 rounded-lg border border-gray-200"
                            >
                              <div className="shrink-0 w-6 h-6 bg-red-100 text-red-700 rounded-full flex items-center justify-center text-xs font-bold mt-2">
                                {index + 1}
                              </div>
                              <Input
                                type="text"
                                placeholder={`Question ${index + 1}`}
                                value={question}
                                onChange={(e) =>
                                  updateQuestion(index, e.target.value)
                                }
                                className="flex-1 border-gray-300"
                              />
                              {formData.questions.length > 1 && (
                                <Button
                                  type="button"
                                  size="icon"
                                  variant="ghost"
                                  onClick={() => removeQuestion(index)}
                                  className="shrink-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Due Date - Only show for assignments */}
                      {type === "assignment" && (
                        <div className="space-y-2">
                          <Label className="text-sm font-medium text-gray-700">
                            Due Date <span className="text-red-700">*</span>
                          </Label>
                          <Input
                            type="date"
                            value={formData.dueDate}
                            onChange={(e) =>
                              handleInputChange("dueDate", e.target.value)
                            }
                            className="border-gray-300"
                            min={new Date().toISOString().split("T")[0]}
                            required
                          />
                        </div>
                      )}

                      {/* Form Actions */}
                      <div className="flex gap-3 pt-4">
                        <Button
                          type="submit"
                          className="flex-1 bg-red-700 hover:bg-red-800"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          {editingId ? "Update" : "Add"}
                        </Button>
                        {editingId && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={resetForm}
                            className="border-gray-300"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Tasks Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm p-0 pb-6 overflow-hidden">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg">
                  {selectedClass
                    ? `${type.charAt(0).toUpperCase() + type.slice(1)} List (${
                        filteredTasks.length
                      })`
                    : `Select a class to view ${type}s`}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {selectedClass ? (
                  filteredTasks.length > 0 ? (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-gray-50">
                            <TableHead className="font-semibold">
                              Title
                            </TableHead>
                            <TableHead className="font-semibold">
                              Subject
                            </TableHead>
                            <TableHead className="font-semibold">
                              Questions
                            </TableHead>
                            {type === "assignment" && (
                              <TableHead className="font-semibold">
                                Due Date
                              </TableHead>
                            )}
                            <TableHead className="font-semibold text-center">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {filteredTasks.map((task) => (
                            <TableRow
                              key={task._id}
                              className="hover:bg-gray-50"
                            >
                              <TableCell>
                                <p className="font-medium text-gray-900">
                                  {task.title}
                                </p>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className="bg-gray-50 text-gray-700 border-gray-200"
                                >
                                  {task.subject?.subjectName}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className="bg-blue-50 text-blue-700 border-blue-200"
                                >
                                  <List className="h-3 w-3 mr-1" />
                                  {task.questions?.length || 0} questions
                                </Badge>
                              </TableCell>
                              {type === "assignment" && (
                                <TableCell>
                                  <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Calendar className="h-4 w-4" />
                                    {formatDate(task.dueDate)}
                                  </div>
                                </TableCell>
                              )}
                              <TableCell>
                                <div className="flex items-center justify-center gap-2">
                                  <TeacherTaskInfoModal task={task} />
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleEdit(task)}
                                    className="border-gray-300"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-red-300 text-red-700 hover:bg-red-50"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>
                                          Delete {type}
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to delete "
                                          {task.title}"? This action cannot be
                                          undone.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>
                                          Cancel
                                        </AlertDialogCancel>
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
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-gray-500">
                      <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                      <p>No {type}s found for this class</p>
                      <p className="text-sm mt-1">
                        Add your first {type} using the form
                      </p>
                    </div>
                  )
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <BookOpen className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>Please select a class to view {type}s</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
