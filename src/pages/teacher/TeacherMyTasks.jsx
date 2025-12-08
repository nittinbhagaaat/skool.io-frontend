import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by description or session..."
                  className="pl-10 focus:border-red-400"
                />
              </div>
            </div>

            {/* Results Badge */}
            <Badge variant="secondary" className="px-3 py-2 flex items-center gap-1">
              <ListTodo className="h-3 w-3" />
              {filteredTasks.length} task(s)
            </Badge>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {filteredTasks.length > 0 ? (
            <div className="overflow-x-auto">
              <Table className="w-full">
                <TableHeader className="bg-gray-50 border-b border-gray-200">
                  <TableRow>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm w-[40%]">
                      Task Description
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm w-[20%]">
                      Due Date
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm w-[20%]">
                      Session
                    </TableHead>
                    <TableHead className="text-center py-4 px-6 font-semibold text-gray-700 text-sm w-[20%]">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {filteredTasks.map((task) => (
                    <TableRow
                      key={task._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Task Description */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-start gap-2">
                          <ListTodo className="h-4 w-4 text-gray-400 mt-1 shrink-0" />
                          <div className="space-y-1">
                            <div className="text-sm text-gray-900 line-clamp-2">
                              {truncateText(task.description, 40)}
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      {/* Due Date */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4 text-amber-600" />
                          <span className="font-medium">
                            {formatDate(task.dueDate)}
                          </span>
                        </div>
                      </TableCell>

                      {/* Session */}
                      <TableCell className="py-4 px-6">
                        <Badge
                          variant="outline"
                          className="bg-blue-50 text-blue-700 border-blue-200"
                        >
                          <BookOpen className="h-3 w-3 mr-1" />
                          {task.session || "N/A"}
                        </Badge>
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center justify-center">
                          <TeacherTaskViewModal task={task} />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ListTodo className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Tasks Found
              </h3>
              <p className="text-gray-600 max-w-md mx-auto">
                {searchQuery
                  ? "No tasks match your search criteria. Try adjusting your filters."
                  : "You don't have any tasks assigned yet. Check back later for new assignments."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherMyTasks;
