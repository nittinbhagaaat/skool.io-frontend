import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  getAllTeacherTasks,
  createTeacherTask,
  updateTeacherTaskById,
  deleteTeacherTaskById,
} from "@/services/teacherTask.service";
import { getAllTeachers } from "@/services/teacher.service";
import LoadingComponent from "@/components/common/LoadingComponent";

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
      const result = await getAllTeachers();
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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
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
                  Teacher Tasks
                </h1>
                <p className="text-sm text-gray-600">
                  Assign tasks to teachers
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  {isEditing ? "Edit Task" : "Add Task"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>To (Teacher) *</Label>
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
                    <Label>Description *</Label>
                    <Input
                      type="text"
                      value={form.description}
                      onChange={(e) =>
                        handleFormChange("description", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Due Date *</Label>
                    <Input
                      type="date"
                      value={form.dueDate}
                      onChange={(e) =>
                        handleFormChange("dueDate", e.target.value)
                      }
                    />
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button
                      type="submit"
                      className="bg-red-700 flex-col sm:flex-row flex-1 hover:bg-red-800 w-full"
                    >
                      {isEditing ? "Update Task" : "Add Task"}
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
            <Card className="shadow-sm p-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Task Log
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  {loading ? (
                    <LoadingComponent />
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>#</TableHead>
                          <TableHead>To (Teacher)</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Due Date</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {tasks.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={5}
                              className="text-center text-gray-400"
                            >
                              No tasks found.
                            </TableCell>
                          </TableRow>
                        ) : (
                          tasks.map((task, idx) => (
                            <TableRow key={task._id}>
                              <TableCell>{idx + 1}</TableCell>
                              <TableCell>
                                {displayTeacherName(task.to)}
                              </TableCell>
                              <TableCell>{task.description}</TableCell>
                              <TableCell>
                                {task.dueDate ? task.dueDate.slice(0, 10) : ""}
                              </TableCell>
                              <TableCell className="text-right">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(task)}
                                  className="border-blue-600 text-blue-600 mr-2"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDelete(task)}
                                  className="border-red-600 text-red-600"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
