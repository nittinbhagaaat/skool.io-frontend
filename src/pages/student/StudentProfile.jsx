import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertCircle,
  BookOpen,
  Building2,
  Coins,
  FileText,
  KeyRound,
  MapPin,
  RefreshCcw,
  User,
  Users,
} from "lucide-react";
import CommonHeader from "@/components/common/CommonHeader";
import LoadingComponent from "@/components/common/LoadingComponent";
import ChangePasswordModal from "@/components/common/ChangePasswordModal";
import BasicInfo from "@/components/admin/students/student-profile/BasicInfo";
import PersonalInfo from "@/components/admin/students/student-profile/PersonalInfo";
import AcademicsAttendanceTab from "@/components/admin/students/student-profile/AcademicsAttendanceTab";
import AdditionalInfo from "@/components/admin/students/student-profile/AdditionalInfo";
import FamilyInfo from "@/components/admin/students/student-profile/FamilyInfo";
import AddressInfo from "@/components/admin/students/student-profile/AddressInfo";
import DocumentsInfo from "@/components/admin/students/student-profile/DocumentsInfo";
import { getStudentProfile } from "@/services/student.service";
import { changeStudentPassword } from "@/services/auth.service";
import { useQueryParam } from "@/hooks/useSearchQueryState";

export default function StudentProfile() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useQueryParam("tab", "personal");
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handlePasswordChange = async (data) => {
    await changeStudentPassword(data);
  };

  const fetchStudent = async () => {
    setLoading(true);
    setError(null);
    try {
      const studentData = await getStudentProfile();
      setStudent(studentData || null);
    } catch (err) {
      console.error("Error fetching student:", err);
      setError("Failed to load student profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, []);

  if (loading) {
    return <LoadingComponent />;
  }

  if (error || !student) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border border-[var(--color-border)] p-0">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-[var(--color-primary)] mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Unable to Load Profile
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              {error || "Student data could not be loaded"}
            </p>
            <Button variant="primary" onClick={fetchStudent}>
              <RefreshCcw className="h-4 w-4 mr-1.5" />
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const school = student.school && typeof student.school === "object" ? student.school : null;

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title="My Profile"
          description="Your academic profile, attendance summary, fee status & documents"
          elements={[
            <Button
              key="refresh"
              variant="outline"
              size="sm"
              onClick={fetchStudent}
            >
              <RefreshCcw className="h-4 w-4" />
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
          userType="student"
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

        <BasicInfo student={student} />

        <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0 overflow-hidden">
          <Tabs value={activeTab || "personal"} onValueChange={setActiveTab}>
            <div className="border-b border-gray-200 bg-gray-50">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 h-auto p-0 bg-transparent rounded-none">
                {[
                  { value: "personal", label: "Personal", Icon: User },
                  { value: "academics", label: "Academics & Attendance", Icon: BookOpen },
                  { value: "additionalInfo", label: "Fees & Transport", Icon: Coins },
                  { value: "family", label: "Family", Icon: Users },
                  { value: "address", label: "Address", Icon: MapPin },
                  { value: "documents", label: "Documents", Icon: FileText },
                ].map(({ value, label, Icon }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="data-[state=active]:bg-[var(--color-primary)] data-[state=active]:text-white py-3.5 px-3 rounded-none text-xs sm:text-sm font-medium"
                  >
                    <Icon className="h-4 w-4 mr-1.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            <PersonalInfo student={student} />
            <AcademicsAttendanceTab student={student} />
            <AdditionalInfo student={student} />
            <FamilyInfo student={student} />
            <AddressInfo student={student} />
            <DocumentsInfo student={student} />
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
