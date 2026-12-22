import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CreditCard, Edit, ShieldCheck, User } from "lucide-react";
import { getTeacher } from "@/services/teacher.service";
import TeacherInfoCard from "@/components/admin/teachers/teacher-profile/TeacherInfoCard";
import TeacherTabsSection from "@/components/admin/teachers/teacher-profile/TeacherTabsSection";
import LoadingComponent from "@/components/common/LoadingComponent";
import CommonHeader from "@/components/common/CommonHeader";
import TeacherOperatorModal from "@/components/admin/user-management/TeacherOperatorModal";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export function AdminTeacherProfile() {
  const { teacherId } = useParams();
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [operatorModalOpen, setOperatorModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useQueryParam("tab", "personal");
  const navigate = useNavigate();

  const isStrictAdmin = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}")?.role === "SCHOOL";
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        setLoading(true);
        const data = await getTeacher(teacherId);
        setTeacher(data);
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (teacherId) {
      fetchTeacherData();
    }
  }, [teacherId]);

  const handleCall = (phoneNumber) => {
    if (phoneNumber) window.open(`tel:${phoneNumber}`, "_self");
  };

  const handleEmail = (email) => {
    if (email) window.open(`mailto:${email}`, "_self");
  };

  if (loading) {
    return <LoadingComponent />;
  }

  if (!teacher) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <div className="text-center">
          <User className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Teacher not found
          </h3>
          <p className="text-gray-500 mb-6">
            The requested teacher profile could not be found.
          </p>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title={teacher.name || "Teacher Profile"}
          description="Faculty credentials, teaching assignments, attendance & payroll overview"
          elements={[
            ...(isStrictAdmin
              ? [
                  <Button
                    key="operator-access"
                    variant="outline"
                    size="sm"
                    onClick={() => setOperatorModalOpen(true)}
                  >
                    <ShieldCheck className="h-4 w-4 text-red-700" />
                    {teacher.isOperator ? "Manage Operator" : "Make Operator"}
                  </Button>,
                ]
              : []),
            <Button
              key="rfid"
              variant="outline"
              size="sm"
              onClick={() => navigate("/school/attendance/teacher")}
            >
              <CreditCard className="h-4 w-4" />
              RFID Attendance
            </Button>,
            <Button
              key="edit"
              variant="primary"
              size="sm"
              onClick={() => navigate(`/school/hr/edit-teacher/${teacher?._id}`)}
            >
              <Edit className="h-4 w-4" />
              Edit Profile
            </Button>,
          ]}
        />

        <TeacherInfoCard teacher={teacher} />

        <TeacherTabsSection
          teacher={teacher}
          activeTab={activeTab || "personal"}
          setActiveTab={setActiveTab}
          handleCall={handleCall}
          handleEmail={handleEmail}
        />
      </div>
      {isStrictAdmin && (
        <TeacherOperatorModal
          isOpen={operatorModalOpen}
          onClose={() => setOperatorModalOpen(false)}
          teacher={teacher}
          onSaved={(updated) => setTeacher((prev) => ({ ...prev, ...updated }))}
        />
      )}
    </div>
  );
}
