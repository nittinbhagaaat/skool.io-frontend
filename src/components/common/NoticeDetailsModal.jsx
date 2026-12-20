import { useState } from "react";
import { Calendar, Clock, Eye, Pin, User, Users } from "lucide-react";

import Modal from "@/components/common/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatNoticeDate,
  formatNoticeDateTime,
  getAudienceMeta,
  getCategoryMeta,
  getPriorityMeta,
  isNoticeExpired,
} from "@/utils/noticeMeta";

export default function NoticeDetailsModal({
  notice,
  isOpen: controlledOpen,
  onClose: controlledOnClose,
  showTrigger = false,
  triggerLabel = "View",
  triggerVariant = "outline",
  onEdit = null,
}) {
  const [internalOpen, setInternalOpen] = useState(false);

  if (!notice) return null;

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const close = () => {
    if (isControlled) {
      controlledOnClose?.();
    } else {
      setInternalOpen(false);
    }
  };

  const audience = getAudienceMeta(notice.audience);
  const category = getCategoryMeta(notice.category);
  const priority = getPriorityMeta(notice.priority);
  const expired = isNoticeExpired(notice);

  return (
    <>
      {showTrigger && (
        <Button
          type="button"
          variant={triggerVariant}
          size="sm"
          onClick={() => setInternalOpen(true)}
        >
          <Eye className="h-3.5 w-3.5" />
          {triggerLabel}
        </Button>
      )}

      <Modal
        isOpen={open}
        onClose={close}
        title={notice.title || "Notice Details"}
        subtitle={`Posted ${formatNoticeDateTime(notice.createdAt)}`}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {notice.isPinned && (
              <Badge
                variant="outline"
                className="bg-amber-50 text-amber-800 border-amber-200 text-xs"
              >
                <Pin className="h-3 w-3 mr-1" />
                Pinned
              </Badge>
            )}
            <Badge variant="outline" className={`text-xs ${audience.badgeClass}`}>
              <Users className="h-3 w-3 mr-1" />
              {audience.label}
            </Badge>
            <Badge variant="outline" className={`text-xs ${category.badgeClass}`}>
              {category.label}
            </Badge>
            <Badge variant="outline" className={`text-xs ${priority.badgeClass}`}>
              {priority.label}
            </Badge>
            {expired && (
              <Badge
                variant="outline"
                className="bg-gray-100 text-gray-600 border-gray-300 text-xs"
              >
                Expired
              </Badge>
            )}
          </div>

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
              {notice.message || notice.description || "No message provided"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-lg border border-gray-200 bg-white space-y-1">
              <p className="text-gray-500 flex items-center gap-1">
                <User className="h-3.5 w-3.5" /> Posted By
              </p>
              <p className="font-semibold text-gray-900">
                {notice.postedBy || notice.createdBy?.name || "School Admin"}
              </p>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 bg-white space-y-1">
              <p className="text-gray-500 flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> Published On
              </p>
              <p className="font-semibold text-gray-900">
                {formatNoticeDate(notice.createdAt)}
              </p>
            </div>
            <div className="p-3 rounded-lg border border-gray-200 bg-white space-y-1">
              <p className="text-gray-500 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> Valid Until
              </p>
              <p className="font-semibold text-gray-900">
                {notice.expiresAt ? formatNoticeDate(notice.expiresAt) : "No expiry"}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
            <Button type="button" variant="outline" onClick={close}>
              Close
            </Button>
            {onEdit && (
              <Button
                type="button"
                variant="primary"
                onClick={() => {
                  close();
                  onEdit(notice);
                }}
              >
                Edit Notice
              </Button>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
