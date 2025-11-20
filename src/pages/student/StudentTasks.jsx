import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Calendar,
  Loader2,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import StudentTaskInfoModal from "../../components/student/task/StudentTaskInfoModal";
import { getStudentTasks } from "../../services/task.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import { useNavigate } from "react-router-dom";

export default function StudentTasks() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [typeFilter, setTypeFilter] = useState("all");
  const navigate = useNavigate();

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getStudentTasks();
      setTasks(response || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setError("Failed to load tasks");
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    if (typeFilter === "all") return tasks;
    return tasks.filter((task) => task.type === typeFilter);
  }, [tasks, typeFilter]);

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const getTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case "homework":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "assignment":
        return "bg-purple-100 text-purple-800 border-purple-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleBack = ()=>{
    navigate(-1);
  }

  // Loading State
  if (loading) {
    return (
      <LoadingComponent />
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
              Unable to Load Tasks
            </h2>
            <p className="text-sm text-gray-600 mb-4">{error}</p>
            <Button
              onClick={fetchTasks}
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
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    View Tasks
                  </h1>
                  <p className="text-xs text-gray-500">
                    View your assignments and homeworks
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant={"outline"}
                  onClick={fetchTasks}
                >
                  <RefreshCw className="h-4 w-4" /> Refresh
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Table */}
        <Card className="shadow-sm p-0 overflow-hidden pb-6">
          <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <span>All Tasks</span>
                <Badge variant="secondary">{filteredTasks.length} tasks</Badge>
              </CardTitle>

              {/* Type Filter */}
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-40 border-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="homework">Homework</SelectItem>
                  <SelectItem value="assignment">Assignment</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            {filteredTasks.length === 0 ? (
              <div className="p-12 text-center">
                <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No Tasks Found
                </h3>
                <p className="text-gray-600">
                  {typeFilter !== "all"
                    ? `No ${typeFilter}s available.`
                    : "You don't have any tasks at the moment."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-gray-50">
                      <TableHead className="font-semibold">Title</TableHead>
                      <TableHead className="font-semibold">Subject</TableHead>
                      <TableHead className="font-semibold">Type</TableHead>
                      <TableHead className="font-semibold">
                        Assigned Date
                      </TableHead>
                      <TableHead className="font-semibold hidden sm:table-cell">
                        Due Date
                      </TableHead>
                      <TableHead className="font-semibold text-center">
                        Action
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTasks.map((task) => (
                      <TableRow
                        key={task._id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        {/* Title */}
                        <TableCell className="font-medium max-w-xs">
                          <p className="truncate">{task.title}</p>
                        </TableCell>

                        {/* Subject */}
                        <TableCell>
                          <Badge
                            variant="outline"
                            className="bg-gray-50 text-gray-700 border-gray-200"
                          >
                            {task.subject?.subjectName || "-"}
                          </Badge>
                        </TableCell>

                        {/* Type */}
                        <TableCell>
                          <Badge className={getTypeColor(task.type)}>
                            {task.type?.charAt(0).toUpperCase() +
                              task.type?.slice(1)}
                          </Badge>
                        </TableCell>

                        {/* Assigned Date */}
                        <TableCell>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            {formatDate(task.createdAt)}
                          </div>
                        </TableCell>

                        {/* Due Date */}
                        <TableCell className="hidden sm:table-cell">
                          {task.type === "assignment" && task.dueDate ? (
                            <div className="flex items-center gap-2 text-sm text-amber-700 font-medium">
                              <Calendar className="h-4 w-4" />
                              {formatDate(task.dueDate)}
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400">-</span>
                          )}
                        </TableCell>

                        {/* Action */}
                        <TableCell className="text-center">
                          <StudentTaskInfoModal task={task} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
