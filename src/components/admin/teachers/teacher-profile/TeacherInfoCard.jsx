import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TEACHER_PATH, getImageUrl } from "@/utils/constants";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  GraduationCap,
  Hash,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { formatDisplayDate, formatInr, getSectionLabel } from "@/utils/profileFormatters";

export default function TeacherInfoCard({ teacher }) {
  const summary = teacher?.profileSummary || {};
  const attendance = summary.attendance || {};
  const classTeacherOf = summary.classTeacherOf || [];
  const assignedSubjects = summary.assignedSubjects || [];
  const address = teacher?.address || {};

  const kpis = [
    {
      label: "Subjects Assigned",
      value: teacher?.totalSubjects ?? assignedSubjects.length ?? 0,
      icon: BookOpen,
      iconBg: "bg-blue-50 text-blue-700",
    },
    {
      label: "Weekly Periods",
      value: summary.periodsCount ?? 0,
      icon: Clock,
      iconBg: "bg-violet-50 text-violet-700",
    },
    {
      label: "Attendance Rate",
      value: `${attendance.ratePercent ?? 0}%`,
      sub: `${attendance.present ?? 0}/${attendance.totalMarked ?? 0} days`,
      icon: UserCheck,
      iconBg: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Monthly Salary",
      value: formatInr(teacher?.salary),
      icon: IndianRupee,
      iconBg: "bg-amber-50 text-amber-700",
    },
  ];

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border border-[var(--color-border)] bg-white overflow-hidden p-0">
        <div className="h-24 bg-[var(--color-primary)] relative">
          <div className="absolute right-4 top-4 flex flex-wrap gap-2">
            <Badge
              variant="outline"
              className="bg-white/95 text-gray-900 border-white/50 text-xs font-semibold"
            >
              <CheckCircle2 className="h-3.5 w-3.5 mr-1 text-emerald-600" />
              {teacher?.status === "inactive" ? "Inactive" : "Active Faculty"}
            </Badge>
            <Badge
              variant="outline"
              className="bg-white/95 text-gray-900 border-white/50 text-xs font-mono"
            >
              <CreditCard className="h-3.5 w-3.5 mr-1 text-[var(--color-primary)]" />
              {teacher?.rfidCardId ? `RFID: ${teacher.rfidCardId}` : "RFID Unassigned"}
            </Badge>
          </div>
        </div>

        <CardContent className="px-6 pb-6 pt-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 -mt-12 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white shrink-0">
                <img
                  src={
                    teacher?.teacherImage
                      ? getImageUrl(teacher.teacherImage, TEACHER_PATH)
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          teacher?.name || "Teacher"
                        )}&background=b91c1c&color=fff&size=200`
                  }
                  alt={teacher?.name || "Teacher"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      teacher?.name || "Teacher"
                    )}&background=b91c1c&color=fff&size=200`;
                  }}
                />
              </div>

              <div className="space-y-1.5 pt-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  {teacher?.name || "N/A"}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-gray-900">
                    <Award className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    {teacher?.designation || teacher?.qualification || "Teacher"}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Hash className="h-3.5 w-3.5 text-gray-400" />
                    {teacher?.username || "N/A"}
                  </span>
                  {teacher?.department && (
                    <>
                      <span>•</span>
                      <span>{teacher.department}</span>
                    </>
                  )}
                </div>

                {classTeacherOf.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {classTeacherOf.map((cls) => {
                      const sec = getSectionLabel(cls.section);
                      return (
                        <Badge
                          key={cls._id}
                          variant="outline"
                          className="bg-red-50 text-[var(--color-primary)] border-red-200 text-xs gap-1"
                        >
                          <ShieldCheck className="h-3 w-3" />
                          Class Teacher: {cls.className}
                          {sec ? ` (${sec})` : ""}
                        </Badge>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-gray-600 pt-2">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{teacher?.email || "Not set"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>{teacher?.phone || "Not set"}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>
                  {teacher?.qualification || "N/A"} • {teacher?.experience || 0} yrs exp
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>
                  {address.city || "N/A"}
                  {address.state ? `, ${address.state}` : ""}
                </span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <Calendar className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>Joined {formatDisplayDate(teacher?.joiningDate)}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Faculty KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((item) => {
          const Icon = item.icon;
          return (
            <Card
              key={item.label}
              className="shadow-xs border border-[var(--color-border)] bg-white p-0"
            >
              <CardContent className="p-4 flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="text-lg font-bold text-gray-900 truncate">
                    {item.value}
                  </p>
                  {item.sub && (
                    <p className="text-[11px] text-gray-500">{item.sub}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
