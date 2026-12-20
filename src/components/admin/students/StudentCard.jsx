import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Eye,
  Edit,
  Phone,
  Mail,
  Calendar,
  MapPin,
  MoreVertical,
  GraduationCap,
  Hash,
  AtSign,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DeleteModal from "./DeleteModal";
import { STUDENT_PATH, getImageUrl } from "@/utils/constants";
import { usePermissions } from "@/hooks/usePermissions";

const formatDob = (dob) => {
  if (!dob) return "N/A";
  const parsed = new Date(dob);
  return Number.isNaN(parsed.getTime())
    ? "N/A"
    : parsed.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

const StudentCard = ({ student, refresh }) => {
  const navigate = useNavigate();
  const { canEdit, canDelete } = usePermissions("students");

  const handleEditNavigate = () => {
    navigate(`/school/frontdesk/edit-student/${student._id}`);
  };

  const handleProfileNavigate = () => {
    navigate(`/school/students/profile/${student._id}`);
  };

  const locationText = [student?.address?.city, student?.address?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <Card
      key={student._id}
      className="group flex flex-col h-full rounded-xl border border-gray-200/90 bg-white shadow-xs hover:shadow-lg transition-all duration-200 p-0 overflow-hidden"
    >
      {/* Student Header */}
      <div className="relative bg-[var(--color-primary)] px-4 pt-5 pb-4 text-white">
        {student.status !== undefined && (
          <Badge
            variant="outline"
            className={`absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-wide border-0 px-2 py-0.5 ${
              student.status === "active"
                ? "bg-emerald-500 text-white"
                : "bg-gray-700 text-gray-100"
            }`}
          >
            {student.status === "active" ? "Active" : "Inactive"}
          </Badge>
        )}

        <div className="flex flex-col items-center text-center">
          <div className="relative mb-2.5">
            <img
              src={
                student.studentImage
                  ? getImageUrl(student.studentImage, STUDENT_PATH)
                  : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      student.name || "S"
                    )}&background=991b1b&color=fff&size=200`
              }
              alt={student.name}
              className="w-20 h-20 rounded-full object-cover border-3 border-white/90 shadow-md"
              onError={(e) => {
                e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  student.name || "S"
                )}&background=991b1b&color=fff&size=150`;
              }}
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white text-[var(--color-primary)] rounded-full flex items-center justify-center shadow-xs">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
          </div>

          <h3 className="font-bold text-base tracking-tight text-white line-clamp-1">
            {student.name || "N/A"}
          </h3>

          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5">
            {student.studentClass?.className && (
              <Badge
                variant="outline"
                className="text-[11px] bg-white/95 border-0 text-[var(--color-primary)] font-semibold"
              >
                {student.studentClass.className}
              </Badge>
            )}
            {student.section?.name && (
              <Badge
                variant="outline"
                className="text-[11px] bg-white/15 border-white/30 text-white"
              >
                Sec {student.section.name}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* Student Details */}
      <CardContent className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-3">
          {/* Username & Admission No */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5 min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <AtSign className="h-3 w-3 text-[var(--color-primary)] shrink-0" />
                Username
              </span>
              <p className="font-semibold text-slate-900 truncate mt-0.5">
                {student.username || "N/A"}
              </p>
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-1.5 min-w-0">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
                <Hash className="h-3 w-3 text-[var(--color-primary)] shrink-0" />
                Adm. No
              </span>
              <p className="font-semibold text-slate-900 truncate mt-0.5">
                {student.admissionNumber || "N/A"}
              </p>
            </div>
          </div>

          {/* Contact & DOB */}
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2 text-slate-700">
              <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-500 w-12 shrink-0">Phone:</span>
              <span className="font-semibold text-slate-900 truncate">
                {student.phone || "N/A"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-500 w-12 shrink-0">DOB:</span>
              <span className="font-medium text-slate-900">
                {formatDob(student.dob)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-500 w-12 shrink-0">Email:</span>
              <span className="font-medium text-slate-900 truncate">
                {student.email || "N/A"}
              </span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span className="text-slate-500 w-12 shrink-0">City:</span>
              <span className="truncate">{locationText || "N/A"}</span>
            </div>
          </div>
        </div>

        {/* Guardian Info */}
        <div className="rounded-lg bg-slate-50 border border-slate-200/90 p-2.5 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
              <ShieldCheck className="h-3 w-3 text-[var(--color-primary)]" />
              Guardian
            </span>
            {student.guardian?.relation && (
              <span className="text-[10px] font-medium text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                {student.guardian.relation}
              </span>
            )}
          </div>
          <p className="font-semibold text-xs text-slate-900 truncate">
            {student.guardian?.name || "Not provided"}
          </p>
          <p className="text-[11px] text-slate-600 flex items-center gap-1">
            <Phone className="h-3 w-3 text-slate-400 shrink-0" />
            {student.guardian?.phone || "N/A"}
          </p>
        </div>
      </CardContent>

      {/* Action Buttons */}
      <CardFooter className="px-4 py-3 border-t border-gray-100 bg-gray-50/40 flex items-center gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={handleProfileNavigate}
          className="flex-1 text-xs"
        >
          <Eye className="h-3.5 w-3.5" />
          View
        </Button>
        {canEdit && (
          <Button
            size="sm"
            variant="outline"
            onClick={handleEditNavigate}
            className="flex-1 text-xs"
          >
            <Edit className="h-3.5 w-3.5" />
            Edit
          </Button>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size="icon"
              variant="outline"
              aria-label="More options"
              className="h-8 w-8 shrink-0 text-gray-500 hover:text-[var(--color-primary)]"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem onClick={handleProfileNavigate}>
              <Eye className="h-4 w-4 mr-2" />
              View Profile
            </DropdownMenuItem>
            {canEdit && (
              <DropdownMenuItem onClick={handleEditNavigate}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Student
              </DropdownMenuItem>
            )}
            {canDelete && <DeleteModal student={student} refresh={refresh} />}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
};

export default StudentCard;
