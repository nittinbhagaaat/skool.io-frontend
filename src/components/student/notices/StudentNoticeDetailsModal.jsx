import NoticeDetailsModal from "@/components/common/NoticeDetailsModal";

export default function StudentNoticeDetailsModal({ notice }) {
  return (
    <NoticeDetailsModal
      notice={notice}
      showTrigger
      triggerLabel="View Details"
      triggerVariant="primary"
    />
  );
}
