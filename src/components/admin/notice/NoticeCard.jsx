import { Calendar, Edit, Eye, Pin, Trash2, User } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  formatNoticeDate,
  getAudienceMeta,
  getCategoryMeta,
  getPriorityMeta,
  isNoticeExpired,
} from "@/utils/noticeMeta";

export default function NoticeCard({
  notice,
  onView,
  onEdit,
  onDelete,
  onTogglePin,
  canEdit = false,
  canDelete = false,
}) {
  const audience = getAudienceMeta(notice.audience);
  const category = getCategoryMeta(notice.category);
  const priority = getPriorityMeta(notice.priority);
  const expired = isNoticeExpired(notice);

  return (
    <Card
      className={`border shadow-xs bg-white rounded-xl transition-all hover:border-gray-300 flex flex-col justify-between ${
        notice.isPinned
          ? "border-amber-300 ring-1 ring-amber-200/70"
          : "border-gray-200"
      }`}
    >
      <CardContent className="p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {notice.isPinned && (
              <Badge
                variant="outline"
                className="bg-amber-50 text-amber-800 border-amber-200 text-[11px]"
              >
                <Pin className="h-3 w-3 mr-1" />
                Pinned
              </Badge>
            )}
            <Badge variant="outline" className={`text-[11px] ${category.badgeClass}`}>
              {category.label}
            </Badge>
            <Badge variant="outline" className={`text-[11px] ${priority.badgeClass}`}>
              {priority.label}
            </Badge>
            {expired && (
              <Badge
                variant="outline"
                className="bg-gray-100 text-gray-600 border-gray-300 text-[11px]"
              >
                Expired
              </Badge>
            )}
          </div>
          <Badge variant="outline" className={`text-[11px] ${audience.badgeClass}`}>
            {audience.label}
          </Badge>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-semibold text-gray-900 text-base leading-snug line-clamp-2">
            {notice.title || "Untitled Notice"}
          </h3>
          <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
            {notice.message || notice.description || "No message provided"}
          </p>
        </div>

        <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500">
          <span className="inline-flex items-center gap-1">
            <User className="h-3 w-3" />
            {notice.postedBy || notice.createdBy?.name || "School Admin"}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatNoticeDate(notice.createdAt)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5 pt-1">
          {onTogglePin && canEdit && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onTogglePin(notice)}
              aria-label={notice.isPinned ? "Unpin notice" : "Pin notice"}
            >
              <Pin
                className={`h-3.5 w-3.5 ${
                  notice.isPinned ? "text-amber-600" : "text-gray-500"
                }`}
              />
              {notice.isPinned ? "Unpin" : "Pin"}
            </Button>
          )}
          {onView && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onView(notice)}
            >
              <Eye className="h-3.5 w-3.5" />
              View
            </Button>
          )}
          {canEdit && onEdit && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onEdit(notice)}
            >
              <Edit className="h-3.5 w-3.5" />
              Edit
            </Button>
          )}
          {canDelete && onDelete && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="text-red-600 border-red-200 hover:bg-red-50"
                  aria-label={`Delete ${notice.title}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete Notice?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to delete &quot;{notice.title}&quot;? This
                    action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => onDelete(notice._id)}
                    className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white"
                  >
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
