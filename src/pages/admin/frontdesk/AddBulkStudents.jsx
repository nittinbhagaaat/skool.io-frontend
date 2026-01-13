// pages/school/students/AddBulkStudents.jsx
import BulkStudentsHeader from "@/components/admin/frontdesk/bulkstudents/BulkStudentsHeader";
import BulkStudentsInstructions from "@/components/admin/frontdesk/bulkstudents/BulkStudentsInstructions";
import BulkStudentsUploadSection from "@/components/admin/frontdesk/bulkstudents/BulkStudentsUploadSection";

export default function AddBulkStudents() {

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <BulkStudentsHeader />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Instructions */}
          <BulkStudentsInstructions />

          {/* Right Column - Upload Section */}
          <BulkStudentsUploadSection />
        </div>
      </div>
    </div>
  );
}
