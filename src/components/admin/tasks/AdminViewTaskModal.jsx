// components/admin/task/AdminTaskViewModal.jsx

import React, { useState } from "react";
import Modal from "@/components/common/Modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Eye,
  FileText,
  User,
  CheckCircle,
  BookOpen,
  X,
} from "lucide-react";

export default function AdminTaskViewModal({ task, displayTeacherName }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!task) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getTeacherInfo = () => {
    if (typeof task.to === "object" && task.to !== null) {
      return {
        name: task.to.name || "Unknown",
        username: task.to.username || "N/A",
        email: task.to.email || "N/A",
      };
    }
    return {
      name: displayTeacherName(task.to),
      username: "N/A",
      email: "N/A",
    };
  };

  const teacherInfo = getTeacherInfo();

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="border-gray-300 hover:bg-gray-50"
      >
        <Eye className="h-4 w-4" />
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-700" />
              <span className="text-xl font-bold text-gray-900">Task Details</span>
            </div>
            <Badge variant="outline" className="text-xs">
              <User className="h-3 w-3 mr-1" />
              {teacherInfo.name}
            </Badge>
          </div>
        }
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6">
          {/* Assigned To Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-linear-to-r from-purple-50 to-pink-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="bg-purple-600 p-1.5 rounded">
                  <User className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                  Assigned To
                </h3>
              </div>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 bg-linear-to-r from-purple-50 to-indigo-50 px-4 py-4 rounded-lg border border-purple-200">
                <div className="bg-purple-100 p-3 rounded-full">
                  <User className="h-8 w-8 text-purple-700" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-bold text-gray-900">
                    {teacherInfo.name}
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1">
                    {teacherInfo.username !== "N/A" && (
                      <p className="text-sm text-gray-600">
                        @{teacherInfo.username}
                      </p>
                    )}
                    {teacherInfo.email !== "N/A" && (
                      <>
                        <span className="hidden sm:inline text-gray-400">•</span>
                        <p className="text-sm text-gray-600">
                          {teacherInfo.email}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-linear-to-r from-blue-50 to-indigo-50 px-4 py-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-1.5 rounded">
                  <FileText className="h-4 w-4 text-white" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                  Task Description
                </h3>
              </div>
            </div>
            <div className="p-5">
              <p className="text-gray-800 leading-relaxed text-base whitespace-pre-wrap">
                {task.description || "No description provided"}
              </p>
            </div>
          </div>

          {/* Due Date Section */}
          {task.dueDate && (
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
                      Deadline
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
                      Created On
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
                      Session
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {task.session || "N/A"}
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
