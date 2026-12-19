import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { CalendarClock, Clock, Eye, RotateCcw, Settings } from "lucide-react";
import styles from "@/theme/styles";

const toLocalParts = (isoOrDate) => {
  if (!isoOrDate) return { date: "", time: "" };
  const d = new Date(isoOrDate);
  if (Number.isNaN(d.getTime())) return { date: "", time: "" };
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return { date: `${yyyy}-${mm}-${dd}`, time: `${hh}:${min}` };
};

const combineDateAndTime = (dateStr, timeStr, defaultTime) => {
  if (!dateStr) return null;
  const effectiveTime = timeStr || defaultTime;
  const combined = new Date(`${dateStr}T${effectiveTime}:00`);
  if (Number.isNaN(combined.getTime())) return null;
  return combined.toISOString();
};

/**
 * Modal for configuring quiz timer, schedule window (open date/time and end date/time),
 * and student marks visibility/publishing controls.
 */
export default function QuizSettingsDialog({
  open,
  onOpenChange,
  settings,
  onApply,
}) {
  const [isTimed, setIsTimed] = useState(false);
  const [durationMinutes, setDurationMinutes] = useState("30");
  const [openDate, setOpenDate] = useState("");
  const [openTime, setOpenTime] = useState("");
  const [closeDate, setCloseDate] = useState("");
  const [closeTime, setCloseTime] = useState("");
  const [showMarksToStudents, setShowMarksToStudents] = useState(false);
  const [marksPublished, setMarksPublished] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;
    setIsTimed(Boolean(settings?.isTimed));
    setDurationMinutes(
      settings?.durationMinutes ? String(settings.durationMinutes) : "30"
    );
    const openParts = toLocalParts(settings?.opensAt);
    const closeParts = toLocalParts(settings?.closesAt);
    setOpenDate(openParts.date);
    setOpenTime(openParts.time);
    setCloseDate(closeParts.date);
    setCloseTime(closeParts.time);
    setShowMarksToStudents(Boolean(settings?.showMarksToStudents));
    setMarksPublished(Boolean(settings?.marksPublished));
    setError("");
  }, [open, settings]);

  const handleClearSchedule = () => {
    setOpenDate("");
    setOpenTime("");
    setCloseDate("");
    setCloseTime("");
    setError("");
  };

  const handleSaveSettings = () => {
    if (isTimed && (!Number(durationMinutes) || Number(durationMinutes) < 1)) {
      setError("Please enter a valid timer duration of at least 1 minute.");
      return;
    }

    if (openTime && !openDate) {
      setError("Please select an opening date along with the opening time.");
      return;
    }
    if (closeTime && !closeDate) {
      setError("Please select a closing date along with the closing time.");
      return;
    }

    const opensAt = combineDateAndTime(openDate, openTime, "00:00");
    const closesAt = combineDateAndTime(closeDate, closeTime, "23:59");

    if (opensAt && closesAt && new Date(closesAt) <= new Date(opensAt)) {
      setError("Closing date and time must be strictly after opening date and time.");
      return;
    }

    onApply({
      isTimed,
      durationMinutes: isTimed ? Number(durationMinutes) : null,
      opensAt,
      closesAt,
      showMarksToStudents,
      marksPublished: showMarksToStudents ? marksPublished : false,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-slate-900">
            <Settings className="h-5 w-5 text-[var(--color-primary)]" />
            Quiz Timing, Schedule & Marks Settings
          </DialogTitle>
          <DialogDescription>
            Configure attempt duration, open/close schedule constraints, and
            when students can view their scores.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {error && <div className={styles.alert.error}>{error}</div>}

          {/* Attempt Timer */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Timed Attempt
                  </p>
                  <p className="text-xs text-slate-500">
                    Enforce per-student countdown & auto-submit when time ends
                  </p>
                </div>
              </div>
              <Switch
                checked={isTimed}
                onCheckedChange={setIsTimed}
                aria-label="Enable timed quiz"
              />
            </div>

            {isTimed && (
              <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                <Label
                  htmlFor="settings-duration"
                  className="text-xs font-medium text-slate-700"
                >
                  Duration (minutes) *
                </Label>
                <Input
                  id="settings-duration"
                  type="number"
                  min="1"
                  max="300"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                  className="w-28 h-8 bg-white text-sm"
                />
              </div>
            )}
          </div>

          {/* Availability Window Constraints */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <CalendarClock className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Availability Schedule Window
                  </p>
                  <p className="text-xs text-slate-500">
                    Set optional open date/time and closing date/time
                  </p>
                </div>
              </div>
              {(openDate || closeDate) && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleClearSchedule}
                  className="h-7 px-2 text-xs text-slate-500 hover:text-[var(--color-primary)]"
                >
                  <RotateCcw className="h-3 w-3 mr-1" />
                  Clear
                </Button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-2.5">
                <p className="text-xs font-semibold text-slate-800">
                  Opens At (Start Date & Time)
                </p>
                <div className="space-y-1.5">
                  <Label htmlFor="quiz-open-date" className="text-[11px] text-slate-500">
                    Open Date
                  </Label>
                  <Input
                    id="quiz-open-date"
                    type="date"
                    value={openDate}
                    onChange={(e) => setOpenDate(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="quiz-open-time" className="text-[11px] text-slate-500">
                    Start Time (optional)
                  </Label>
                  <Input
                    id="quiz-open-time"
                    type="time"
                    value={openTime}
                    onChange={(e) => setOpenTime(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-white border border-slate-200 space-y-2.5">
                <p className="text-xs font-semibold text-slate-800">
                  Open Till (End Date & Time)
                </p>
                <div className="space-y-1.5">
                  <Label htmlFor="quiz-close-date" className="text-[11px] text-slate-500">
                    Closing Date
                  </Label>
                  <Input
                    id="quiz-close-date"
                    type="date"
                    value={closeDate}
                    onChange={(e) => setCloseDate(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="quiz-close-time" className="text-[11px] text-slate-500">
                    End Time (defaults 23:59)
                  </Label>
                  <Input
                    id="quiz-close-time"
                    type="time"
                    value={closeTime}
                    onChange={(e) => setCloseTime(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Marks Visibility */}
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Eye className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Allow Marks Visibility to Students
                  </p>
                  <p className="text-xs text-slate-500">
                    Keep disabled if students should not view scores
                  </p>
                </div>
              </div>
              <Switch
                checked={showMarksToStudents}
                onCheckedChange={(checked) => {
                  setShowMarksToStudents(checked);
                  if (!checked) setMarksPublished(false);
                }}
                aria-label="Allow marks visibility to students"
              />
            </div>

            {showMarksToStudents && (
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200">
                <span className="text-xs font-medium text-slate-700">
                  Publish marks immediately after submission
                </span>
                <Switch
                  checked={marksPublished}
                  onCheckedChange={setMarksPublished}
                  aria-label="Publish marks immediately"
                />
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            className={styles.button.primary}
            onClick={handleSaveSettings}
          >
            Apply Settings
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
