import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";

/**
 * Compact inline clipboard copy trigger with temporary check feedback.
 */
const CopyButton = ({ value, label = "Value", className = "" }) => {
  const [copied, setCopied] = useState(false);

  if (!value) return null;

  const handleCopy = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(String(value));
      setCopied(true);
      toast.success(`${label} copied: ${value}`);
      setTimeout(() => setCopied(false), 1800);
    } catch (_err) {
      toast.error(`Failed to copy ${label.toLowerCase()}`);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy ${label.toLowerCase()}`}
      aria-label={`Copy ${label.toLowerCase()}`}
      className={`inline-flex items-center justify-center h-7 w-7 rounded-md border border-slate-200 bg-white text-slate-500 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-primary-light)] transition-colors shrink-0 ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-600" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </button>
  );
};

export default CopyButton;
