import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Clock,
  BookMarked,
  Eye,
  User,
  Book,
  List,
  CheckCircle,
  FileText,
  X,
} from "lucide-react";

export default function TeacherTaskInfoModal({
  task,
  triggerVariant = "outline",
}) {
  const [isOpen, setIsOpen] = useState(false);

  if (!task) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant={triggerVariant}
          size="sm"
          className={
            triggerVariant === "default"
              ? "bg-red-700 hover:bg-red-800 text-white"
              : "border-gray-300 hover:bg-gray-50"
          }
        >
          <Eye className="h-4 w-4" />
          <span className="hidden sm:inline-block ml-1">View</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl w-[95vw] sm:w-full max-h-[90vh] p-0 gap-0 overflow-hidden [&>button]:hidden">
        {/* Header */}
        <DialogHeader className="bg-linear-to-r from-red-700 to-red-800 border-b border-red-900 px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <DialogTitle className="text-2xl font-bold text-white">
                  {task?.type.charAt(0).toUpperCase() + task?.type.slice(1)}{" "}
                  Details
                </DialogTitle>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm">
                  <BookMarked className="h-3.5 w-3.5 mr-1" />
                  {task.subject?.subjectName}
                </Badge>
                <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm">
                  <User className="h-3.5 w-3.5 mr-1" />
                  {task.subject?.subjectCode}
                </Badge>
                <Badge className="bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm">
                  <List className="h-3.5 w-3.5 mr-1" />
                  {task.questions?.length || 0} Questions
                </Badge>
              </div>
            </div>
            <X
              className="h-5 w-5 mt-2 cursor-pointer text-white"
              onClick={() => setIsOpen(false)}
            />
          </div>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 space-y-6 max-h-[calc(90vh-140px)] bg-gray-50">
          {/* Title Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-linear-to-r from-red-50 to-orange-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="bg-red-600 p-1.5 rounded">
                  <Book className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                  Title
                </h3>
              </div>
            </div>
            <div className="p-5">
              <p className="text-gray-800 leading-relaxed text-base font-medium">
                {task.title || "No title provided"}
              </p>
            </div>
          </div>

          {/* Questions Section - SCROLLABLE */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-linear-to-r from-blue-50 to-indigo-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-600 p-1.5 rounded">
                    <List className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Questions
                  </h3>
                </div>
                <Badge className="bg-blue-600 hover:bg-blue-700 text-white">
                  {task.questions?.length || 0} Total
                </Badge>
              </div>
            </div>

            {/* Scrollable Questions Container */}
            <div className="p-5">
              {task.questions && task.questions.length > 0 ? (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {task.questions.map((question, index) => (
                    <div
                      key={index}
                      className="group hover:shadow-md transition-all duration-200 bg-linear-to-r from-gray-50 to-blue-50 border-l-4 border-blue-600 rounded-lg p-4"
                    >
                      <div className="flex gap-3">
                        <div className="shrink-0">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-sm group-hover:scale-110 transition-transform">
                            {index + 1}
                          </div>
                        </div>
                        <p className="text-gray-800 leading-relaxed text-sm flex-1 pt-1">
                          {question}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <List className="h-8 w-8 text-gray-400" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">
                    No questions added
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Due Date Section (for assignments) */}
          {task.type === "assignment" && task.dueDate && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-linear-to-r from-amber-50 to-yellow-50 px-4 py-3 border-b border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="bg-amber-600 p-1.5 rounded">
                    <Calendar className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Due Date
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 bg-linear-to-r from-amber-50 to-orange-50 px-4 py-3 rounded-lg border border-amber-200">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Clock className="h-5 w-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-xs text-amber-700 font-medium uppercase tracking-wide mb-1">
                      Submission Deadline
                    </p>
                    <p className="text-amber-900 font-bold text-lg">
                      {formatDate(task.dueDate)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Metadata Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-linear-to-r from-gray-50 to-slate-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="bg-gray-600 p-1.5 rounded">
                  <Clock className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                  Additional Information
                </h3>
              </div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-gray-600" />
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                      Uploaded At
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {formatDate(task.createdAt)}
                  </p>
                </div>
                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-blue-600" />
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                      Total Questions
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {task.questions?.length || 0} Questions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
