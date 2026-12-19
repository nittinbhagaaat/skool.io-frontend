const OBJECT_ID_REGEX = /^[0-9a-fA-F]{24}$/;

/**
 * Extracts a human-readable section name from a populated section object
 * or plain string, ignoring raw 24-hex ObjectIds and "[object Object]".
 */
export function getSectionName(section) {
  if (!section) return "";
  if (typeof section === "object") {
    return String(section.name || section.sectionName || "").trim();
  }
  const raw = String(section).trim();
  if (!raw || OBJECT_ID_REGEX.test(raw) || raw === "[object Object]") {
    return "";
  }
  return raw;
}

/**
 * Formats a class object into a clean display label (e.g. "Class 10 (A)"),
 * avoiding duplicate "Class Class 10" prefixes, "[object Object]", or raw IDs.
 */
export function formatClassLabel(cls, { prefixClass = false } = {}) {
  if (!cls) return "";
  if (typeof cls === "string") {
    return OBJECT_ID_REGEX.test(cls.trim()) ? "" : cls.trim();
  }

  const rawName = String(cls.className || "").trim();
  if (!rawName) return "";

  const displayName =
    prefixClass && !/^class\b/i.test(rawName)
      ? `Class ${rawName}`
      : rawName;

  const sectionName = getSectionName(cls.section);
  return sectionName && !displayName.includes(`(${sectionName})`)
    ? `${displayName} (${sectionName})`
    : displayName;
}
