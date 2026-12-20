import { colors } from "@/theme";

export const FONT_OPTIONS = [
  { name: "Inter (Modern Clean)", value: "Inter" },
  { name: "Roboto (Classic Sans)", value: "Roboto" },
  { name: "Poppins (Rounded Tech)", value: "Poppins" },
  { name: "Outfit (Geometric Premium)", value: "Outfit" },
  { name: "Cinzel (Traditional Elegant)", value: "Cinzel" },
  { name: "Montserrat (Bold Corporate)", value: "Montserrat" },
];

export const SAMPLE_PREVIEW_DATA = {
  STUDENT: {
    schoolName: "KARVIDYA PUBLIC SCHOOL",
    subtitle: "STUDENT IDENTITY CARD",
    name: "Aarav Kumar Sharma",
    admissionNumber: "Adm No  :  2026-STU-042",
    employeeId: "Adm No  :  2026-STU-042",
    className: "Class     :  Class 10 (A)",
    department: "Class     :  Class 10 (A)",
    fatherName: "Father    :  Rajesh Sharma",
    dob: "D.O.B     :  14-05-2010",
    bloodGroup: "Blood     :  B+",
    contact: "Contact :  +91 98765 43210",
    address: "Address :  Sector 14, New Delhi",
    validityText: "Valid: Session 2026-27",
    customFooter: "Property of School. Please return if found.",
  },
  TEACHER: {
    schoolName: "KARVIDYA PUBLIC SCHOOL",
    subtitle: "FACULTY IDENTITY CARD",
    name: "Dr. Priya Verma",
    admissionNumber: "Emp ID  :  TCH-2026-014",
    employeeId: "Emp ID  :  TCH-2026-014",
    className: "Dept      :  Science & Physics",
    department: "Dept      :  Science & Physics",
    fatherName: "Role      :  Senior Faculty",
    dob: "D.O.B     :  19-08-1989",
    bloodGroup: "Blood     :  O+",
    contact: "Contact :  +91 98111 22334",
    address: "Address :  Model Town, New Delhi",
    validityText: "Valid: Academic Staff 2026-27",
    customFooter: "Official Staff ID. Carry visibly on campus.",
  },
};

export const DYNAMIC_FIELD_CATALOG = [
  { key: "name", label: "Full Name", sampleKey: "name", fontSize: 14, fontWeight: "bold", colorToken: "primary" },
  { key: "admissionNumber", label: "Adm No / Emp ID", sampleKey: "admissionNumber", fontSize: 10, fontWeight: "600", colorToken: "text" },
  { key: "className", label: "Class / Department", sampleKey: "className", fontSize: 10, fontWeight: "600", colorToken: "text" },
  { key: "fatherName", label: "Father / Role", sampleKey: "fatherName", fontSize: 10, fontWeight: "600", colorToken: "text" },
  { key: "dob", label: "Date of Birth", sampleKey: "dob", fontSize: 10, fontWeight: "600", colorToken: "text" },
  { key: "bloodGroup", label: "Blood Group", sampleKey: "bloodGroup", fontSize: 10, fontWeight: "600", colorToken: "text" },
  { key: "contact", label: "Emergency Contact", sampleKey: "contact", fontSize: 10, fontWeight: "600", colorToken: "text" },
  { key: "address", label: "Address", sampleKey: "address", fontSize: 9, fontWeight: "normal", colorToken: "text" },
  { key: "schoolName", label: "School Title", sampleKey: "schoolName", fontSize: 13, fontWeight: "bold", colorToken: "primary" },
  { key: "subtitle", label: "Card Subtitle", sampleKey: "subtitle", fontSize: 9, fontWeight: "600", colorToken: "secondary" },
  { key: "validityText", label: "Session / Validity", sampleKey: "validityText", fontSize: 9, fontWeight: "600", colorToken: "text" },
  { key: "customFooter", label: "Footer Notice", sampleKey: "customFooter", fontSize: 8, fontWeight: "normal", colorToken: "text" },
];

