import { Badge } from "@/components/ui/badge";
import { TabsContent } from "@radix-ui/react-tabs";
import { Award, BookOpen, GraduationCap, UserCheck } from "lucide-react";
import { formatDisplayDate, getSectionLabel } from "@/utils/profileFormatters";

export default function AcademicsAttendanceTab({ student }) {
  const summary = student?.profileSummary || {};
  const attendance = summary.attendance || {};
  const subjects = summary.subjects || [];
  const results = summary.recentResults || [];
  const sectionLabel = getSectionLabel(student?.section);
  const classTeacher = student?.studentClass?.attendee;

  return (
    <TabsContent value="academics" className="p-5 sm:p-6 space-y-6">
      {/* Attendance Breakdown & Class Placement */}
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
              { label: "Present", val: attendance.present ?? 0, cls: "text-emerald-700" },
              { label: "Half Day", val: attendance.halfDay ?? 0, cls: "text-amber-600" },
              { label: "Absent", val: attendance.absent ?? 0, cls: "text-red-600" },
              { label: "Total Days", val: attendance.totalDays ?? 0, cls: "text-gray-900" },
            ].map((s) => (
              <div key={s.label} className="p-3 rounded-lg bg-white border border-gray-200">
                <p className={`text-lg font-bold ${s.cls}`}>{s.val}</p>
                <p className="text-[11px] text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-3 text-sm">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
            <GraduationCap className="h-4 w-4 text-[var(--color-primary)]" />
            Academic Enrollment
          </h3>
          {[
            {
              label: "Class & Section",
              val: `${student?.studentClass?.className || "N/A"}${
                sectionLabel ? ` (${sectionLabel})` : ""
              }`,
            },
            {
              label: "Class Teacher",
              val: classTeacher?.name || "Not assigned",
            },
            { label: "Admission No.", val: student?.admissionNumber || "N/A" },
            { label: "Roll No.", val: student?.rollNo || "Not assigned" },
            {
              label: "Admission Date",
              val: formatDisplayDate(student?.admissionDate),
            },
          ].map((row) => (
            <div key={row.label} className="flex justify-between gap-2">
              <span className="text-gray-500">{row.label}</span>
              <span className="font-semibold text-gray-900 text-right">
                {row.val}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subjects & Recent Exam Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="p-5 rounded-xl border border-gray-200 bg-white space-y-3">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
            <BookOpen className="h-4 w-4 text-[var(--color-primary)]" />
            Class Subjects ({subjects.length})
          </h3>
          {subjects.length > 0 ? (
            <div className="space-y-2">
              {subjects.map((sub) => (
                <div
                  key={sub._id}
                  className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 flex items-center justify-between gap-2"
                >
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      {sub.subjectName}
                    </p>
                    <p className="text-xs text-gray-500">
                      Teacher: {sub.attendee?.name || "Unassigned"}
                    </p>
                  </div>
                  {sub.subjectCode && (
                    <Badge variant="outline" className="font-mono text-xs bg-white">
                      {sub.subjectCode}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No subjects mapped to this class yet.</p>
          )}
        </div>

        <div className="p-5 rounded-xl border border-gray-200 bg-white space-y-3">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
            <Award className="h-4 w-4 text-[var(--color-primary)]" />
            Recent Exam Results ({results.length})
          </h3>
          {results.length > 0 ? (
            <div className="space-y-2">
              {results.map((res) => (
                <div
                  key={res._id}
                  className="p-3 rounded-lg border border-gray-200 bg-gray-50/60 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      {res.examName}
                    </p>
                    <p className="text-gray-500">
                      Score: {res.totalObtainedMarks ?? 0} / {res.totalMaxMarks ?? 0}
                    </p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="font-bold text-sm text-gray-900">
                      {res.percentage !== undefined ? `${res.percentage}%` : "N/A"}
                    </p>
                    {res.overallGrade && (
                      <Badge variant="outline" className="bg-white">
                        Grade {res.overallGrade}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">No exam results recorded yet.</p>
          )}
        </div>
      </div>
    </TabsContent>
  );
}
