import NoticeBoard from "@/components/common/NoticeBoard";
import TeacherNoticeDetailsModal from "@/components/teacher/notice/TeacherNoticeDetails";
import { getTeacherNotices } from "@/services/notice.service";

export default function TeacherNotices() {
  return (
    <NoticeBoard
      fetchNoticesFn={getTeacherNotices}
      roleAudienceKey="teacher"
      roleAudienceLabel="Teachers Only"
      description="Stay informed with pinned circulars, school-wide updates, and faculty announcements."
      DetailsModalComponent={TeacherNoticeDetailsModal}
    />
  );
}