export const ID_CARD_COLOR_THEMES = [
  {
    id: "crimson",
    name: "Classic Crimson",
    primary: colors.idCard.primary,
    secondary: colors.idCard.secondary,
    accent: colors.idCard.highlightYellow,
    surface: colors.idCard.background,
    text: colors.idCard.text,
  },
  {
    id: "navy",
    name: "Royal Navy",
    primary: colors.idCard.navy,
    secondary: colors.accent,
    accent: colors.idCard.highlightYellow,
    surface: colors.idCard.background,
    text: colors.idCard.text,
  },
  {
    id: "emerald",
    name: "Emerald Scholar",
    primary: colors.idCard.emerald,
    secondary: colors.success,
    accent: colors.successLight,
    surface: colors.idCard.background,
    text: colors.idCard.text,
  },
  {
    id: "purple",
    name: "Regal Purple",
    primary: colors.purpleVibrant,
    secondary: colors.indigo,
    accent: colors.idCard.highlightYellow,
    surface: colors.idCard.background,
    text: colors.idCard.text,
  },
  {
    id: "modern-dark",
    name: "Modern Slate",
    primary: colors.textPrimary,
    secondary: colors.info,
    accent: colors.borderSlate,
    surface: colors.idCard.background,
    text: colors.idCard.text,
  },
];

export const SWATCH_COLORS = [
  colors.idCard.primary,
  colors.idCard.navy,
  colors.idCard.emerald,
  colors.purpleVibrant,
  colors.textPrimary,
  colors.idCard.secondary,
  colors.accent,
  colors.white,
  colors.surfaceSubtle,
  colors.idCard.divider,
];

export const STARTER_LAYOUTS = [
  {
    id: "classic-landscape",
    name: "Classic Crest",
    description: "Traditional school header with photo, structured info & QR",
    orientation: "landscape",
  },
  {
    id: "modern-split-landscape",
    name: "Modern Sidebar",
    description: "Bold left color band with rounded avatar and clean typography",
    orientation: "landscape",
  },
  {
    id: "minimal-landscape",
    name: "Clean Minimal",
    description: "Airy white design with thin top accent bar and card badge",
    orientation: "landscape",
  },
  {
    id: "vertical-portrait",
    name: "Vertical Badge",
    description: "Conference/lanyard portrait layout with centered photo & QR",
    orientation: "portrait",
  },
  {
    id: "executive-portrait",
    name: "Executive Pass",
    description: "Sleek portrait frame ideal for teachers, staff & senior classes",
    orientation: "portrait",
  },
];

export function getCanvasDimensions(orientation) {
  return orientation === "portrait"
    ? { width: 265, height: 420 }
    : { width: 420, height: 265 };
}

