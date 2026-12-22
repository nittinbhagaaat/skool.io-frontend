import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { STUDENT_PATH, getImageUrl } from "@/utils/constants";
import {
  AtSign,
  Bookmark,
  BookOpen,
  Calendar,
  Coins,
  Globe,
  GraduationCap,
  Heart,
  IndianRupee,
  Mail,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";
import { calculateStudentFeeBreakdown } from "@/utils/feeCalculator";
import {
  calculateAgeYears,
  formatDisplayDate,
  formatInr,
  getSectionLabel,
} from "@/utils/profileFormatters";

export default function BasicInfo({ student }) {
  const sectionName = getSectionLabel(student?.section);
  const className = student?.studentClass?.className || "Unassigned";
  const classTeacherName = student?.studentClass?.attendee?.name;
  const age = calculateAgeYears(student?.dob);
  const summary = student?.profileSummary || {};
  const attendance = summary.attendance || {};
  const feesSummary = summary.fees || {};
  const subjectsCount = (summary.subjects || []).length;
  const { netAmount: monthlyNetFee } = calculateStudentFeeBreakdown(student);

  const kpis = [
    {
      label: "Attendance",
      value: `${attendance.ratePercent ?? 0}%`,
      sub: `${attendance.present ?? 0}/${attendance.totalDays ?? 0} days`,
      icon: UserCheck,
      iconBg: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Subjects",
      value: subjectsCount,
      sub: classTeacherName ? `CT: ${classTeacherName}` : "Active class load",
      icon: BookOpen,
      iconBg: "bg-blue-50 text-blue-700",
    },
    {
      label: "Monthly Fee",
      value: formatInr(monthlyNetFee),
      sub: "After discount/services",
      icon: Coins,
      iconBg: "bg-amber-50 text-amber-700",
    },
    {
      label: "Pending Dues",
      value: formatInr(feesSummary.pendingAmount ?? 0),
      sub:
        (feesSummary.pendingAmount ?? 0) > 0
          ? `${(feesSummary.pendingCount || 0) + (feesSummary.overdueCount || 0)} unpaid invoice(s)`
          : "All dues cleared",
      icon: IndianRupee,
      iconBg:
        (feesSummary.pendingAmount ?? 0) > 0
          ? "bg-red-50 text-[var(--color-primary)]"
          : "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="space-y-4">
      <Card className="shadow-sm border border-[var(--color-border)] bg-white overflow-hidden p-0">
        <div className="h-24 bg-[var(--color-primary)] relative">
          <div className="absolute right-4 top-4 flex flex-wrap gap-2">
            <Badge
              variant="outline"
              className="bg-white/95 text-gray-900 border-white/50 text-xs font-semibold capitalize"
            >
              {student?.status || "active"}
            </Badge>
            <Badge
              variant="outline"
              className="bg-white/95 text-[var(--color-primary)] border-white/50 text-xs font-semibold"
            >
              {className}
              {sectionName ? ` (${sectionName})` : ""}
            </Badge>
          </div>
        </div>

        <CardContent className="px-6 pb-6 pt-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 -mt-12 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white shrink-0">
                <img
                  src={
                    student?.studentImage
                      ? getImageUrl(student.studentImage, STUDENT_PATH)
                      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          student?.name || "Student"
                        )}&background=b91c1c&color=fff&size=200`
                  }
                  alt={student?.name || "Student"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      student?.name || "Student"
                    )}&background=b91c1c&color=fff&size=200`;
                  }}
                />
              </div>

              <div className="space-y-1.5 pt-2">
                <h2 className="text-2xl font-bold text-gray-900">
                  {student?.name || "Student"}
                </h2>
                <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1 font-semibold text-gray-900">
                    <GraduationCap className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                    {className}
                    {sectionName ? ` • Section ${sectionName}` : ""}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Bookmark className="h-3.5 w-3.5 text-gray-400" />
                    Adm: {student?.admissionNumber || "N/A"}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <AtSign className="h-3.5 w-3.5 text-gray-400" />
                    {student?.username || "N/A"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {classTeacherName && (
                    <Badge variant="outline" className="bg-gray-50 text-gray-700 text-xs">
                      Class Teacher: {classTeacherName}
                    </Badge>
                  )}
                  {student?.rollNo && (
                    <Badge variant="outline" className="bg-gray-50 text-gray-700 text-xs font-mono">
                      Roll No: {student.rollNo}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-gray-600 pt-2">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span className="truncate">{student?.email || "Not set"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>{student?.phone || "Not set"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>
                  DOB: {formatDisplayDate(student?.dob)}
                  {age !== null ? ` (${age} yrs)` : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>Blood: {student?.bloodGroup || "N/A"}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>
                  {student?.address?.city || "N/A"}
                  {student?.address?.state ? `, ${student.address.state}` : ""}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                <span>
                  Guardian: {student?.guardian?.name || "N/A"} • Joined{" "}
                  {formatDisplayDate(student?.admissionDate)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Student KPI Strip */}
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
                    <p className="text-[11px] text-gray-500 truncate">{item.sub}</p>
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
