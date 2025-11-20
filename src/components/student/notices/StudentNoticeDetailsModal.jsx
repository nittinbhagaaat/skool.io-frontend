import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Calendar, Clock, User, Users, Eye } from "lucide-react";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatDateTime = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getAudienceBadge = (audience) => {
  const audienceMap = {
    all: { text: "All", style: "bg-purple-100 text-purple-800", icon: Users },
    students: {
      text: "Students",
      style: "bg-green-100 text-green-800",
      icon: User,
    },
  };

  const config = audienceMap[audience?.toLowerCase()] || audienceMap.all;
  const IconComponent = config.icon;

  return (
    <Badge variant="secondary" className={`${config.style} text-sm`}>
      <IconComponent className="h-4 w-4 mr-1" />
      {config.text}
    </Badge>
  );
};

export default function StudentNoticeDetailsModal({ notice }) {
  const [open, setOpen] = useState(false);

  if (!notice) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="w-full mt-4 bg-red-700 hover:bg-red-800 hover:text-white text-white"
        >
          <Eye className="h-4 w-4" />
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[calc(100vw-2rem)] sm:max-w-6xl max-h-[90vh] p-0">
        <DialogHeader className="px-4 sm:px-6 py-4 border-b border-gray-200">
          <DialogTitle className="text-lg sm:text-xl font-bold text-gray-900">
            Notice Details
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-80px)]">
          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Main Notice Content - Left Side */}
              <div className="lg:col-span-2">
                <Card className="shadow-sm p-0 overflow-hidden">
                  <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900">
                          {notice.title || "Untitled Notice"}
                        </CardTitle>
                      </div>
                      <div className="flex items-center gap-3">
                        {notice.audience && getAudienceBadge(notice.audience)}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="space-y-6">
                      {/* Message/Description */}
                      <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase">
                          Message
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                          <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                            {notice.message ||
                              notice.description ||
                              "No message provided"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Notice Information - Right Side */}
              <div className="lg:col-span-1">
                <Card className="shadow-sm p-0 overflow-hidden">
                  <CardHeader className="border-b pt-6 border-gray-200 bg-gray-50">
                    <CardTitle className="text-lg">
                      Notice Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="space-y-4">
                      {/* Notice Date */}
                      {notice.date && (
                        <>
                          <div>
                            <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                              Notice Date
                            </label>
                            <div className="flex items-center gap-2 text-sm text-gray-900">
                              <Calendar className="h-4 w-4 text-red-700" />
                              <span>{formatDate(notice.date)}</span>
                            </div>
                          </div>
                          <Separator />
                        </>
                      )}

                      {/* Posted By */}
                      {notice.postedBy && (
                        <>
                          <div>
                            <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                              Posted By
                            </label>
                            <div className="flex items-center gap-2 text-sm text-gray-900">
                              <User className="h-4 w-4 text-red-700" />
                              <span>{notice.postedBy}</span>
                            </div>
                          </div>
                          <Separator />
                        </>
                      )}

                      {/* Target Audience */}
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                          Target Audience
                        </label>
                        <div className="flex items-center gap-2 text-sm text-gray-900">
                          <Users className="h-4 w-4 text-red-700" />
                          <span className="capitalize">
                            {notice.audience || "All"}
                          </span>
                        </div>
                      </div>

                      <Separator />

                      {/* Created At */}
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                          Created At
                        </label>
                        <div className="flex items-center gap-2 text-sm text-gray-900">
                          <Clock className="h-4 w-4 text-red-700" />
                          <span className="text-xs sm:text-sm">
                            {formatDateTime(notice.createdAt)}
                          </span>
                        </div>
                      </div>

                      <Separator />

                      {/* Updated At */}
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                          Last Updated
                        </label>
                        <div className="flex items-center gap-2 text-sm text-gray-900">
                          <Clock className="h-4 w-4 text-red-700" />
                          <span className="text-xs sm:text-sm">
                            {formatDateTime(notice.updatedAt)}
                          </span>
                        </div>
                      </div>

                      {/* Notice ID */}
                      <Separator />
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                          Notice ID
                        </label>
                        <p className="text-xs text-gray-600 font-mono break-all">
                          {notice._id}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
