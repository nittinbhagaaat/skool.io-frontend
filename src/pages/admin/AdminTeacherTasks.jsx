import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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
import { ArrowLeft, Edit, Trash2, Calendar, User, ListTodo } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  getAllTeacherTasks,
  createTeacherTask,
  updateTeacherTaskById,
  deleteTeacherTaskById,
} from "@/services/teacherTask.service";
import { getTeachersWithQuery } from "@/services/teacher.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import { Textarea } from "@/components/ui/textarea";
import AdminTaskViewModal from "@/components/admin/tasks/AdminViewTaskModal";

const initialFormState = {
  teacher: "",
  description: "",
  dueDate: "",
};

export default function AdminTeacherTasks() {
  const [teachers, setTeachers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeachers();
    fetchTasks();
  }, []);

  const fetchTeachers = async () => {
    try {
      const result = await getTeachersWithQuery();
      setTeachers(result || []);
    } catch {
      setTeachers([]);
    }
  };

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const result = await getAllTeacherTasks();
      setTasks(result || []);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.teacher || !form.description || !form.dueDate) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      if (isEditing) {
        await updateTeacherTaskById(editingId, {
          to: form.teacher,
          description: form.description,
          dueDate: form.dueDate,
        });
      } else {
        await createTeacherTask({
          to: form.teacher,
          description: form.description,
          dueDate: form.dueDate,
        });
      }
      fetchTasks();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch {
      // service error already handled
    }
  };

  const handleEdit = (task) => {
    setForm({
      teacher: task.to?._id || task.to,
      description: task.description,
      dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "",
    });
    setIsEditing(true);
    setEditingId(task._id);
  };

  const handleDelete = async (task) => {
    try {
      await deleteTeacherTaskById(task._id);
      fetchTasks();
      if (isEditing && editingId === task._id) {
        setForm(initialFormState);
        setIsEditing(false);
        setEditingId(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const displayTeacherName = (teacherIdOrObj) => {
    if (typeof teacherIdOrObj === "object" && teacherIdOrObj !== null) {
      return teacherIdOrObj.name ? teacherIdOrObj.name : "Unknown";
    }
    const found = teachers.find((t) => t._id === teacherIdOrObj);
    return found ? found.name : "Unknown";
  };

  const truncateText = (text, maxLength = 60) => {
    if (!text) return "N/A";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm p-0 overflow-hidden">
          <CardContent className="p-0">
            <div className="px-6 py-6">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Teacher Tasks Management
                  </h1>
                  <p className="text-sm text-gray-600 mt-1">
                    Assign and manage tasks for teachers
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0 overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 px-4 py-3">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <ListTodo className="h-5 w-5 text-red-700" />
                  {isEditing ? "Edit Task" : "Create New Task"}
                </h2>
              </div>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Assign To (Teacher) <span className="text-red-700">*</span>
                    </Label>
                    <Select
                      value={form.teacher}
                      onValueChange={(value) =>
                        handleFormChange("teacher", value)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        {teachers.length > 0 ? (
                          teachers.map((t) => (
                            <SelectItem key={t._id} value={t._id}>
                              {t.name}
                            </SelectItem>
                          ))
                        ) : (
                          <div className="px-3 py-2 text-sm text-muted-foreground">
                            No teachers available
                          </div>
                        )}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Task Description <span className="text-red-700">*</span>
                    </Label>
                    <Textarea
                      className="h-40 resize-none"
                      placeholder="Enter task description..."
                      value={form.description}
                      onChange={(e) =>
                        handleFormChange("description", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      Due Date <span className="text-red-700">*</span>
                    </Label>
                    <Input
                      type="date"
                      value={form.dueDate}
                      onChange={(e) =>
                        handleFormChange("dueDate", e.target.value)
                      }
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button
                      type="submit"
                      className="bg-red-700 flex-1 hover:bg-red-800 w-full"
                    >
                      {isEditing ? "Update Task" : "Create Task"}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="w-full flex-1"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm p-0 overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <ListTodo className="h-5 w-5 text-red-700" />
                    All Tasks
                  </h2>
                  <Badge variant="secondary" className="px-3 py-1">
                    {tasks.length} Total
                  </Badge>
                </div>
              </div>
              <CardContent className="p-0">
                {loading ? (
                  <div className="py-12">
                    <LoadingComponent />
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader className="bg-gray-50">
                        <TableRow>
                          <TableHead className="w-[5%]">#</TableHead>
                          <TableHead className="w-[20%]">Teacher</TableHead>
                          <TableHead className="w-[40%]">Description</TableHead>
                          <TableHead className="w-[15%]">Due Date</TableHead>
                          <TableHead className="w-[20%] text-center">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tasks.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center py-12"
                            >
                              <div className="flex flex-col items-center gap-2">
                                <ListTodo className="h-12 w-12 text-gray-300" />
                                <p className="text-gray-500 font-medium">
                                  No tasks found
                                </p>
                                <p className="text-sm text-gray-400">
                                  Create your first task using the form
                                </p>
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : (
                          tasks.map((task, idx) => (
                            <TableRow
                              key={task._id}
                              className="hover:bg-gray-50"
                            >
                              <TableCell className="font-medium text-gray-500">
                                {idx + 1}
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                                    <User className="h-4 w-4 text-purple-600" />
                                  </div>
                                  <span className="font-medium text-gray-900">
                                    {displayTeacherName(task.to)}
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell>
                                <p className="text-sm text-gray-700 line-clamp-2">
                                  {truncateText(task.description, 40)}
                                </p>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Calendar className="h-4 w-4 text-amber-600" />
                                  {formatDate(task.dueDate)}
                                </div>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center justify-center gap-2">
                                  <AdminTaskViewModal
                                    task={task}
                                    displayTeacherName={displayTeacherName}
                                  />
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleEdit(task)}
                                    className="border-blue-300 text-blue-600 hover:bg-blue-50"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                  <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="border-red-300 text-red-600 hover:bg-red-50"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                      <AlertDialogHeader>
                                        <AlertDialogTitle>
                                          Delete Task
                                        </AlertDialogTitle>
                                        <AlertDialogDescription>
                                          Are you sure you want to delete this
                                          task? This action cannot be undone.
                                        </AlertDialogDescription>
                                      </AlertDialogHeader>
                                      <AlertDialogFooter>
                                        <AlertDialogCancel>
                                          Cancel
                                        </AlertDialogCancel>
                                        <AlertDialogAction
                                          onClick={() => handleDelete(task)}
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
                          ))
                        )}
                      </TableBody>
                    </Table>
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
