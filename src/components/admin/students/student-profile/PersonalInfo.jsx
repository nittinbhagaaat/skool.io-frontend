import { TabsContent } from "@radix-ui/react-tabs";
import { Globe, School, User } from "lucide-react";
import { calculateAgeYears, formatDisplayDate, getSectionLabel } from "@/utils/profileFormatters";

const PersonalInfo = ({ student }) => {
  const age = calculateAgeYears(student?.dob);
  const sectionLabel = getSectionLabel(student?.section);
  const prevSchool = student?.previousSchool || {};

  return (
    <TabsContent value="personal" className="p-5 sm:p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="space-y-4 bg-gray-50/80 p-5 rounded-xl border border-gray-200">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
            <User className="h-4 w-4 text-[var(--color-primary)]" />
            Basic Information
          </h3>
          <div className="space-y-3 text-sm">
            {[
              { label: "Full Name", value: student?.name },
              { label: "Gender", value: student?.gender },
              {
                label: "Date of Birth",
                value: student?.dob
                  ? `${formatDisplayDate(student.dob)}${age !== null ? ` (${age} yrs)` : ""}`
                  : "Not specified",
              },
              { label: "Blood Group", value: student?.bloodGroup },
              { label: "Category", value: student?.category },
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
            Identity & Background
          </h3>
          <div className="space-y-3 text-sm">
            {[
              { label: "Nationality", value: student?.nationality },
              { label: "Religion", value: student?.religion },
              { label: "Caste", value: student?.caste },
              { label: "Aadhar Number", value: student?.aadharNumber },
              { label: "APAAR ID", value: student?.apaarId },
              { label: "PEN", value: student?.pen },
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
            <School className="h-4 w-4 text-[var(--color-primary)]" />
            Admission Snapshot
          </h3>
          <div className="space-y-3 text-sm">
            {[
              {
                label: "Class & Section",
                value: `${student?.studentClass?.className || "Not specified"}${
                  sectionLabel ? ` (${sectionLabel})` : ""
                }`,
              },
              { label: "Username", value: student?.username },
              { label: "Admission No.", value: student?.admissionNumber },
              { label: "Roll No.", value: student?.rollNo },
              {
                label: "Admission Date",
                value: formatDisplayDate(student?.admissionDate),
              },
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
      </div>

      {student?.hasPreviousSchool && (
        <div className="p-5 rounded-xl border border-gray-200 bg-gray-50/70 space-y-4">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 uppercase tracking-wide">
            <School className="h-4 w-4 text-[var(--color-primary)]" />
            Previous School & Transfer Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            {[
              { label: "School Name", value: prevSchool.name },
              { label: "Board", value: prevSchool.board },
              { label: "Medium", value: prevSchool.mediumOfInstruction },
              { label: "Last Class", value: prevSchool.lastClassAttended },
              { label: "TC Number", value: prevSchool.tcNumber },
              {
                label: "TC Issue Date",
                value: formatDisplayDate(prevSchool.tcIssueDate),
              },
            ].map((row) => (
              <div key={row.label} className="p-3 rounded-lg bg-white border border-gray-200">
                <p className="text-xs text-gray-500">{row.label}</p>
                <p className="font-semibold text-gray-900 mt-0.5">
                  {row.value || "Not specified"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </TabsContent>
  );
};

export default PersonalInfo;
