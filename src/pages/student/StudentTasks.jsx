import React, { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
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
        <DataTable
          title="All Tasks"
          titleIcon={<BookOpen className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredTasks.length} Tasks`}
          headerActions={
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-32 h-8 text-xs bg-white border-gray-200">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="homework">Homework</SelectItem>
                <SelectItem value="assignment">Assignment</SelectItem>
              </SelectContent>
            </Select>
          }
          columns={[
            {
              key: "title",
              label: "Title",
              render: (task) => <p className="truncate font-bold text-sm text-gray-900">{task.title}</p>,
            },
            {
              key: "subject",
              label: "Subject",
              render: (task) => (
                <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200 text-xs">
                  {task.subject?.subjectName || "-"}
                </Badge>
              ),
            },
            {
              key: "type",
              label: "Type",
              render: (task) => (
                <Badge className={`${getTypeColor(task.type)} text-xs`}>
                  {task.type?.charAt(0).toUpperCase() + task.type?.slice(1)}
                </Badge>
              ),
            },
            {
              key: "assignedDate",
              label: "Assigned Date",
              render: (task) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" />
                  {formatDate(task.createdAt)}
                </div>
              ),
            },
            {
              key: "dueDate",
              label: "Due Date",
              className: "hidden sm:table-cell",
              headerClassName: "hidden sm:table-cell",
              render: (task) =>
                task.type === "assignment" && task.dueDate ? (
                  <div className="flex items-center gap-1.5 text-xs text-amber-700 font-semibold">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(task.dueDate)}
                  </div>
                ) : (
                  <span className="text-xs text-gray-400">-</span>
                ),
            },
            {
              key: "action",
              label: "Action",
              headerClassName: "text-center",
              className: "text-center",
              render: (task) => <StudentTaskInfoModal task={task} />,
            },
          ]}
          data={filteredTasks}
          isLoading={loading}
          emptyMessage={
            typeFilter !== "all"
              ? `No ${typeFilter}s available.`
              : "You don't have any tasks at the moment."
          }
          emptyIcon={<BookOpen className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />
      </div>
    </div>
  );
}
