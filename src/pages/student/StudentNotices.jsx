import NoticeBoard from "@/components/common/NoticeBoard";
import StudentNoticeDetailsModal from "@/components/student/notices/StudentNoticeDetailsModal";
import { getStudentNotices } from "@/services/notice.service";

export default function StudentNotices() {
  return (
    <NoticeBoard
      fetchNoticesFn={getStudentNotices}
      roleAudienceKey="student"
      roleAudienceLabel="Students Only"
      description="Read important school announcements, exam circulars, holidays, and class notices."
      DetailsModalComponent={StudentNoticeDetailsModal}
    />
  );
}
