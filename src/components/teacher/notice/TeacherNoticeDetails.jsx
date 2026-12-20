import NoticeDetailsModal from "@/components/common/NoticeDetailsModal";

export default function TeacherNoticeDetailsModal({ notice }) {
  return (
    <NoticeDetailsModal
      notice={notice}
      showTrigger
      triggerLabel="View Details"
      triggerVariant="primary"
    />
  );
}
