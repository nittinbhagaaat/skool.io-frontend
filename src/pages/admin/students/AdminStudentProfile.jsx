/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Coins,
  Edit,
  FileText,
  MapPin,
  User,
  Users,
  UserX,
} from "lucide-react";
import { getStudent } from "@/services/student.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import CommonHeader from "@/components/common/CommonHeader";
import { useQueryParam } from "@/hooks/useSearchQueryState";
import BasicInfo from "@/components/admin/students/student-profile/BasicInfo";
import PersonalInfo from "@/components/admin/students/student-profile/PersonalInfo";
import AcademicsAttendanceTab from "@/components/admin/students/student-profile/AcademicsAttendanceTab";
import FamilyInfo from "@/components/admin/students/student-profile/FamilyInfo";
import AddressInfo from "@/components/admin/students/student-profile/AddressInfo";
import DocumentsInfo from "@/components/admin/students/student-profile/DocumentsInfo";
import AdditionalInfo from "@/components/admin/students/student-profile/AdditionalInfo";

export function AdminStudentProfile() {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useQueryParam("tab", "personal");
  const navigate = useNavigate();

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      const data = await getStudent(studentId);
      setStudent(data);
    } catch (error) {
      console.error("Error fetching student data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (studentId) {
      fetchStudentData();
    }
  }, [studentId]);

  if (loading) {
    return <LoadingComponent />;
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <div className="text-center">
          <User className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Student not found
          </h3>
          <p className="text-gray-500 mb-6">
            The requested student profile could not be found.
          </p>
          <Button variant="outline" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const isWithdrawn = student.status === "withdrawn";

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader
          title={student.name || "Student Profile"}
          description="Student academic record, attendance, fee ledger, family & documents"
          elements={[
            ...(isWithdrawn
              ? [
                  <Badge
                    key="withdrawn"
                    variant="outline"
                    className="bg-amber-50 text-amber-800 border-amber-200"
                  >
                    <UserX className="h-3 w-3 mr-1" />
                    Withdrawn
                  </Badge>,
                ]
              : []),
            <Button
              key="edit"
              variant="primary"
              size="sm"
              onClick={() => navigate(`/school/frontdesk/edit-student/${student._id}`)}
              disabled={isWithdrawn}
            >
              <Edit className="h-4 w-4" />
              Edit Profile
            </Button>,
          ]}
        />

        {isWithdrawn && (
          <Card className="bg-amber-50 border-amber-200 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-amber-900">
                  Student Withdrawn
                </h3>
                <p className="text-sm text-amber-700 mt-1">
                  This student has been marked as withdrawn and cannot access their portal account.
                </p>
              </div>
            </div>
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
