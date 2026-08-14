import React, { useState } from "react";
import Modal from "@/components/common/Modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  BookMarked,
  Eye,
  User,
  Book,
  List,
  CheckCircle,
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

  const taskType = task?.type ? task.type.charAt(0).toUpperCase() + task.type.slice(1) : "Task";

  return (
    <>
      <Button
        variant={triggerVariant}
        size="sm"
        onClick={() => setIsOpen(true)}
        className={
          triggerVariant === "default"
            ? "bg-red-700 hover:bg-red-800 text-white font-semibold"
            : "border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold"
        }
      >
        <Eye className="h-4 w-4" />
        <span className="hidden sm:inline-block ml-1">View</span>
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={`${taskType} Details`}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-6">
          {/* Subject & Summary Badges Card */}
          <div className="bg-white rounded-lg p-4 shadow-xs border border-gray-200">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="bg-red-50 text-red-800 border-red-200 hover:bg-red-100 font-semibold px-3 py-1">
                <BookMarked className="h-3.5 w-3.5 mr-1 text-red-700" />
                Subject: {task.subject?.subjectName || "N/A"}
              </Badge>
              {task.subject?.subjectCode && (
                <Badge className="bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200 font-semibold px-3 py-1">
                  <User className="h-3.5 w-3.5 mr-1 text-gray-600" />
                  Code: {task.subject.subjectCode}
                </Badge>
              )}
              <Badge className="bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100 font-semibold px-3 py-1">
                <List className="h-3.5 w-3.5 mr-1 text-blue-600" />
                {task.questions?.length || 0} Questions
              </Badge>
            </div>
          </div>

          {/* Title Section */}
          <div className="bg-white rounded-lg shadow-xs border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-50 to-orange-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="bg-red-700 p-1.5 rounded">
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
          <div className="bg-white rounded-lg shadow-xs border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-blue-600 p-1.5 rounded">
                    <List className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                    Questions
                  </h3>
                </div>
                <Badge className="bg-blue-600 text-white font-bold">
                  {task.questions?.length || 0} Total
                </Badge>
              </div>
            </div>

            {/* Questions Container */}
            <div className="p-5">
              {task.questions && task.questions.length > 0 ? (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                  {task.questions.map((question, index) => (
                    <div
                      key={index}
                      className="group hover:shadow-sm transition-all duration-200 bg-gradient-to-r from-gray-50 to-blue-50 border-l-4 border-blue-600 rounded-lg p-4"
                    >
                      <div className="flex gap-3">
                        <div className="shrink-0">
                          <div className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-xs">
                            {index + 1}
                          </div>
                        </div>
                        <p className="text-gray-800 leading-relaxed text-sm flex-1 pt-0.5 font-medium">
                          {question}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-gray-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-3">
                    <List className="h-7 w-7 text-gray-400" />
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
            <div className="bg-white rounded-lg shadow-xs border border-gray-200 overflow-hidden">
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 px-4 py-3 border-b border-gray-200">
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
                <div className="flex items-center gap-3 bg-gradient-to-r from-amber-50 to-orange-50 px-4 py-3 rounded-lg border border-amber-200">
                  <div className="bg-amber-100 p-2 rounded-lg">
                    <Clock className="h-5 w-5 text-amber-700" />
                  </div>
                  <div>
                    <p className="text-xs text-amber-700 font-medium uppercase tracking-wide mb-0.5">
                      Submission Deadline
                    </p>
                    <p className="text-amber-900 font-bold text-base">
                      {formatDate(task.dueDate)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Metadata Section */}
          <div className="bg-white rounded-lg shadow-xs border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 px-4 py-3 border-b border-gray-200">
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
                  <div className="flex items-center gap-2 mb-1.5">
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
                  <div className="flex items-center gap-2 mb-1.5">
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
      </Modal>
    </>
  );
}
