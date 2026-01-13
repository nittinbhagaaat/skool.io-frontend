import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  Phone,
  User,
  Briefcase,
  FileText,
} from "lucide-react";

export default function VisitorInfoModal({ visitor, isOpen, onClose }) {
  if (!visitor) return null;

  const handleCall = (contact) => {
    if (!contact) {
      alert("Invalid Contact Number");
      return;
    }
    window.location.href = `tel:${contact}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "Not Set";
    return timeString;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Visitor Details
          </DialogTitle>
          <DialogDescription>
            Complete information about the visitor
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="grid md:grid-cols-2 gap-2">
            {/* Name */}
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <User className="h-5 w-5 text-red-700 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Visitor Name</p>
                <p className="font-semibold text-gray-900">{visitor.name}</p>
              </div>
            </div>

            {/* Occupation */}
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Briefcase className="h-5 w-5 text-red-700 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Occupation</p>
                <p className="font-semibold text-gray-900">
                  {visitor.occupation}
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Phone className="h-5 w-5 text-red-700 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Contact Number</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCall(visitor.contact)}
                  className="h-auto p-0 font-semibold text-red-700 hover:text-red-800 hover:bg-transparent"
                >
                  {visitor.contact || "N/A"}
                </Button>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
              <Calendar className="h-5 w-5 text-red-700 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">Visit Date</p>
                <p className="font-semibold text-gray-900">
                  {formatDate(visitor.date)}
                </p>
              </div>
            </div>
          </div>

          {/* Time Details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-start gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
              <Clock className="h-5 w-5 text-green-700 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">In Time</p>
                <p className="font-semibold text-green-800">
                  <code>{formatTime(visitor.inTime)}</code>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 bg-orange-50 rounded-lg border border-orange-200">
              <Clock className="h-5 w-5 text-orange-700 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs text-gray-500 mb-1">Out Time</p>
                <p className="font-semibold text-orange-800">
                  <code>{formatTime(visitor.outTime)}</code>
                </p>
              </div>
            </div>
          </div>

          {/* Purpose */}
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <FileText className="h-5 w-5 text-red-700 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-gray-500 mb-1">Purpose of Visit</p>
              <p className="font-semibold text-gray-900">{visitor.purpose}</p>
            </div>
          </div>

          {/* Session Badge */}
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600">Session</p>
            <Badge variant="secondary" className="bg-blue-600 text-white">
              {visitor.session}
            </Badge>
          </div>
        </div>

        {/* Close Button */}
        <div className="mt-6">
          <Button
            onClick={onClose}
            className="w-full bg-red-700 hover:bg-red-800"
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
