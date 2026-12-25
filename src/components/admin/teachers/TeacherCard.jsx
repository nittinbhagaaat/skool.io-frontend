import { useState } from "react";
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
  AtSign,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import DeleteModal from "./DeleteModal";
import CopyButton from "@/components/common/CopyButton";
import TeacherOperatorModal from "@/components/admin/user-management/TeacherOperatorModal";
import { TEACHER_PATH, getImageUrl } from "@/utils/constants";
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

const TeacherCard = ({ teacher, refresh }) => {
  const navigate = useNavigate();
  const { canEdit, canDelete } = usePermissions("teachers");
  const [operatorModalOpen, setOperatorModalOpen] = useState(false);

  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();
  const isStrictAdmin = currentUser?.role === "SCHOOL";

  const handleEditNavigate = () => {
    navigate(`/school/hr/edit-teacher/${teacher._id}`);
  };

  const handleProfileNavigate = () => {
    navigate(`/school/teachers/profile/${teacher._id}`);
  };

  const locationText = [teacher?.address?.city, teacher?.address?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <Card
      key={teacher?._id}
      className="group flex flex-col h-full rounded-xl border border-gray-200/90 bg-white shadow-xs hover:shadow-lg transition-all duration-200 p-0 overflow-hidden"
    >
      {/* Card Header */}
      <div className="relative bg-[var(--color-primary)] px-4 pt-5 pb-4 text-white">
        {teacher?.isOperator && (
          <Badge
            variant="outline"
            className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wide border-0 px-2 py-0.5 bg-amber-400 text-slate-950 gap-1"
          >
            <ShieldCheck className="h-3 w-3" />
            Operator
          </Badge>
        )}
        {teacher?.status !== undefined && (
          <Badge
            variant="outline"
            className={`absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-wide border-0 px-2 py-0.5 ${
              teacher?.status === "active"
                ? "bg-emerald-500 text-white"
                : "bg-gray-700 text-gray-100"
            }`}
          >
            {teacher?.status === "active" ? "Active" : "Inactive"}
          </Badge>
        )}

        <div className="flex flex-col items-center text-center">
          <img
            src={
              teacher?.teacherImage
                ? getImageUrl(teacher?.teacherImage, TEACHER_PATH)
                : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                    teacher?.name || "T"
                  )}&background=991b1b&color=fff&size=200`
            }
            alt={teacher?.name}
            className="w-20 h-20 rounded-full object-cover border-3 border-white/90 shadow-md mb-2.5"
            onError={(e) => {
              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                teacher?.name || "T"
              )}&background=991b1b&color=fff&size=150`;
            }}
          />
          <h3 className="font-bold text-base tracking-tight text-white line-clamp-1">
            {teacher?.name || "N/A"}
          </h3>
          {teacher?.qualification && (
            <span className="mt-1 inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white/95">
              <GraduationCap className="h-3 w-3 shrink-0" />
              {teacher.qualification}
            </span>
          )}
        </div>
      </div>

      {/* Teacher Details */}
      <CardContent className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-3 py-2 flex items-center justify-between gap-2 text-xs">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-medium">
              <AtSign className="h-3 w-3 text-[var(--color-primary)] shrink-0" />
              Username
            </span>
            <p className="font-semibold text-slate-900 text-sm truncate mt-0.5">
              {teacher?.username || "N/A"}
            </p>
          </div>
          <CopyButton value={teacher?.username} label="Username" />
        </div>

        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 text-slate-700">
            <Phone className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500 w-12 shrink-0">Phone:</span>
            <span className="font-semibold text-slate-900 truncate">
              {teacher?.phone || "N/A"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500 w-12 shrink-0">DOB:</span>
            <span className="font-medium text-slate-900">
              {formatDob(teacher?.dob)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-700">
            <Mail className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500 w-12 shrink-0">Email:</span>
            <span className="font-medium text-slate-900 truncate">
              {teacher?.email || "N/A"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-500 w-12 shrink-0">City:</span>
            <span className="truncate">{locationText || "N/A"}</span>
          </div>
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
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={handleProfileNavigate}>
              <Eye className="h-4 w-4 mr-2" />
              View Profile
            </DropdownMenuItem>
            {canEdit && (
              <DropdownMenuItem onClick={handleEditNavigate}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Teacher
              </DropdownMenuItem>
            )}
            {isStrictAdmin && (
              <DropdownMenuItem onClick={() => setOperatorModalOpen(true)}>
                <ShieldCheck className="h-4 w-4 mr-2 text-red-700" />
                {teacher?.isOperator ? "Manage Operator" : "Make Operator"}
              </DropdownMenuItem>
            )}
            {canDelete && <DeleteModal teacher={teacher} refresh={refresh} />}
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>

      {isStrictAdmin && (
        <TeacherOperatorModal
          isOpen={operatorModalOpen}
          onClose={() => setOperatorModalOpen(false)}
          teacher={teacher}
          onSaved={() => refresh?.()}
        />
      )}
    </Card>
  );
};

export default TeacherCard;
