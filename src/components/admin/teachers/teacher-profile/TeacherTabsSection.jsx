import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  IndianRupee,
  MapPin,
  Phone,
  PhoneCall,
  Send,
  ShieldCheck,
  User,
  UserCheck,
} from "lucide-react";
import TeacherDocumentsInfo from "./TeacherDocumentsInfo";
import {
  calculateAgeYears,
  formatAddressParts,
  formatDisplayDate,
  formatInr,
  getSectionLabel,
} from "@/utils/profileFormatters";

export default function TeacherTabsSection({
  teacher,
  activeTab,
  setActiveTab,
  handleCall,
  handleEmail,
}) {
  const summary = teacher?.profileSummary || {};
  const assignedSubjects = summary.assignedSubjects || [];
  const classTeacherOf = summary.classTeacherOf || [];
  const weeklySchedule = summary.weeklySchedule || [];
  const attendance = summary.attendance || {};
  const payroll = summary.payroll || {};
  const address = teacher?.address || {};
  const age = calculateAgeYears(teacher?.dob);

  return (
    <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0 overflow-hidden">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="border-b border-gray-200 bg-gray-50">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 h-auto p-0 bg-transparent rounded-none">
            {[
              { value: "personal", label: "Personal Info", Icon: User },
              { value: "professional", label: "Academics & Subjects", Icon: BookOpen },
              { value: "attendancePayroll", label: "Attendance & Payroll", Icon: IndianRupee },
              { value: "address", label: "Address", Icon: MapPin },
              { value: "documents", label: "Documents", Icon: FileText },
            ].map(({ value, label, Icon }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="data-[state=active]:bg-[var(--color-primary)] data-[state=active]:text-white py-3.5 px-4 rounded-none text-xs sm:text-sm font-medium"
              >
                <Icon className="h-4 w-4 mr-1.5 shrink-0" />
                <span className="truncate">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {/* Personal Info */}
        <TabsContent value="personal" className="p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="space-y-4 bg-gray-50/80 p-5 rounded-xl border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                <User className="h-4 w-4 text-[var(--color-primary)]" />
                Basic Information
              </h3>
              <div className="space-y-3 text-sm">
                {[
                  { label: "Full Name", value: teacher.name },
                  { label: "Username / ID", value: teacher.username },
                  { label: "Gender", value: teacher.gender },
                  {
                    label: "Date of Birth",
                    value: teacher.dob
                      ? `${formatDisplayDate(teacher.dob)}${
                          age !== null ? ` (${age} yrs)` : ""
                        }`
                      : "Not specified",
                  },
                  { label: "Blood Group", value: teacher.bloodGroup },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between gap-2">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-medium text-gray-900 text-right">
                      {item.value || "Not specified"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 bg-gray-50/80 p-5 rounded-xl border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                <Globe className="h-4 w-4 text-[var(--color-primary)]" />
                Identity & Compliance
              </h3>
              <div className="space-y-3 text-sm">
                {[
                  { label: "Qualification", value: teacher.qualification },
                  {
                    label: "Experience",
                    value: `${teacher.experience || 0} year(s)`,
                  },
                  { label: "Category", value: teacher.category },
                  { label: "Aadhar Number", value: teacher.aadharNumber },
                  {
                    label: "RFID Card",
                    value: teacher.rfidCardId || "Unassigned",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between gap-2">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-medium text-gray-900 text-right font-mono text-xs sm:text-sm">
                      {item.value || "Not specified"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4 bg-gray-50/80 p-5 rounded-xl border border-gray-200">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                Contact Details
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-gray-500">Email</span>
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-medium text-gray-900 truncate">
                      {teacher.email || "Not specified"}
                    </span>
                    {teacher.email && handleEmail && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEmail(teacher.email)}
                        className="h-7 w-7 p-0 shrink-0"
                        aria-label="Send email"
                      >
                        <Send className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-gray-500">Phone</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-gray-900">
                      {teacher.phone || "Not specified"}
                    </span>
                    {teacher.phone && handleCall && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleCall(teacher.phone)}
                        className="h-7 w-7 p-0 shrink-0"
                        aria-label="Call teacher"
                      >
                        <PhoneCall className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500">Joining Date</span>
                  <span className="font-medium text-gray-900">
                    {formatDisplayDate(teacher.joiningDate)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Academics, Assigned Subjects & Timetable Load */}
        <TabsContent value="professional" className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                <ShieldCheck className="h-4 w-4 text-[var(--color-primary)]" />
                Class Teacher Responsibilities ({classTeacherOf.length})
              </h3>
              {classTeacherOf.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {classTeacherOf.map((cls) => {
                    const sec = getSectionLabel(cls.section);
                    return (
                      <div
                        key={cls._id}
                        className="px-3.5 py-2 rounded-lg border border-gray-200 bg-white flex items-center gap-2"
                      >
                        <GraduationCap className="h-4 w-4 text-[var(--color-primary)]" />
                        <span className="font-semibold text-sm text-gray-900">
                          {cls.className}
                          {sec ? ` (${sec})` : ""}
                        </span>
                        {cls.classCode && (
                          <Badge variant="outline" className="text-[10px]">
                            {cls.classCode}
                          </Badge>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  Not assigned as a primary class teacher yet.
                </p>
              )}
            </div>

            <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                <BookOpen className="h-4 w-4 text-[var(--color-primary)]" />
                Assigned Subjects ({assignedSubjects.length})
              </h3>
              {assignedSubjects.length > 0 ? (
                <div className="space-y-2">
                  {assignedSubjects.map((sub) => (
                    <div
                      key={sub._id}
                      className="p-3 rounded-lg border border-gray-200 bg-white flex items-center justify-between gap-2"
                    >
                      <div>
                        <p className="font-semibold text-sm text-gray-900">
                          {sub.subjectName}
                        </p>
                        <p className="text-xs text-gray-500">
                          Classes:{" "}
                          {(sub.classes || []).length > 0
                            ? sub.classes.map((c) => c.className).join(", ")
                            : "School-wide"}
                        </p>
                      </div>
                      {sub.subjectCode && (
                        <Badge variant="outline" className="font-mono text-xs">
                          {sub.subjectCode}
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No subjects directly assigned yet.
                </p>
              )}
            </div>
          </div>

          {/* Weekly Timetable Slots */}
          <div className="p-5 rounded-xl border border-gray-200 bg-white space-y-3">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
              <Clock className="h-4 w-4 text-[var(--color-primary)]" />
              Weekly Timetable Slots ({weeklySchedule.length})
            </h3>
            {weeklySchedule.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {weeklySchedule.map((p) => (
                  <div
                    key={p._id}
                    className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-xs text-gray-900 truncate">
                        {p.subject?.subjectName || "Subject"}
                      </p>
                      <p className="text-[11px] text-gray-500 truncate">
                        {p.class?.className || "Class"} • {p.day}
                      </p>
                    </div>
                    <Badge variant="outline" className="text-[11px] bg-white shrink-0">
                      {p.startTime}–{p.endTime}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No timetable periods scheduled for this teacher yet.
              </p>
            )}
          </div>
        </TabsContent>

        {/* Attendance & Payroll Summary */}
        <TabsContent value="attendancePayroll" className="p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                  <UserCheck className="h-4 w-4 text-[var(--color-primary)]" />
                  Attendance Summary
                </h3>
                <Badge variant="outline" className="bg-white font-semibold">
                  {attendance.ratePercent ?? 0}% Overall
                </Badge>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                {[
                  { label: "Present", val: attendance.present ?? 0, tone: "text-emerald-700" },
                  { label: "Half Day", val: attendance.halfDay ?? 0, tone: "text-amber-600" },
                  { label: "Absent", val: attendance.absent ?? 0, tone: "text-red-600" },
                  { label: "On Leave", val: attendance.leave ?? 0, tone: "text-blue-600" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3 rounded-lg bg-white border border-gray-200"
                  >
                    <p className={`text-lg font-bold ${stat.tone}`}>{stat.val}</p>
                    <p className="text-[11px] text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              {attendance.lastAttendanceDate && (
                <p className="text-xs text-gray-600 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-gray-400" />
                  Last scan/entry: {formatDisplayDate(attendance.lastAttendanceDate)} (
                  <span className="capitalize font-medium">{attendance.lastStatus}</span>
                  {attendance.lastSource ? ` via ${attendance.lastSource.toUpperCase()}` : ""})
                </p>
              )}
            </div>

            <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
                  <IndianRupee className="h-4 w-4 text-[var(--color-primary)]" />
                  Payroll Overview
                </h3>
                <span className="font-bold text-base text-gray-900">
                  {formatInr(teacher?.salary)} / mo
                </span>
              </div>
              {(payroll.recentPayrolls || []).length > 0 ? (
                <div className="space-y-2">
                  {payroll.recentPayrolls.map((pay) => (
                    <div
                      key={pay._id}
                      className="p-3 rounded-lg bg-white border border-gray-200 flex items-center justify-between text-xs"
                    >
                      <div>
                        <p className="font-semibold text-gray-900">{pay.month}</p>
                        <p className="text-gray-500">
                          {pay.paymentDate
                            ? `Paid on ${formatDisplayDate(pay.paymentDate)}`
                            : `Due ${formatDisplayDate(pay.dueDate)}`}
                        </p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="font-bold text-gray-900">
                          {formatInr(pay.amount)}
                        </p>
                        <Badge
                          variant="outline"
                          className={
                            pay.isPaid || pay.status === "paid"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }
                        >
                          {pay.status || (pay.isPaid ? "paid" : "pending")}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No payroll entries generated yet.
                </p>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Address */}
        <TabsContent value="address" className="p-5 sm:p-6">
          <div className="bg-gray-50/80 border border-gray-200 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
              <MapPin className="h-4 w-4 text-[var(--color-primary)]" />
              Residential Address
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
              {[
                { label: "Street Address", value: address.street },
                { label: "City", value: address.city },
                { label: "State", value: address.state },
                { label: "Pincode", value: address.pincode },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-lg bg-white border border-gray-200">
                  <p className="text-xs text-gray-500 mb-0.5">{item.label}</p>
                  <p className="font-medium text-gray-900">
                    {item.value || "Not specified"}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-white rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h4 className="font-semibold text-sm text-gray-900">
                  Full Mailing Address
                </h4>
                <p className="text-sm text-gray-600 mt-0.5">
                  {formatAddressParts(address)}
                </p>
              </div>
              {address.city && address.state && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      formatAddressParts(address)
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Maps <ExternalLink className="h-3.5 w-3.5 ml-1" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Documents */}
        <TeacherDocumentsInfo teacher={teacher} />
      </Tabs>
    </Card>
  );
}
