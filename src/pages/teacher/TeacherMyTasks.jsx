import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import {
  ArrowLeft,
  Search,
  RefreshCw,
  Calendar,
  ListTodo,
  BookOpen,
} from "lucide-react";
import LoadingComponent from "@/components/common/LoadingComponent";
import { getMyTasks } from "@/services/teacherTask.service";
import TeacherTaskViewModal from "@/components/teacher/my_task/TeacherTaskViewModal";

const TeacherMyTasks = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch tasks assigned to this teacher
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getMyTasks();
      setTasks(data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Filter tasks
  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (task) =>
          task?.description?.toLowerCase().includes(query) ||
          task?.session?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [tasks, searchQuery]);

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Truncate text
  const truncateText = (text, maxLength = 50) => {
    if (!text) return "N/A";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
                  <p className="text-xs text-gray-500">
                    View and manage tasks assigned to you
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={fetchTasks}
                className="hover:bg-gray-50"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Tasks Table */}
        <DataTable
          title="Assigned Tasks"
          titleIcon={<ListTodo className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredTasks.length} Tasks`}
          headerActions={
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search description, session..."
                className="pl-9 h-8 text-xs bg-white border-gray-200"
              />
            </div>
          }
          columns={[
            {
              key: "description",
              label: "Task Description",
              render: (task) => (
                <div className="flex items-start gap-2">
                  <ListTodo className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
                  <div className="text-sm font-medium text-gray-900 line-clamp-2">
                    {task.description || "N/A"}
                  </div>
                </div>
              ),
            },
            {
              key: "dueDate",
              label: "Due Date",
              render: (task) => (
                <div className="flex items-center gap-1.5 text-xs text-amber-700 font-semibold">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{formatDate(task.dueDate)}</span>
                </div>
              ),
            },
            {
              key: "session",
              label: "Session",
              render: (task) => (
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 text-xs">
                  <BookOpen className="h-3 w-3 mr-1" />
                  {task.session || "N/A"}
                </Badge>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "text-center",
              className: "text-center",
              render: (task) => (
                <div className="flex items-center justify-center">
                  <TeacherTaskViewModal task={task} />
                </div>
              ),
            },
          ]}
          data={filteredTasks}
          isLoading={loading}
          emptyMessage={
            searchQuery
              ? "No tasks match your search criteria."
              : "You don't have any tasks assigned yet."
          }
          emptyIcon={<ListTodo className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />
      </div>
    </div>
  );
};

export default TeacherMyTasks;