export function buildLayoutPreset(
  layoutId = "classic-landscape",
  targetType = "STUDENT",
  palette = ID_CARD_COLOR_THEMES[0]
) {
  const sample = SAMPLE_PREVIEW_DATA[targetType] || SAMPLE_PREVIEW_DATA.STUDENT;
  const primary = palette.primary || colors.idCard.primary;
  const secondary = palette.secondary || colors.idCard.secondary;
  const accent = palette.accent || colors.idCard.highlightYellow;
  const text = palette.text || colors.idCard.text;

  if (layoutId === "modern-split-landscape") {
    return {
      orientation: "landscape",
      primaryColor: primary,
      secondaryColor: secondary,
      backgroundColor: colors.white,
      textColor: text,
      elements: [
        { id: "side-bar", type: "shape", content: "", x: 0, y: 0, width: 105, height: 265, backgroundColor: primary, zIndex: 1 },
        { id: "side-accent", type: "shape", content: "", x: 105, y: 0, width: 5, height: 265, backgroundColor: secondary, zIndex: 1 },
        { id: "school-logo", type: "logo", content: "LOGO", x: 32, y: 16, width: 40, height: 40, borderRadius: 8, zIndex: 2 },
        { id: "photo", type: "photo", content: "PHOTO", x: 17, y: 70, width: 70, height: 86, borderColor: colors.white, borderWidth: 2, borderRadius: 10, zIndex: 2 },
        { id: "qr-code", type: "qr", content: "QR", x: 28, y: 170, width: 48, height: 48, borderColor: colors.white, borderWidth: 2, borderRadius: 6, zIndex: 2 },
        { id: "validity", type: "placeholder", content: sample.validityText, fieldKey: "validityText", x: 6, y: 230, width: 92, height: 18, fontSize: 8, fontWeight: "600", color: colors.white, textAlign: "center", zIndex: 3 },
        { id: "school-title", type: "placeholder", content: sample.schoolName, fieldKey: "schoolName", x: 122, y: 16, width: 282, height: 20, fontSize: 13, fontWeight: "bold", color: primary, textAlign: "left", zIndex: 3 },
        { id: "school-subtitle", type: "placeholder", content: sample.subtitle, fieldKey: "subtitle", x: 122, y: 36, width: 282, height: 14, fontSize: 9, fontWeight: "600", color: secondary, textAlign: "left", zIndex: 3 },
        { id: "divider-top", type: "divider", content: "", x: 122, y: 55, width: 280, height: 2, backgroundColor: colors.idCard.divider, zIndex: 2 },
        { id: "person-name", type: "placeholder", content: sample.name, fieldKey: "name", x: 122, y: 66, width: 280, height: 24, fontSize: 15, fontWeight: "bold", color: text, zIndex: 3 },
        { id: "lbl-id", type: "placeholder", content: sample.admissionNumber, fieldKey: targetType === "TEACHER" ? "employeeId" : "admissionNumber", x: 122, y: 96, width: 270, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-dept", type: "placeholder", content: sample.className, fieldKey: targetType === "TEACHER" ? "department" : "className", x: 122, y: 116, width: 270, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-dob", type: "placeholder", content: sample.dob, fieldKey: "dob", x: 122, y: 136, width: 270, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-contact", type: "placeholder", content: sample.contact, fieldKey: "contact", x: 122, y: 156, width: 270, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "signature", type: "signature", content: "SIGN", x: 315, y: 202, width: 85, height: 34, zIndex: 3 },
        { id: "footer-text", type: "placeholder", content: sample.customFooter, fieldKey: "customFooter", x: 122, y: 242, width: 280, height: 14, fontSize: 8, color: colors.textSubtle, zIndex: 3 },
      ],
    };
  }

  if (layoutId === "minimal-landscape") {
    return {
      orientation: "landscape",
      primaryColor: primary,
      secondaryColor: colors.idCard.divider,
      backgroundColor: colors.white,
      textColor: text,
      elements: [
        { id: "top-strip", type: "shape", content: "", x: 0, y: 0, width: 420, height: 8, backgroundColor: primary, zIndex: 1 },
        { id: "school-logo", type: "logo", content: "LOGO", x: 18, y: 18, width: 34, height: 34, borderRadius: 6, zIndex: 2 },
        { id: "school-title", type: "placeholder", content: sample.schoolName, fieldKey: "schoolName", x: 60, y: 18, width: 250, height: 18, fontSize: 13, fontWeight: "bold", color: primary, zIndex: 3 },
        { id: "school-subtitle", type: "placeholder", content: sample.subtitle, fieldKey: "subtitle", x: 60, y: 36, width: 250, height: 14, fontSize: 9, fontWeight: "600", color: colors.textSubtle, zIndex: 3 },
        { id: "badge-pill", type: "shape", content: "", x: 325, y: 20, width: 78, height: 22, backgroundColor: accent, borderRadius: 20, zIndex: 1 },
        { id: "validity", type: "placeholder", content: "2026-27", fieldKey: "validityText", x: 325, y: 23, width: 78, height: 16, fontSize: 8, fontWeight: "bold", color: primary, textAlign: "center", zIndex: 3 },
        { id: "divider-top", type: "divider", content: "", x: 18, y: 60, width: 384, height: 1, backgroundColor: colors.idCard.divider, zIndex: 2 },
        { id: "photo", type: "photo", content: "PHOTO", x: 18, y: 74, width: 76, height: 94, borderColor: colors.idCard.divider, borderWidth: 1, borderRadius: 10, zIndex: 2 },
        { id: "person-name", type: "placeholder", content: sample.name, fieldKey: "name", x: 108, y: 74, width: 215, height: 24, fontSize: 15, fontWeight: "bold", color: text, zIndex: 3 },
        { id: "lbl-id", type: "placeholder", content: sample.admissionNumber, fieldKey: targetType === "TEACHER" ? "employeeId" : "admissionNumber", x: 108, y: 104, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-class", type: "placeholder", content: sample.className, fieldKey: targetType === "TEACHER" ? "department" : "className", x: 108, y: 124, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-blood", type: "placeholder", content: sample.bloodGroup, fieldKey: "bloodGroup", x: 108, y: 144, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: primary, zIndex: 3 },
        { id: "lbl-contact", type: "placeholder", content: sample.contact, fieldKey: "contact", x: 108, y: 164, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "qr-code", type: "qr", content: "QR", x: 342, y: 78, width: 58, height: 58, borderColor: colors.idCard.divider, borderWidth: 1, borderRadius: 8, zIndex: 2 },
        { id: "signature", type: "signature", content: "SIGN", x: 328, y: 154, width: 78, height: 34, zIndex: 3 },
        { id: "footer-bg", type: "shape", content: "", x: 0, y: 238, width: 420, height: 27, backgroundColor: colors.surfaceSubtle, zIndex: 1 },
        { id: "footer-text", type: "placeholder", content: sample.customFooter, fieldKey: "customFooter", x: 15, y: 243, width: 390, height: 16, fontSize: 8, color: colors.textSubtle, textAlign: "center", zIndex: 3 },
      ],
    };
  }

  if (layoutId === "vertical-portrait") {
    return {
      orientation: "portrait",
      primaryColor: primary,
      secondaryColor: secondary,
      backgroundColor: colors.white,
      textColor: text,
      elements: [
        { id: "header-bg", type: "shape", content: "", x: 0, y: 0, width: 265, height: 86, backgroundColor: primary, zIndex: 1 },
        { id: "header-accent", type: "shape", content: "", x: 0, y: 86, width: 265, height: 4, backgroundColor: secondary, zIndex: 2 },
        { id: "school-logo", type: "logo", content: "LOGO", x: 16, y: 14, width: 30, height: 30, borderRadius: 6, zIndex: 3 },
        { id: "school-title", type: "placeholder", content: sample.schoolName, fieldKey: "schoolName", x: 52, y: 14, width: 198, height: 18, fontSize: 11, fontWeight: "bold", color: colors.white, textAlign: "left", zIndex: 3 },
        { id: "school-subtitle", type: "placeholder", content: sample.subtitle, fieldKey: "subtitle", x: 52, y: 32, width: 198, height: 14, fontSize: 8, fontWeight: "600", color: accent, textAlign: "left", zIndex: 3 },
        { id: "photo", type: "photo", content: "PHOTO", x: 87, y: 58, width: 90, height: 105, borderColor: primary, borderWidth: 3, borderRadius: 12, zIndex: 4 },
        { id: "person-name", type: "placeholder", content: sample.name, fieldKey: "name", x: 15, y: 172, width: 235, height: 24, fontSize: 15, fontWeight: "bold", color: primary, textAlign: "center", zIndex: 3 },
        { id: "lbl-class", type: "placeholder", content: sample.className, fieldKey: targetType === "TEACHER" ? "department" : "className", x: 20, y: 198, width: 225, height: 16, fontSize: 10, fontWeight: "600", color: text, textAlign: "center", zIndex: 3 },
        { id: "divider-mid", type: "divider", content: "", x: 25, y: 220, width: 215, height: 1, backgroundColor: colors.idCard.divider, zIndex: 2 },
        { id: "lbl-id", type: "placeholder", content: sample.admissionNumber, fieldKey: targetType === "TEACHER" ? "employeeId" : "admissionNumber", x: 25, y: 230, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-father", type: "placeholder", content: targetType === "TEACHER" ? sample.contact : sample.fatherName, fieldKey: targetType === "TEACHER" ? "contact" : "fatherName", x: 25, y: 250, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-dob", type: "placeholder", content: sample.dob, fieldKey: "dob", x: 25, y: 270, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-contact", type: "placeholder", content: sample.contact, fieldKey: "contact", x: 25, y: 290, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "qr-code", type: "qr", content: "QR", x: 28, y: 324, width: 54, height: 54, borderColor: secondary, borderWidth: 1, borderRadius: 6, zIndex: 3 },
        { id: "signature", type: "signature", content: "SIGN", x: 154, y: 334, width: 84, height: 34, zIndex: 3 },
        { id: "footer-bg", type: "shape", content: "", x: 0, y: 392, width: 265, height: 28, backgroundColor: primary, zIndex: 1 },
        { id: "footer-text", type: "placeholder", content: sample.validityText, fieldKey: "validityText", x: 10, y: 398, width: 245, height: 16, fontSize: 8, fontWeight: "600", color: colors.white, textAlign: "center", zIndex: 3 },
      ],
    };
  }

  if (layoutId === "executive-portrait") {
    return {
      orientation: "portrait",
      primaryColor: primary,
      secondaryColor: secondary,
      backgroundColor: colors.white,
      textColor: text,
      elements: [
        { id: "left-ribbon", type: "shape", content: "", x: 0, y: 0, width: 14, height: 420, backgroundColor: primary, zIndex: 1 },
        { id: "school-logo", type: "logo", content: "LOGO", x: 28, y: 18, width: 32, height: 32, borderRadius: 6, zIndex: 2 },
        { id: "school-title", type: "placeholder", content: sample.schoolName, fieldKey: "schoolName", x: 68, y: 18, width: 182, height: 18, fontSize: 11, fontWeight: "bold", color: primary, zIndex: 3 },
        { id: "school-subtitle", type: "placeholder", content: sample.subtitle, fieldKey: "subtitle", x: 68, y: 36, width: 182, height: 14, fontSize: 8, fontWeight: "600", color: secondary, zIndex: 3 },
        { id: "photo", type: "photo", content: "PHOTO", x: 88, y: 68, width: 96, height: 96, borderColor: secondary, borderWidth: 2, borderRadius: 9999, zIndex: 3 },
        { id: "person-name", type: "placeholder", content: sample.name, fieldKey: "name", x: 24, y: 176, width: 226, height: 24, fontSize: 15, fontWeight: "bold", color: text, textAlign: "center", zIndex: 3 },
        { id: "role-badge", type: "shape", content: "", x: 56, y: 204, width: 162, height: 20, backgroundColor: primary, borderRadius: 20, zIndex: 1 },
        { id: "lbl-dept", type: "placeholder", content: sample.className, fieldKey: targetType === "TEACHER" ? "department" : "className", x: 56, y: 206, width: 162, height: 16, fontSize: 9, fontWeight: "bold", color: colors.white, textAlign: "center", zIndex: 3 },
        { id: "lbl-id", type: "placeholder", content: sample.admissionNumber, fieldKey: targetType === "TEACHER" ? "employeeId" : "admissionNumber", x: 30, y: 240, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-blood", type: "placeholder", content: sample.bloodGroup, fieldKey: "bloodGroup", x: 30, y: 260, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-contact", type: "placeholder", content: sample.contact, fieldKey: "contact", x: 30, y: 280, width: 215, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
        { id: "lbl-addr", type: "placeholder", content: sample.address, fieldKey: "address", x: 30, y: 300, width: 215, height: 28, fontSize: 9, color: colors.textSubtle, zIndex: 3 },
        { id: "qr-code", type: "qr", content: "QR", x: 30, y: 342, width: 52, height: 52, borderColor: colors.idCard.divider, borderWidth: 1, borderRadius: 8, zIndex: 3 },
        { id: "signature", type: "signature", content: "SIGN", x: 150, y: 350, width: 90, height: 36, zIndex: 3 },
      ],
    };
  }

  // Default: classic-landscape
  return {
    orientation: "landscape",
    primaryColor: primary,
    secondaryColor: secondary,
    backgroundColor: colors.white,
    textColor: text,
    elements: [
      { id: "header-bg", type: "shape", content: "", x: 0, y: 0, width: 420, height: 52, backgroundColor: primary, zIndex: 1 },
      { id: "school-logo", type: "logo", content: "LOGO", x: 12, y: 10, width: 32, height: 32, borderRadius: 6, zIndex: 2 },
      { id: "school-title", type: "placeholder", content: sample.schoolName, fieldKey: "schoolName", x: 52, y: 10, width: 316, height: 18, fontSize: 13, fontWeight: "bold", color: colors.white, textAlign: "center", zIndex: 3 },
      { id: "school-subtitle", type: "placeholder", content: sample.subtitle, fieldKey: "subtitle", x: 52, y: 28, width: 316, height: 14, fontSize: 9, fontWeight: "normal", color: accent, textAlign: "center", zIndex: 3 },
      { id: "photo", type: "photo", content: "PHOTO", x: 16, y: 68, width: 72, height: 90, borderColor: primary, borderWidth: 2, borderRadius: 8, zIndex: 2 },
      { id: "person-name", type: "placeholder", content: sample.name, fieldKey: "name", x: 100, y: 68, width: 225, height: 22, fontSize: 14, fontWeight: "bold", color: primary, zIndex: 3 },
      { id: "lbl-adm", type: "placeholder", content: sample.admissionNumber, fieldKey: targetType === "TEACHER" ? "employeeId" : "admissionNumber", x: 100, y: 96, width: 225, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
      { id: "lbl-class", type: "placeholder", content: sample.className, fieldKey: targetType === "TEACHER" ? "department" : "className", x: 100, y: 114, width: 225, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
      { id: "lbl-father", type: "placeholder", content: targetType === "TEACHER" ? sample.contact : sample.fatherName, fieldKey: targetType === "TEACHER" ? "contact" : "fatherName", x: 100, y: 132, width: 225, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
      { id: "lbl-dob", type: "placeholder", content: sample.dob, fieldKey: "dob", x: 100, y: 150, width: 225, height: 16, fontSize: 10, fontWeight: "600", color: text, zIndex: 3 },
      { id: "qr-code", type: "qr", content: "QR", x: 348, y: 68, width: 54, height: 54, borderColor: secondary, borderWidth: 1, borderRadius: 6, zIndex: 2 },
      { id: "signature", type: "signature", content: "SIGN", x: 335, y: 136, width: 75, height: 32, zIndex: 3 },
      { id: "footer-bg", type: "shape", content: "", x: 0, y: 236, width: 420, height: 29, backgroundColor: primary, zIndex: 1 },
      { id: "footer-text", type: "placeholder", content: sample.customFooter, fieldKey: "customFooter", x: 10, y: 242, width: 400, height: 16, fontSize: 8, color: colors.white, textAlign: "center", zIndex: 3 },
    ],
  };
}

export function resolveCanvasElementText(elem, formData, showTagNames = false) {
  if (!elem) return "";
  const targetType = formData?.targetType || "STUDENT";
  const sample = SAMPLE_PREVIEW_DATA[targetType] || SAMPLE_PREVIEW_DATA.STUDENT;

  if (showTagNames && elem.fieldKey) {
    return `{${elem.fieldKey}}`;
  }

  if (elem.fieldKey) {
    if (elem.fieldKey === "schoolName" && formData?.headerTitle) {
      return formData.headerTitle;
    }
    if (elem.fieldKey === "subtitle" && formData?.headerSubtitle) {
      return formData.headerSubtitle;
    }
    if (elem.fieldKey === "validityText" && formData?.validityText) {
      return formData.validityText;
    }
    if (elem.fieldKey === "customFooter" && formData?.customFooter) {
      return formData.customFooter;
    }
    return sample[elem.fieldKey] || elem.content || `{${elem.fieldKey}}`;
  }

  return elem.content || "";
}

export function clampElementsToOrientation(elements = [], orientation = "landscape") {
  const { width: maxW, height: maxH } = getCanvasDimensions(orientation);
  return elements.map((elem) => {
    const clampedW = Math.min(elem.width || 80, maxW);
    const clampedH = Math.min(elem.height || 24, maxH);
    const clampedX = Math.max(0, Math.min(elem.x || 0, Math.max(0, maxW - clampedW)));
    const clampedY = Math.max(0, Math.min(elem.y || 0, Math.max(0, maxH - clampedH)));
    return {
      ...elem,
      x: clampedX,
      y: clampedY,
      width: clampedW,
      height: clampedH,
    };
  });
}
