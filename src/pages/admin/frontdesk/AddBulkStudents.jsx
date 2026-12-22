import BulkStudentsHeader from "@/components/admin/frontdesk/bulkstudents/BulkStudentsHeader";
import BulkStudentsInstructions from "@/components/admin/frontdesk/bulkstudents/BulkStudentsInstructions";
import BulkStudentsUploadSection from "@/components/admin/frontdesk/bulkstudents/BulkStudentsUploadSection";

export default function AddBulkStudents() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <BulkStudentsHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          <BulkStudentsInstructions />
          <BulkStudentsUploadSection />
        </div>
      </div>
    </div>
  );
}
