import { colors, DEFAULT_THEME, STOCK_DB_THEME, THEME_PRESETS, cssVars } from "./color";
import { styles } from "./styles";

const pickOverStockDefault = (dbVal, stockDefault, localDefault) => {
  if (!dbVal || dbVal.toLowerCase?.() === stockDefault.toLowerCase()) {
    return localDefault;
  }
  return dbVal;
};

/**
 * Resolve theme fetched from backend: if the school still has stock seeded DB
 * values, prefer current defaults from src/theme/color.js so local theme edits apply.
 */
export const resolveServerTheme = (fetched) => {
  if (!fetched) return DEFAULT_THEME;
  return {
    ...DEFAULT_THEME,
    ...fetched,
    primaryColor: pickOverStockDefault(
      fetched.primaryColor,
      STOCK_DB_THEME.primaryColor,
      DEFAULT_THEME.primaryColor
    ),
    primaryLight: pickOverStockDefault(
      fetched.primaryLight,
      STOCK_DB_THEME.primaryLight,
      DEFAULT_THEME.primaryLight
    ),
    primaryHover: pickOverStockDefault(
      fetched.primaryHover,
      STOCK_DB_THEME.primaryHover,
      DEFAULT_THEME.primaryHover
    ),
    textColor: pickOverStockDefault(
      fetched.textColor,
      STOCK_DB_THEME.textColor,
      DEFAULT_THEME.textColor
    ),
    textSecondary: pickOverStockDefault(
      fetched.textSecondary,
      STOCK_DB_THEME.textSecondary,
      DEFAULT_THEME.textSecondary
    ),
    backgroundColor: pickOverStockDefault(
      fetched.backgroundColor,
      STOCK_DB_THEME.backgroundColor,
      DEFAULT_THEME.backgroundColor
    ),
    sidebarColor: pickOverStockDefault(
      fetched.sidebarColor,
      STOCK_DB_THEME.sidebarColor,
      DEFAULT_THEME.sidebarColor
    ),
  };
};

/**
 * Resolve runtime primary color from a theme object, falling back to color.js.
 */
export const getPrimaryColor = (theme) =>
  theme?.primaryColor || DEFAULT_THEME.primaryColor;

/**
 * Merge dynamic school theme tokens with static project colors.
 */
export const getThemeColors = (theme) => ({
  ...colors,
  primary: theme?.primaryColor || colors.primary,
  primaryLight: theme?.primaryLight || colors.primaryLight,
  primaryHover: theme?.primaryHover || colors.primaryHover,
  text: theme?.textColor || colors.text,
  textSecondary: theme?.textSecondary || colors.textSecondary,
  background: theme?.backgroundColor || colors.background,
  sidebar: theme?.sidebarColor || colors.sidebar,
});

/**
 * Synchronize colors from src/theme/color.js (or a customized school theme)
 * onto CSS custom properties & Tailwind palette tokens on :root and body so
 * editing color.js immediately updates all UI elements and utility classes.
 */
export const syncThemeToDOM = (themeObj = DEFAULT_THEME) => {
  if (typeof document === "undefined") return;

  const resolved = getThemeColors(themeObj);
  const targets = [document.documentElement, document.body].filter(Boolean);

  const cssVariables = {
    // Semantic project tokens
    "--primary": resolved.primary,
    "--primary-foreground": resolved.textInverse,
    "--color-primary": resolved.primary,
    "--color-primary-light": resolved.primaryLight,
    "--color-primary-hover": resolved.primaryHover,
    "--color-primary-dark": resolved.primaryDark,
    "--color-primary-border": resolved.primaryBorder,
    "--color-primary-muted": resolved.primaryMuted,

    "--color-background": resolved.background,
    "--background": resolved.background,
    "--color-surface": resolved.surface,
    "--card": resolved.surface,
    "--color-surface-muted": resolved.surfaceMuted,
    "--color-sidebar": resolved.sidebar,
    "--color-border": resolved.border,
    "--color-border-medium": resolved.borderMedium,

    "--color-text": resolved.text,
    "--foreground": resolved.text,
    "--color-text-secondary": resolved.textSecondary,
    "--color-text-body": resolved.textBody,
    "--color-text-muted": resolved.textMuted,
    "--color-text-subtle": resolved.textSubtle,

    "--color-success": resolved.success,
    "--color-success-light": resolved.successLight,
    "--color-success-dark": resolved.successDark,
    "--color-success-border": resolved.successBorder,
    "--color-warning": resolved.warning,
    "--color-warning-light": resolved.warningLight,
    "--color-danger": resolved.danger,
    "--color-danger-light": resolved.dangerLight,
    "--color-info": resolved.info,
    "--color-info-light": resolved.infoLight,

    // Legacy portal custom variables
    "--theme-primary": resolved.primary,
    "--theme-primary-light": resolved.primaryLight,
    "--theme-bg": resolved.background,
    "--theme-sidebar": resolved.sidebar,

    // Map Tailwind palette utilities so existing utility classes obey color.js
    "--color-red-50": resolved.primaryLight,
    "--color-red-100": resolved.primaryLight,
    "--color-red-200": resolved.primaryBorder,
    "--color-red-300": resolved.primaryBorder,
    "--color-red-400": resolved.primaryMuted,
    "--color-red-500": resolved.primary,
    "--color-red-600": resolved.primary,
    "--color-red-700": resolved.primary,
    "--color-red-800": resolved.primaryHover,
    "--color-red-900": resolved.primaryDark,
    "--color-red-950": resolved.primaryDark,

    "--color-gray-50": resolved.background,
    "--color-gray-100": resolved.surfaceCardAlt,
    "--color-gray-200": resolved.border,
    "--color-gray-300": resolved.borderMedium,
    "--color-gray-400": resolved.textMuted,
    "--color-gray-500": resolved.textSubtle,
    "--color-gray-600": resolved.textSecondary,
    "--color-gray-700": resolved.textBody,
    "--color-gray-900": resolved.text,
    "--color-white": resolved.surface,
    "--color-black": resolved.black,

    "--color-emerald-50": resolved.successLight,
    "--color-emerald-200": resolved.successBorder,
    "--color-emerald-600": resolved.success,
    "--color-emerald-700": resolved.successDark,
    "--color-amber-50": resolved.warningLight,
    "--color-amber-500": resolved.warning,
  };

  targets.forEach((target) => {
    Object.entries(cssVariables).forEach(([key, value]) => {
      if (value) {
        target.style.setProperty(key, value);
      }
    });
  });
};

export { colors, DEFAULT_THEME, THEME_PRESETS, cssVars, styles };
