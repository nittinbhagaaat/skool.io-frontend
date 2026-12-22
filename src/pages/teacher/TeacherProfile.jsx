/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, KeyRound, RefreshCw, User } from "lucide-react";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import ChangePasswordModal from "@/components/common/ChangePasswordModal";
import TeacherInfoCard from "@/components/admin/teachers/teacher-profile/TeacherInfoCard";
import TeacherTabsSection from "@/components/admin/teachers/teacher-profile/TeacherTabsSection";
import { getTeacherProfile } from "@/services/teacher.service";
import { changeTeacherPassword } from "@/services/auth.service";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function TeacherProfile() {
  const { teacherId } = useParams();
  const [loading, setLoading] = useState(true);
  const [teacher, setTeacher] = useState(null);
  const [activeTab, setActiveTab] = useQueryParam("tab", "personal");
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handlePasswordChange = async (data) => {
    await changeTeacherPassword(data);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await getTeacherProfile(teacherId);
      setTeacher(res || null);
    } catch (error) {
      console.error("Error fetching teacher details", error);
      setTeacher(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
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
        <Card className="max-w-md w-full border border-[var(--color-border)] shadow-sm">
          <CardContent className="p-8 text-center">
            <User className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-700 font-medium mb-4">
              No teacher profile data found.
            </p>
            <Button variant="primary" onClick={fetchData}>
              <RefreshCw className="h-4 w-4 mr-1.5" />
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const school = teacher.profileSummary?.school;

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title="My Profile"
          description="Your teaching assignments, timetable, attendance, payroll & personal records"
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={fetchData}
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>,
            <Button
              key="password"
              variant="primary"
              size="sm"
              onClick={() => setShowPasswordModal(true)}
            >
              <KeyRound className="h-4 w-4" />
              Change Password
            </Button>,
          ]}
        />

        <ChangePasswordModal
          isOpen={showPasswordModal}
          onClose={() => setShowPasswordModal(false)}
          userType="teacher"
          onPasswordChange={handlePasswordChange}
        />

        {school && (
          <Card className="shadow-xs border border-[var(--color-border)] bg-white p-0">
            <CardContent className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 text-gray-700">
                <Building2 className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                <span className="font-semibold text-gray-900">
                  {school.name}
                </span>
                {school.board && (
                  <Badge variant="outline" className="bg-gray-50 text-gray-700">
                    {school.board}
                  </Badge>
                )}
              </div>
              {school.session && (
                <Badge variant="outline" className="bg-red-50 text-[var(--color-primary)] border-red-200">
                  Session {school.session}
                </Badge>
              )}
            </CardContent>
          </Card>
        )}

        <TeacherInfoCard teacher={teacher} />

        <TeacherTabsSection
          teacher={teacher}
          activeTab={activeTab || "personal"}
          setActiveTab={setActiveTab}
          handleCall={handleCall}
          handleEmail={handleEmail}
        />
      </div>
    </div>
  );
}
