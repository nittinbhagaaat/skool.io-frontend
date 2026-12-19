/**
 * Centralized project color palette and theme presets.
 * All UI components, charts, sidebars, forms, and portals should import
 * colors from this single source of truth instead of hardcoding values.
 */

export const colors = {
  // Brand / Primary
  primary: "#b91c1c",
  primaryLight: "#fef2f2",
  primaryHover: "#991b1b",
  primaryDark: "#7f1d1d",
  primaryBorder: "#fecaca",
  primaryMuted: "#ef4444",

  // Surfaces & Backgrounds
  background: "#f9fafb",
  surface: "#ffffff",
  surfaceMuted: "#f8fafc",
  surfaceSubtle: "#f1f5f9",
  surfaceCardAlt: "#f3f4f6",
  sidebar: "#ffffff",

  // Borders & Dividers
  border: "#e5e7eb",
  borderLight: "#f3f4f6",
  borderMedium: "#d1d5db",
  borderSlate: "#e2e8f0",

  // Typography
  text: "#111827",
  textPrimary: "#0f172a",
  textSecondary: "#4b5563",
  textBody: "#374151",
  textMuted: "#9ca3af",
  textSubtle: "#6b7280",
  textInverse: "#ffffff",

  // Pure values
  white: "#ffffff",
  black: "#000000",

  // Semantic & Accent Palette
  accent: "#0284c7",
  success: "#10b981",
  successBright: "#22c55e",
  successDark: "#047857",
  successEmerald: "#059669",
  successGreen: "#16a34a",
  successLight: "#ecfdf5",
  successBorder: "#a7f3d0",

  warning: "#f59e0b",
  warningDark: "#d97706",
  warningLight: "#fffbeb",

  danger: "#ef4444",
  dangerStrong: "#dc2626",
  dangerLight: "#fef2f2",

  info: "#2563eb",
  infoLight: "#eff6ff",
  infoBlue: "#3b82f6",

  purple: "#8b5cf6",
  purpleVibrant: "#9333ea",
  purpleLight: "#a855f7",
  purpleSoft: "#8884d8",
  indigo: "#6366f1",
  pink: "#ec4899",
  pinkStrong: "#db2777",
  cyan: "#06b6d4",
  lime: "#84cc16",
  yellowSoft: "#fef08a",
  navy: "#1e3a8a",

  // Domain Status Palettes
  attendance: {
    present: "#22c55e",
    half_day: "#a855f7",
    absent: "#ef4444",
  },
  leaveStatus: {
    pending: "#f59e0b",
    approved: "#10b981",
    rejected: "#ef4444",
  },
  feeStatus: {
    paid: "#10b981",
    pending: "#a855f7",
    overdue: "#ef4444",
    partial_paid: "#f59e0b",
  },
  payrollStatus: {
    paid: "#10b981",
    pending: "#f59e0b",
    overdue: "#ef4444",
  },

  // Charts & Data Visualization
  chartPalette: [
    "#ef4444",
    "#f59e0b",
    "#10b981",
    "#3b82f6",
    "#8b5cf6",
    "#ec4899",
    "#06b6d4",
    "#84cc16",
  ],
  financeChartPalette: [
    "#dc2626",
    "#059669",
    "#d97706",
    "#2563eb",
    "#9333ea",
    "#db2777",
  ],
  genderChartPalette: ["#3b82f6", "#ec4899", "#8b5cf6", "#10b981"],
  chart: {
    axis: "#9ca3af",
    axisMuted: "#94a3b8",
    grid: "#e5e7eb",
    tooltipBg: "#ffffff",
    tooltipBorder: "#e5e7eb",
    seriesPrimary: "var(--color-primary, #b91c1c)",
    seriesBlue: "#2563eb",
    seriesBlueLight: "#3b82f6",
    seriesGreen: "#10b981",
    seriesGreenDark: "#059669",
    seriesRed: "#dc2626",
    seriesPurple: "#8b5cf6",
    seriesPurpleAlt: "#8884d8",
    seriesPurpleVibrant: "#9333ea",
    seriesIndigo: "#6366f1",
  },

  // Authentication & Hero Surfaces
  auth: {
    heroBg: "#2f0a0a",
    gridLine: "#ff0000",
  },

  // ID Card Designer Defaults
  idCard: {
    primary: "#b91c1c",
    secondary: "#f59e0b",
    background: "#ffffff",
    text: "#0f172a",
    highlightYellow: "#fef08a",
    navy: "#1e3a8a",
    emerald: "#047857",
    divider: "#e2e8f0",
    gridDot: "#000000",
  },
};

export const cssVars = {
  primary: `var(--color-primary, ${colors.primary})`,
  primaryLight: `var(--color-primary-light, ${colors.primaryLight})`,
  primaryHover: `var(--color-primary-hover, ${colors.primaryHover})`,
  background: `var(--color-background, ${colors.background})`,
  sidebar: `var(--color-sidebar, ${colors.sidebar})`,
  text: `var(--color-text, ${colors.text})`,
  textSecondary: `var(--color-text-secondary, ${colors.textSecondary})`,
};

export const STOCK_DB_THEME = {
  primaryColor: "#b91c1c",
  primaryLight: "#fef2f2",
  primaryHover: "#991b1b",
  textColor: "#111827",
  textSecondary: "#4b5563",
  backgroundColor: "#f9fafb",
  sidebarColor: "#ffffff",
};

export const DEFAULT_THEME = {
  primaryColor: colors.primary,
  primaryLight: colors.primaryLight,
  primaryHover: colors.primaryHover,
  textColor: colors.text,
  textSecondary: colors.textSecondary,
  backgroundColor: colors.background,
  sidebarColor: colors.sidebar,
  accentColor: colors.accent,
  logoUrl: "",
  customCss: "",
};

export const THEME_PRESETS = [
  {
    name: "Classic Crimson (Default)",
    primaryColor: colors.primary,
    primaryLight: colors.primaryLight,
    primaryHover: colors.primaryHover,
    backgroundColor: colors.background,
    sidebarColor: colors.sidebar,
    textColor: colors.text,
  },
  {
    name: "Royal Navy",
    primaryColor: "#1d4ed8",
    primaryLight: "#eff6ff",
    primaryHover: "#1e40af",
    backgroundColor: "#f8fafc",
    sidebarColor: "#ffffff",
    textColor: "#0f172a",
  },
  {
    name: "Emerald Forest",
    primaryColor: "#15803d",
    primaryLight: "#f0fdf4",
    primaryHover: "#166534",
    backgroundColor: "#f7fee7",
    sidebarColor: "#ffffff",
    textColor: "#14532d",
  },
  {
    name: "Royal Purple",
    primaryColor: "#7e22ce",
    primaryLight: "#faf5ff",
    primaryHover: "#6b21a8",
    backgroundColor: "#fcf5ff",
    sidebarColor: "#ffffff",
    textColor: "#3b0764",
  },
  {
    name: "Deep Amber",
    primaryColor: "#b45309",
    primaryLight: "#fffbeb",
    primaryHover: "#92400e",
    backgroundColor: "#fffdf5",
    sidebarColor: "#ffffff",
    textColor: "#451a03",
  },
  {
    name: "Slate Modern",
    primaryColor: "#334155",
    primaryLight: "#f8fafc",
    primaryHover: "#1e293b",
    backgroundColor: "#f1f5f9",
    sidebarColor: "#ffffff",
    textColor: "#0f172a",
  },
];

export default colors;
