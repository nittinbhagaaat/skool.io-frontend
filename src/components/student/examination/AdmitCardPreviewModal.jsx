import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { Calendar, Clock, Download, FileBadge2, Printer, UserCheck } from "lucide-react";

import Modal from "@/components/common/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SCHOOL_PATH, STUDENT_PATH, getImageUrl } from "@/utils/constants";

const formatDate = (dateString) => {
  if (!dateString) return "-";
  const d = new Date(dateString);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (time) => {
  if (!time) return "";
  const d = new Date(`2000-01-01T${time}`);
  if (Number.isNaN(d.getTime())) return time;
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
};

/**
 * Printable official Examination Admit Card preview modal for students.
 */
export default function AdmitCardPreviewModal({ isOpen, onClose, admitCard }) {
  const printRef = useRef(null);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `AdmitCard-${admitCard?.examination?.name || "Exam"}-${
      admitCard?.student?.admissionNumber || admitCard?.student?.username || "Student"
    }`,
  });

  if (!admitCard) return null;

  const {
    examination = {},
    student = {},
    school = {},
    includeDatesheet = false,
    instructions = "",
    schedules = [],
  } = admitCard;

  const studentAvatar = student?.studentImage
    ? getImageUrl(student.studentImage, STUDENT_PATH)
    : null;
  const schoolLogo = school?.logo ? getImageUrl(school.logo, SCHOOL_PATH) : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Examination Admit Card"
      subtitle={examination?.name || "Official Hall Ticket"}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <FileBadge2 className="h-4 w-4 text-[var(--color-primary)]" />
            <span>
              {includeDatesheet
                ? "Includes Exam Subject Datesheet"
                : "General Hall Ticket (Without Datesheet)"}
            </span>
          </div>
          <Button type="button" variant="primary" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4" />
            Download / Print PDF
          </Button>
        </div>

        {/* Printable Sheet */}
        <div
          ref={printRef}
          className="border-2 border-slate-300 rounded-xl overflow-hidden bg-white text-slate-900 print:border-slate-800 print:rounded-none"
        >
          {/* School Banner */}
          <div className="bg-[var(--color-primary)] text-white px-5 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {schoolLogo ? (
                <img
                  src={schoolLogo}
                  alt="School Logo"
                  className="h-12 w-12 rounded-full bg-white object-contain border border-white/40 shrink-0"
                />
              ) : (
                <div className="h-12 w-12 rounded-full bg-white/15 flex items-center justify-center font-bold text-lg shrink-0">
                  {(school?.name || "S").charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <h2 className="text-lg font-bold tracking-tight truncate">
                  {school?.name || "School Name"}
                </h2>
                <p className="text-xs text-white/85 truncate">
                  {[
                    school?.address?.city,
                    school?.address?.state,
                    school?.contact?.phone,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "Examination Hall Ticket"}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <Badge className="bg-white text-[var(--color-primary)] font-extrabold text-[11px] px-2.5 py-1">
                ADMIT CARD
              </Badge>
              {school?.session && (
                <p className="text-[11px] text-white/90 mt-1">Session {school.session}</p>
              )}
            </div>
          </div>

          <div className="p-5 space-y-5">
            {/* Exam Header Strip */}
            <div className="rounded-lg bg-slate-50 border border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="text-slate-500 uppercase font-semibold tracking-wider text-[10px]">
                  Examination
                </span>
                <p className="font-bold text-sm text-slate-900">{examination?.name}</p>
              </div>
              <div className="flex items-center gap-4 text-slate-700">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  {formatDate(examination?.startDate)} – {formatDate(examination?.endDate)}
                </span>
              </div>
            </div>

            {/* Candidate Particulars + Photo */}
            <div className="flex flex-col sm:flex-row gap-4 items-start justify-between border border-slate-200 rounded-lg p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 flex-1 text-xs w-full">
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-semibold">
                    Candidate Name
                  </span>
                  <p className="font-bold text-sm text-slate-900">{student?.name || "N/A"}</p>
                </div>
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-semibold">
                    Admission No. / Username
                  </span>
                  <p className="font-semibold text-slate-900">
                    {student?.admissionNumber || "N/A"} ({student?.username || "-"})
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-semibold">
                    Class & Section
                  </span>
                  <p className="font-semibold text-slate-900">
                    {student?.studentClass?.className || "N/A"}
                    {student?.section?.name ? ` (${student.section.name})` : ""}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-semibold">
                    Date of Birth
                  </span>
                  <p className="font-medium text-slate-800">{formatDate(student?.dob)}</p>
                </div>
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-semibold">
                    Guardian Name
                  </span>
                  <p className="font-medium text-slate-800">
                    {student?.guardian?.name || "N/A"}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 uppercase text-[10px] font-semibold">
                    Gender
                  </span>
                  <p className="font-medium text-slate-800">{student?.gender || "N/A"}</p>
                </div>
              </div>

              <div className="w-24 h-28 rounded-lg border border-slate-300 bg-slate-50 overflow-hidden flex flex-col items-center justify-center shrink-0 self-center sm:self-start">
                {studentAvatar ? (
                  <img
                    src={studentAvatar}
                    alt={student?.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <UserCheck className="h-7 w-7 text-slate-300" />
                    <span className="text-[10px] text-slate-400 mt-1">Photo</span>
                  </>
                )}
              </div>
            </div>

            {/* Optional Datesheet Table */}
            {includeDatesheet && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Examination Schedule (Datesheet)
                </h3>
                {schedules.length > 0 ? (
                  <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                        <tr>
                          <th className="py-2 px-3 text-left font-semibold">#</th>
                          <th className="py-2 px-3 text-left font-semibold">Subject</th>
                          <th className="py-2 px-3 text-left font-semibold">Date</th>
                          <th className="py-2 px-3 text-right font-semibold">Timing</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {schedules.map((row, idx) => (
                          <tr key={row._id || idx}>
                            <td className="py-2 px-3 text-slate-500">{idx + 1}</td>
                            <td className="py-2 px-3 font-semibold text-slate-900">
                              {row.subject?.subjectName || "Subject"}
                              {row.subject?.subjectCode ? (
                                <span className="text-slate-400 font-normal ml-1">
                                  ({row.subject.subjectCode})
                                </span>
                              ) : null}
                            </td>
                            <td className="py-2 px-3 text-slate-700">{formatDate(row.date)}</td>
                            <td className="py-2 px-3 text-right text-slate-700 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3 text-slate-400" />
                                {formatTime(row.startTime)} – {formatTime(row.endTime)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                    Datesheet schedule for your class has not been posted yet.
                  </p>
                )}
              </div>
            )}

            {/* Instructions */}
            <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs space-y-1">
              <p className="font-bold text-slate-700 uppercase text-[10px]">
                Instructions to Candidates
              </p>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {instructions ||
                  "1. Bring this Admit Card and your valid School ID card to the examination hall.\n2. Report at least 15 minutes before the scheduled examination time."}
              </p>
            </div>

            {/* Signatures */}
            <div className="pt-6 grid grid-cols-2 gap-6 text-xs text-slate-600">
              <div>
                <div className="border-t border-slate-300 pt-1.5 w-40">
                  Candidate Signature
                </div>
              </div>
              <div className="flex flex-col items-end">
                <div className="border-t border-slate-300 pt-1.5 w-44 text-right">
                  {school?.principalName ? `${school.principalName} · ` : ""}
                  Principal / Controller
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button type="button" variant="primary" onClick={handlePrint}>
            <Download className="h-4 w-4" />
            Save / Print PDF
          </Button>
        </div>
      </div>
    </Modal>
  );
}
