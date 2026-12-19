import { colors, cssVars } from "./color";

/**
 * Centralized UI style tokens built from CSS theme variables backed by color.js.
 * Editing color.js automatically propagates to all styles below.
 */
export const styles = {
  // Page & Layout Shells
  page: "min-h-screen bg-[var(--color-background)] p-4 sm:p-6",
  pageCompact: "bg-[var(--color-background)] px-4 sm:px-6 py-4",
  container: "max-w-7xl mx-auto space-y-6",
  containerCompact: "max-w-6xl mx-auto space-y-4",
  mainShell:
    "flex-1 flex flex-col min-w-0 overflow-hidden bg-[var(--color-background)] relative",
  topBar:
    "h-16 bg-[var(--color-surface)]/95 backdrop-blur-xs border-b border-[var(--color-border)] px-4 flex items-center justify-between gap-3 sticky top-0 z-30",

  // Sidebar & Navigation
  sidebar: {
    container:
      "w-64 h-screen bg-[var(--color-sidebar)] border-r border-[var(--color-border)]",
    trigger:
      "size-8 rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)] transition-colors shrink-0",
  },

  // Surface Cards & Modals
  card: "bg-[var(--color-surface)] rounded-xl shadow-sm border border-[var(--color-border)] overflow-hidden",
  cardPadded:
    "bg-[var(--color-surface)] rounded-xl shadow-sm border border-[var(--color-border)] p-6",
  cardSection:
    "bg-[var(--color-background)] p-4 rounded-xl border border-[var(--color-border)]",
  modalHeader:
    "flex justify-between items-center px-6 py-4 border-b border-[var(--color-border)] bg-[var(--color-primary)] text-white rounded-t-xl",

  // Buttons
  button: {
    primary:
      "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-sm transition-colors",
    outline:
      "border border-[var(--color-border-medium)] bg-[var(--color-surface)] text-[var(--color-text-body)] hover:bg-[var(--color-background)] transition-colors",
    outlinePrimary:
      "border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors",
    ghostDanger:
      "text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]",
  },

  // Inputs
  inputFocus:
    "border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-[var(--color-primary)]",

  // Status Badges & Banners
  badge: {
    primary:
      "bg-[var(--color-primary-light)] text-[var(--color-primary)] border-[var(--color-primary-border)]",
    publishedInline: {
      backgroundColor: colors.successLight,
      color: colors.successDark,
      borderColor: colors.successBorder,
    },
  },
  alert: {
    error:
      "px-3.5 py-2.5 rounded-lg bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] text-xs sm:text-sm flex items-center justify-between gap-2 shadow-xs",
    warning:
      "p-2.5 bg-[var(--color-warning-light)] border border-[var(--color-warning)] rounded-lg text-xs text-amber-800",
    paymentDue:
      "bg-[var(--color-primary-light)] border-b border-[var(--color-primary-border)] text-[var(--color-primary)] px-4 py-3 flex items-center shadow-sm z-50 sticky top-0 w-full animate-in slide-in-from-top duration-500",
  },

  // Charts & Data Visualization
  chartTooltip: {
    backgroundColor: colors.chart.tooltipBg,
    border: `1px solid ${colors.chart.tooltipBorder}`,
    borderRadius: "8px",
    fontSize: "12px",
  },
  chartTooltipWhiteBorder: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },

  // Dynamic Option Card (using live theme CSS vars)
  selectableCard: (isSelected) => ({
    borderColor: isSelected ? cssVars.primary : colors.border,
    backgroundColor: isSelected ? cssVars.primaryLight : colors.surface,
  }),

  // Toast Notifications
  toastClassNames: {
    toast:
      "bg-gray-900 text-white border border-gray-700 rounded-lg shadow-lg",
    success: "bg-green-700",
    error: "bg-[var(--color-primary)]",
    warning: "bg-yellow-600 text-black",
    info: "bg-gray-800",
    title: "text-white font-semibold",
    description: "text-gray-300",
  },
};

export default styles;
