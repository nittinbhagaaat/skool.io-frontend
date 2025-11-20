import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  ArrowLeft,
  Search,
  RefreshCw,
  CheckCircle,
  Clock,
  AlertCircle,
  Calendar,
  ListTodo,
} from "lucide-react";
import { toast } from "sonner";
import LoadingComponent from "@/components/common/LoadingComponent";
import { getMyTasks } from "@/services/teacherTask.service";

const TeacherMyTasks = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");

  // Fetch tasks assigned to this teacher
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await getMyTasks();
      setTasks(data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      toast.error("Failed to fetch tasks");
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

    // Filter by status
    // if (statusFilter !== "all") {
    //   filtered = filtered.filter((task) => task.status === statusFilter);
    // }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (task) =>
        //   task?.title?.toLowerCase().includes(query) ||
          task?.description?.toLowerCase().includes(query)
        //   task?.category?.toLowerCase().includes(query)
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

  // Get status badge
  //   const getStatusBadge = (status) => {
  //     const statusConfig = {
  //       pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock },
  //       "in-progress": {
  //         color: "bg-blue-100 text-blue-800",
  //         icon: AlertCircle,
  //       },
  //       completed: { color: "bg-green-100 text-green-800", icon: CheckCircle },
  //       overdue: { color: "bg-red-100 text-red-800", icon: AlertCircle },
  //     };

  //     const config = statusConfig[status] || statusConfig.pending;
  //     const Icon = config.icon;

  //     return (
  //       <Badge variant="secondary" className={config.color}>
  //         <Icon className="h-3 w-3 mr-1" />
  //         {status?.charAt(0).toUpperCase() + status?.slice(1).replace("-", " ")}
  //       </Badge>
  //     );
  //   };

  // Get priority badge
  //   const getPriorityBadge = (priority) => {
  //     const priorityConfig = {
  //       low: "bg-gray-100 text-gray-800",
  //       medium: "bg-orange-100 text-orange-800",
  //       high: "bg-red-100 text-red-800",
  //     };

  //     return (
  //       <Badge
  //         variant="secondary"
  //         className={priorityConfig[priority] || priorityConfig.low}
  //       >
  //         {priority?.charAt(0).toUpperCase() + priority?.slice(1) || "Low"}
  //       </Badge>
  //     );
  //   };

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
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Status Filter */}
            {/* <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Pending
                  </div>
                </SelectItem>
                <SelectItem value="in-progress">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    In Progress
                  </div>
                </SelectItem>
                <SelectItem value="completed">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Completed
                  </div>
                </SelectItem>
                <SelectItem value="overdue">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Overdue
                  </div>
                </SelectItem>
              </SelectContent>
            </Select> */}

            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by description..."
                  className="pl-10 focus:border-red-400"
                />
              </div>
            </div>

            {/* Results Badge */}
            <Badge variant="secondary" className="px-3 py-2">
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
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Task
                    </TableHead>
                    {/* <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Category
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Priority
                    </TableHead> */}
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Due Date
                    </TableHead>
                    <TableHead className="text-left py-4 px-6 font-semibold text-gray-700 text-sm">
                      Session
                    </TableHead>
                    {/* <TableHead className="text-right py-4 px-6 font-semibold text-gray-700 text-sm">
                      Actions
                    </TableHead> */}
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-y divide-gray-100">
                  {filteredTasks.map((task) => (
                    <TableRow
                      key={task._id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      {/* Task Info */}
                      <TableCell className="py-4 px-6">
                        <div className="space-y-1">
                          <div className="font-semibold text-gray-900">
                            {task.description || "No description"}
                          </div>
                          {/* <div className="text-sm text-gray-500 line-clamp-2">
                            {task.description || "No description"}
                          </div> */}
                        </div>
                      </TableCell>

                      {/* Category */}
                      {/* <TableCell className="py-4 px-6">
                        <Badge variant="outline" className="capitalize">
                          {task.category || "General"}
                        </Badge>
                      </TableCell> */}

                      {/* Priority */}
                      {/* <TableCell className="py-4 px-6">
                        {getPriorityBadge(task.priority)}
                      </TableCell> */}

                      {/* Due Date */}
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Calendar className="h-4 w-4" />
                          {formatDate(task.dueDate)}
                        </div>
                      </TableCell>

                      {/* Status */}
                      {/* <TableCell className="py-4 px-6">
                        {getStatusBadge(task.status)}
                      </TableCell> */}

                      <TableCell className="py-4 px-6">
                        {task.session || "No description"}
                      </TableCell>

                      {/* Actions */}
                      {/* <TableCell className="py-4 px-6">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              navigate(`/teacher/tasks/${task._id}`)
                            }
                            className="border-gray-300 hover:bg-gray-50"
                          >
                            View Details
                          </Button>
                        </div>
                      </TableCell> */}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <ListTodo className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Tasks Found
              </h3>
              <p className="text-gray-600">
                {searchQuery
                  ? "No tasks match your search criteria."
                  : "You don't have any tasks assigned yet."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherMyTasks;
