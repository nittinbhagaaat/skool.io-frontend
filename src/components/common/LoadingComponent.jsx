import React from "react";

/**
 * Simple, lightweight, theme-aware loading indicator.
 * Uses CSS variables synced from src/theme/color.js.
 */
export default function LoadingComponent({
  message = "Loading...",
  fullScreen = true,
}) {
  const wrapperClass = fullScreen
    ? "fixed inset-0 z-50 bg-[var(--color-background)]/85 backdrop-blur-xs flex items-center justify-center"
    : "w-full py-10 flex items-center justify-center";

  return (
    <div role="status" aria-live="polite" className={wrapperClass}>
      <div className="flex flex-col items-center gap-3 px-6 py-5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-sm">
        <span
          aria-hidden="true"
          className="h-8 w-8 rounded-full border-[3px] border-[var(--color-primary-light)] border-t-[var(--color-primary)] animate-spin"
        />
        <p className="text-sm font-medium text-[var(--color-text-secondary)]">
          {message}
        </p>
      </div>
    </div>
  );
}
