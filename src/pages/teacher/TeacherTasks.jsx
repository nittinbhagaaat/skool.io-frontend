/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  Loader2,
  AlertCircle,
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

export default function TeacherTasks() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [editingId, setEditingId] = useState(null);
  const { type } = useParams();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "",
    dueDate: "",
  });

  // Fetch all initial data
  const fetchInitialData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch classes and subjects in parallel
      const [classesData, subjectsData] = await Promise.all([
        getAllClasses(),
        getSubjectsByTeacher(),
      ]);

      console.log("Classes:", classesData);
      console.log("Subjects:", subjectsData);

      // Handle classes data
      if (classesData && classesData.length > 0) {
        setClasses(classesData);
      }

      // Handle subjects data
      if (subjectsData && subjectsData.length > 0) {
        setSubjects(subjectsData);
      }

      // TODO: Fetch homeworks/assignments when endpoint is ready
      // const homeworksData = await getHomeworksByTeacher(type);
      // setHomeworks(homeworksData);
    } catch (error) {
      console.error("Error fetching initial data:", error);
      setError("Failed to load data. Please try again.");
      toast.error("Failed to load data");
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

  // Reset form
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      subject: "",
      dueDate: "",
    });
    setSelectedClass(null);
    setEditingId(null);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedClass) {
      toast.error("Please select a class");
      return;
    }

    if (!formData.title || !formData.description) {
      toast.error("Please fill in all required fields");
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
        type,
        class: selectedClass,
      };
      const isUpdated = await updateTaskById(editingId, task);
      if (isUpdated) {
        toast.success(
          `${
            type.charAt(0).toUpperCase() + type.slice(1)
          } updated successfully!`
        );
      }
    } else {
      const newTask = {
        ...formData,
        type,
        class: selectedClass,
      };
      console.log(newTask);
      const isCreated = await createTask(newTask);
      if (isCreated) {
        toast.success(
          `${type.charAt(0).toUpperCase() + type.slice(1)} added successfully!`
        );
      }
    }

    resetForm();
  };

  // Handle edit
  const handleEdit = (task) => {
    setFormData({
      title: task?.title,
      description: task?.description,
      subject: task?.subject?._id || "",
      dueDate: task?.dueDate || "",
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

  // Filter homeworks by selected class and type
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
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="h-16 w-16 animate-spin text-red-700 mx-auto" />
          <h2 className="text-xl font-semibold text-gray-900">
            Loading {type}s...
          </h2>
        </div>
      </div>
    );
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
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-red-700 rounded-lg h-10 w-10 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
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

                      {/* Description */}
                      <div className="space-y-2">
                        <Label className="text-sm font-medium text-gray-700">
                          Description <span className="text-red-700">*</span>
                        </Label>
                        <Textarea
                          placeholder={`Enter ${type} description`}
                          value={formData.description}
                          onChange={(e) =>
                            handleInputChange("description", e.target.value)
                          }
                          className="border-gray-300 min-h-[100px]"
                          required
                        />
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

          {/* Right Side - Homeworks Table */}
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
                                <div>
                                  <p className="font-medium text-gray-900">
                                    {task.title}
                                  </p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  variant="outline"
                                  className="bg-gray-50 text-gray-700 border-gray-200"
                                >
                                  {task.subject?.subjectName}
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
