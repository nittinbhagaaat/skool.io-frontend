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
  FileText,
  Clock,
  BookMarked,
  Eye,
  PersonStandingIcon,
  Book,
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
          <span className="hidden sm:inline-block">View</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-3xl w-[95vw] sm:w-full max-h-[95vh] p-0 gap-0 overflow-hidden [&>button]:absolute [&>button]:top-8">
        {/* Header with gradient */}
        <DialogHeader className="bg-linear-to-r from-red-50 to-orange-50 border-b border-gray-200 pb-4 px-6 pt-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-xl text-start font-bold text-gray-900 mb-3 leading-tight">
                {task?.type.charAt(0).toUpperCase() + task?.type.slice(1)}
              </DialogTitle>
              <div className="flex flex-wrap items-center gap-2">
                {task.subject?.subjectName && (
                  <>
                    <Badge
                      variant="outline"
                      className="bg-blue-100 border-blue-700 flex-1 text-gray-700 font-medium py-2"
                    >
                      <BookMarked className="h-3.5 w-3.5" />
                      {task.subject.subjectName}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="bg-red-100 border-red-700 flex-1 text-gray-700 font-medium py-2"
                    >
                      <PersonStandingIcon className="h-3.5 w-3.5" />
                      {task.subject.subjectCode}
                    </Badge>
                  </>
                )}
              </div>
            </div>
          </div>
        </DialogHeader>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 space-y-6 max-h-[calc(95vh-160px)]">
          {/* Title Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-800 uppercase tracking-wide">
              <div className="bg-red-100 p-1.5 rounded">
                <Book className="h-4 w-4 text-red-700" />
              </div>
              Title
            </div>
            <div className="bg-linear-to-br from-red-50 to-red-100 p-5 rounded-xl border border-red-300 shadow-sm">
              <p className="text-gray-800 leading-relaxed whitespace-pre-wrap wrap-break-words text-xs font-semibold sm:text-sm">
                {task.title || "No title provided"}
              </p>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-800 uppercase tracking-wide">
              <div className="bg-red-100 p-1.5 rounded">
                <FileText className="h-4 w-4 text-red-700" />
              </div>
              Description
            </div>
            <div className="bg-linear-to-br from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-300 shadow-sm">
              <p className="text-gray-800 leading-relaxed whitespace-pre-wrap wrap-break-words text-xs sm:text-sm">
                {task.description || "No description provided"}
              </p>
            </div>
          </div>

          <Separator className="my-6" />

          {/* Due Date Section (for assignments) */}
          {task.type === "assignment" && task.dueDate && (
            <>
              <div className="bg-amber-50 rounded-xl border border-amber-200 p-5 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Calendar className="h-5 w-5 text-amber-700" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <div className="text-xs font-bold text-amber-900 uppercase tracking-wide">
                      Due Date
                    </div>
                    <div className="flex items-center gap-2 text-amber-900">
                      <Clock className="h-4 w-4" />
                      <span className="font-semibold text-base">
                        {formatDate(task.dueDate)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <Separator className="my-6" />
            </>
          )}

          {/* Timestamps Section */}
          <div className="bg-gray-50 rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <p className="text-xs font-bold text-gray-600 uppercase tracking-wide">
                    Uploaded At
                  </p>
                </div>
                <p className="text-sm font-medium text-gray-900 pl-6">
                  {formatDate(task.createdAt)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
