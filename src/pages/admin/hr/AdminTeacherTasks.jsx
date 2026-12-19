import { useState, useEffect } from "react";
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
import { Edit, Trash2, Calendar, User, ListTodo, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  getAllTeacherTasks,
  createTeacherTask,
  updateTeacherTaskById,
  deleteTeacherTaskById,
} from "@/services/teacherTask.service";
import { getTeachersWithQuery } from "@/services/teacher.service";
import DataTable from "@/components/common/DataTable";
import { Textarea } from "@/components/ui/textarea";
import AdminTaskViewModal from "@/components/admin/tasks/AdminViewTaskModal";
import AdminTeacherTaskHeader from "@/components/admin/hr/teachertask/AdminTeacherTaskHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import Modal from "@/components/common/Modal";
import { getPrimaryColor } from "@/theme";

const initialFormState = {
  teacher: "",
  description: "",
  dueDate: "",
};

export default function AdminTeacherTasks() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [teachers, setTeachers] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("hr");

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

  const handleOpenAddModal = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
    setIsFormModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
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
      handleCloseModal();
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
    setIsFormModalOpen(true);
  };

  const handleDelete = async (task) => {
    try {
      await deleteTeacherTaskById(task._id);
      fetchTasks();
      if (isEditing && editingId === task._id) {
        handleCloseModal();
      }
    } catch (error) {
      console.log(error);
    }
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
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminTeacherTaskHeader />

        {/* TOP ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Teacher Tasks</h2>
            <p className="text-xs text-gray-500">Assign, manage, and track teacher assignments.</p>
          </div>

          {canAdd && (
            <Button
              onClick={handleOpenAddModal}
              style={{ backgroundColor: primaryColor }}
              className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Assign Task
            </Button>
          )}
        </div>

        {/* FULL WIDTH TASK TABLE */}
        <DataTable
          title="All Tasks"
          titleIcon={<ListTodo className="h-4 w-4" />}
          headerBadge={`${tasks.length} Total`}
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {index + 1}
                </span>
              ),
            },
            {
              key: "teacher",
              label: "Teacher",
              render: (row) => (
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                    <User className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="font-medium text-sm text-gray-900">
                    {displayTeacherName(row.to)}
                  </span>
                </div>
              ),
            },
            {
              key: "description",
              label: "Description",
              render: (row) => (
                <p className="text-xs text-gray-700 line-clamp-2">
                  {truncateText(row.description, 50)}
                </p>
              ),
            },
            {
              key: "dueDate",
              label: "Due Date",
              render: (row) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-amber-600" />
                  {formatDate(row.dueDate)}
                </div>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "w-32 text-center",
              className: "text-center",
              render: (row) => (
                <div className="flex items-center justify-center gap-1.5">
                  <AdminTaskViewModal
                    task={row}
                    displayTeacherName={displayTeacherName}
                  />
                  {canEdit && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(row)}
                      className="h-8 w-8 p-0 border-blue-300 text-blue-600 hover:bg-blue-50"
                      title="Edit"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {canDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 w-8 p-0 border-red-300 text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Task</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this task? This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(row)}
                            className="bg-red-700 hover:bg-red-800"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              ),
            },
          ]}
          data={tasks}
          isLoading={loading}
          itemsPerPage={8}
          emptyMessage="No tasks found. Click 'Assign Task' to assign your first task."
          emptyIcon={<ListTodo className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />

        {/* TASK FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={isEditing ? "Edit Task" : "Assign New Task"}
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Assign To (Teacher) <span className="text-red-500">*</span>
              </Label>
              <Select
                value={form.teacher}
                onValueChange={(value) => handleFormChange("teacher", value)}
              >
                <SelectTrigger className="h-9 text-xs border-gray-300">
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
                    <div className="px-3 py-2 text-xs text-muted-foreground">
                      No teachers available
                    </div>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Task Description <span className="text-red-500">*</span>
              </Label>
              <Textarea
                className="h-32 resize-none text-xs border-gray-300"
                placeholder="Enter detailed task description..."
                value={form.description}
                onChange={(e) => handleFormChange("description", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Due Date <span className="text-red-500">*</span>
              </Label>
              <Input
                type="date"
                value={form.dueDate}
                onChange={(e) => handleFormChange("dueDate", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Close
              </Button>
              <Button
                type="submit"
                disabled={loading}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {isEditing ? "Update Task" : "Assign Task"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
