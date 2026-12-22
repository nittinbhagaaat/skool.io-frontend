export function formatDisplayDate(value, emptyFallback = "Not specified") {
  if (!value) return emptyFallback;
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return emptyFallback;
  return dt.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function calculateAgeYears(dob) {
  if (!dob) return null;
  const birthDate = new Date(dob);
  if (Number.isNaN(birthDate.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age -= 1;
  }
  return age >= 0 ? age : null;
}

export function formatInr(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(num);
}

export function getSectionLabel(section) {
  if (!section) return "";
  if (typeof section === "string") return section;
  return section.sectionName || section.name || "";
}

export function formatAddressParts(address) {
  if (!address) return "Not specified";
  if (typeof address === "string") return address || "Not specified";
  const parts = [
    address.line1 || address.street,
    address.line2,
    address.city,
    address.state,
    address.country,
    address.pincode || address.postalCode,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : "Not specified";
}
