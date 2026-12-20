export const NOTICE_CATEGORIES = [
  { value: "general", label: "General", badgeClass: "bg-gray-100 text-gray-700 border-gray-200" },
  { value: "academic", label: "Academic", badgeClass: "bg-blue-50 text-blue-700 border-blue-200" },
  { value: "exam", label: "Examinations", badgeClass: "bg-purple-50 text-purple-700 border-purple-200" },
  { value: "holiday", label: "Holiday", badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  { value: "event", label: "Event", badgeClass: "bg-amber-50 text-amber-800 border-amber-200" },
  { value: "urgent", label: "Urgent", badgeClass: "bg-red-50 text-red-700 border-red-200" },
];

export const NOTICE_PRIORITIES = [
  { value: "normal", label: "Normal", badgeClass: "bg-gray-50 text-gray-700 border-gray-200" },
  { value: "important", label: "Important", badgeClass: "bg-amber-50 text-amber-800 border-amber-200" },
  { value: "urgent", label: "Urgent", badgeClass: "bg-red-50 text-red-700 border-red-200" },
];

export const NOTICE_AUDIENCES = {
  all: { label: "Everyone", badgeClass: "bg-purple-50 text-purple-700 border-purple-200" },
  teacher: { label: "Teachers", badgeClass: "bg-blue-50 text-blue-700 border-blue-200" },
  student: { label: "Students", badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200" },
};

export function getCategoryMeta(category = "general") {
  return (
    NOTICE_CATEGORIES.find((c) => c.value === category) || NOTICE_CATEGORIES[0]
  );
}

export function getPriorityMeta(priority = "normal") {
  return (
    NOTICE_PRIORITIES.find((p) => p.value === priority) || NOTICE_PRIORITIES[0]
  );
}

export function getAudienceMeta(audience = "all") {
  return NOTICE_AUDIENCES[String(audience).toLowerCase()] || NOTICE_AUDIENCES.all;
}

export function isNoticeExpired(notice) {
  if (!notice?.expiresAt) return false;
  const endOfDay = new Date(notice.expiresAt);
  endOfDay.setHours(23, 59, 59, 999);
  return endOfDay.getTime() < Date.now();
}

export function sortNoticesPinnedFirst(notices = []) {
  return [...notices].sort((a, b) => {
    const pinDiff = Number(Boolean(b?.isPinned)) - Number(Boolean(a?.isPinned));
    if (pinDiff !== 0) return pinDiff;
    return new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0);
  });
}

export function formatNoticeDate(dateString) {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatNoticeDateTime(dateString) {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
