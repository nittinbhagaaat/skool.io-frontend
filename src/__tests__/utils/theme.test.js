import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  colors,
  DEFAULT_THEME,
  THEME_PRESETS,
  cssVars,
  styles,
  getPrimaryColor,
  getThemeColors,
  syncThemeToDOM,
} from "@/theme";
import defaultColorExport from "@/theme/color";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../..");

function collectJsFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "theme" || entry.name === "__tests__" || entry.name === "test") {
        continue;
      }
      results.push(...collectJsFiles(full));
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe("Centralized Theme System (color.js & styles.js)", () => {
  it("exports unified colors, DEFAULT_THEME, THEME_PRESETS, cssVars, and styles", () => {
    expect(defaultColorExport).toBe(colors);
    expect(colors.primary).toMatch(/^#[0-9a-fA-F]{3,8}$/);
    expect(DEFAULT_THEME.primaryColor).toBe(colors.primary);
    expect(DEFAULT_THEME.primaryLight).toBe(colors.primaryLight);
    expect(THEME_PRESETS.length).toBeGreaterThanOrEqual(6);
    expect(cssVars.primary).toContain(colors.primary);
    expect(styles.page).toBeTruthy();
    expect(styles.card).toBeTruthy();
    expect(styles.chartTooltip.backgroundColor).toBe(colors.chart.tooltipBg);
  });

  it("synchronizes color.js variables and Tailwind palette variables onto the DOM", () => {
    syncThemeToDOM({
      primaryColor: "#1d4ed8",
      primaryLight: "#eff6ff",
      primaryHover: "#1e40af",
      backgroundColor: "#f1f5f9",
      textColor: "#0f172a",
    });

    const rootStyle = document.documentElement.style;
    expect(rootStyle.getPropertyValue("--color-primary")).toBe("#1d4ed8");
    expect(rootStyle.getPropertyValue("--color-red-700")).toBe("#1d4ed8");
    expect(rootStyle.getPropertyValue("--color-red-800")).toBe("#1e40af");
    expect(rootStyle.getPropertyValue("--color-red-50")).toBe("#eff6ff");
    expect(rootStyle.getPropertyValue("--color-background")).toBe("#f1f5f9");
    expect(rootStyle.getPropertyValue("--color-gray-50")).toBe("#f1f5f9");
    expect(rootStyle.getPropertyValue("--background")).toBe("#f1f5f9");
    expect(rootStyle.getPropertyValue("--foreground")).toBe("#0f172a");
  });

  it("resolves dynamic school theme overrides via getPrimaryColor and getThemeColors", () => {
    expect(getPrimaryColor(null)).toBe(colors.primary);
    expect(getPrimaryColor({ primaryColor: "#1d4ed8" })).toBe("#1d4ed8");

    const merged = getThemeColors({
      primaryColor: "#15803d",
      primaryLight: "#f0fdf4",
    });
    expect(merged.primary).toBe("#15803d");
    expect(merged.primaryLight).toBe("#f0fdf4");
    expect(merged.success).toBe(colors.success);
  });

  it("enforces zero hardcoded hex literals in frontend JS/JSX files outside src/theme", () => {
    const files = collectJsFiles(srcRoot);
    const hexRegex = /#[0-9a-fA-F]{3,8}\b/g;
    const offendingFiles = [];

    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      const matches = content.match(hexRegex);
      if (matches && matches.length > 0) {
        offendingFiles.push({
          file: path.relative(srcRoot, file),
          matches,
        });
      }
    }

    expect(offendingFiles).toEqual([]);
  });
});
