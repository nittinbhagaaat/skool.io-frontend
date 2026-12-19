import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { CheckSquare, CircleDot, FileText, Plus, Trash2 } from "lucide-react";

const TYPE_META = {
  mcq: { label: "MCQ (Single Choice)", icon: CircleDot },
  msq: { label: "MSQ (Multiple Select)", icon: CheckSquare },
  descriptive: { label: "Descriptive", icon: FileText },
};

/**
 * Shared question editor body reused identically for standalone questions (1)
 * and nested sub-questions (1.1, 1.2, ...).
 */
export default function QuizQuestionEditorFields({
  item,
  numberLabel,
  onChange,
  onRemove,
  canRemove = true,
  isSubQuestion = false,
}) {
  const options = Array.isArray(item.options) ? item.options : [];
  const meta = TYPE_META[item.type] || TYPE_META.mcq;
  const TypeIcon = meta.icon;

  const handleTypeChange = (nextType) => {
    if (nextType === "descriptive") {
      onChange({ ...item, type: nextType, options: [] });
      return;
    }

    const baseOptions =
      options.length >= 2
        ? options.map((opt) => ({ ...opt }))
        : [
            { text: "", isCorrect: true },
            { text: "", isCorrect: false },
          ];

    if (nextType === "mcq") {
      const firstCorrectIdx = baseOptions.findIndex((o) => o.isCorrect);
      const targetIdx = firstCorrectIdx >= 0 ? firstCorrectIdx : 0;
      onChange({
        ...item,
        type: nextType,
        options: baseOptions.map((o, idx) => ({
          ...o,
          isCorrect: idx === targetIdx,
        })),
      });
      return;
    }

    onChange({ ...item, type: nextType, options: baseOptions });
  };

  const handleOptionTextChange = (optIdx, text) => {
    onChange({
      ...item,
      options: options.map((opt, idx) =>
        idx === optIdx ? { ...opt, text } : opt
      ),
    });
  };

  const handleToggleCorrect = (optIdx) => {
    if (item.type === "mcq") {
      onChange({
        ...item,
        options: options.map((opt, idx) => ({
          ...opt,
          isCorrect: idx === optIdx,
        })),
      });
      return;
    }

    onChange({
      ...item,
      options: options.map((opt, idx) =>
        idx === optIdx ? { ...opt, isCorrect: !opt.isCorrect } : opt
      ),
    });
  };

  const handleAddOption = () => {
    onChange({
      ...item,
      options: [...options, { text: "", isCorrect: false }],
    });
  };

  const handleRemoveOption = (optIdx) => {
    if (options.length <= 2) return;
    const next = options.filter((_, idx) => idx !== optIdx);
    if (item.type === "mcq" && !next.some((o) => o.isCorrect) && next[0]) {
      next[0] = { ...next[0], isCorrect: true };
    }
    onChange({ ...item, options: next });
  };

  return (
    <div
      className={`space-y-4 ${
        isSubQuestion
          ? "p-4 rounded-xl border border-[var(--color-primary-border)]/70 bg-[var(--color-background)]"
          : ""
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)] font-bold"
          >
            Q{numberLabel}
          </Badge>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <TypeIcon className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            {meta.label}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-44">
            <Select value={item.type} onValueChange={handleTypeChange}>
              <SelectTrigger
                aria-label={`Question ${numberLabel} type`}
                className="h-8 text-xs bg-white"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mcq">MCQ (Single Choice)</SelectItem>
                <SelectItem value="msq">MSQ (Multiple Select)</SelectItem>
                <SelectItem value="descriptive">Descriptive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-1.5">
            <Label
              htmlFor={`marks-${numberLabel}`}
              className="text-xs text-slate-600"
            >
              Marks
            </Label>
            <Input
              id={`marks-${numberLabel}`}
              type="number"
              min="0.5"
              step="0.5"
              value={item.marks}
              onChange={(e) =>
                onChange({ ...item, marks: e.target.value })
              }
              className="w-20 h-8 text-xs bg-white"
            />
          </div>

          {canRemove && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onRemove}
              className="h-8 px-2 text-slate-500 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
              aria-label={`Remove question ${numberLabel}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs font-semibold text-slate-700">
          {isSubQuestion
            ? `Sub-question ${numberLabel} prompt *`
            : `Question ${numberLabel} text *`}
        </Label>
        <Textarea
          rows={2}
          value={item.questionText}
          onChange={(e) =>
            onChange({ ...item, questionText: e.target.value })
          }
          placeholder={`Enter question ${numberLabel} prompt...`}
          className="bg-white text-sm resize-none"
        />
      </div>

      {(item.type === "mcq" || item.type === "msq") && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs font-semibold text-slate-700">
              Options{" "}
              <span className="font-normal text-slate-500">
                (
                {item.type === "mcq"
                  ? "select 1 correct answer"
                  : "select all correct answers"}
                )
              </span>
            </Label>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddOption}
              className="h-7 px-2.5 text-xs border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
            >
              <Plus className="h-3.5 w-3.5 mr-1" />
              Add Option
            </Button>
          </div>

          <div className="space-y-2">
            {options.map((opt, optIdx) => (
              <div key={optIdx} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleCorrect(optIdx)}
                  aria-label={`Mark option ${optIdx + 1} of question ${numberLabel} as correct`}
                  className={`h-8 px-2.5 rounded-lg border text-xs font-semibold shrink-0 transition-colors ${
                    opt.isCorrect
                      ? "bg-[var(--color-primary)] border-[var(--color-primary)] text-white"
                      : "bg-white border-slate-300 text-slate-600 hover:border-[var(--color-primary)]"
                  }`}
                >
                  {item.type === "mcq" ? (
                    <span>{opt.isCorrect ? "Correct" : "Select"}</span>
                  ) : (
                    <span>{opt.isCorrect ? "Checked" : "Check"}</span>
                  )}
                </button>
                <Input
                  value={opt.text}
                  onChange={(e) =>
                    handleOptionTextChange(optIdx, e.target.value)
                  }
                  placeholder={`Option ${optIdx + 1}`}
                  className="h-8 text-sm bg-white"
                />
                {options.length > 2 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveOption(optIdx)}
                    className="h-8 w-8 shrink-0 text-slate-400 hover:text-[var(--color-primary)]"
                    aria-label={`Delete option ${optIdx + 1}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {item.type === "descriptive" && (
        <p className="text-xs text-slate-500 bg-white border border-dashed border-slate-300 rounded-lg px-3 py-2">
          Students will write a free-text descriptive response, graded manually
          from the submissions screen.
        </p>
      )}
    </div>
  );
}
