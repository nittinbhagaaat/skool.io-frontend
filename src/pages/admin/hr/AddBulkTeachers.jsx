import BulkTeachersHeader from "@/components/admin/hr/bulkteachers/BulkTeachersHeader";
import BulkTeachersInstructions from "@/components/admin/hr/bulkteachers/BulkTeachersInstructions";
import BulkTeachersUploadSection from "@/components/admin/hr/bulkteachers/BulkTeachersUploadSection";

export default function AddBulkTeachers() {
  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <BulkTeachersHeader />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">
          <BulkTeachersInstructions />
          <BulkTeachersUploadSection />
        </div>
      </div>
    </div>
  );
}
