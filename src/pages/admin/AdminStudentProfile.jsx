/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  MapPin,
  Users,
  FileText,
  Edit,
  ArrowLeft,
  List,
  UserX,
  AlertCircle,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import BasicInfo from "@/components/admin/students/student-profile/BasicInfo";
import PersonalInfo from "@/components/admin/students/student-profile/PersonalInfo";
import FamilyInfo from "@/components/admin/students/student-profile/FamilyInfo";
import AddressInfo from "@/components/admin/students/student-profile/AddressInfo";
import DocumentsInfo from "@/components/admin/students/student-profile/DocumentsInfo";
import AdditionalInfo from "../../components/admin/students/student-profile/AdditionalInfo";
import { getStudent, updateStudentStatus } from "@/services/student.service";
import LoadingComponent from "@/components/common/LoadingComponent";

export function AdminStudentProfile() {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");
  const navigate = useNavigate();

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      let student = await getStudent(studentId);
      setStudent(student);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching student data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch student data
  useEffect(() => {
    if (studentId) {
      fetchStudentData();
    }
  }, [studentId]);

  const handleEditStudent = () => {
    navigate(`/school/front-desk/edit-student/${student._id}`);
  };

  const goBack = () => {
    navigate(-1);
  };

  const handleWithdrawStudent = async (student, status) => {
    try {
      setIsWithdrawing(true);

      const isUpdated = await updateStudentStatus(student, status);
      if (isUpdated) {
        fetchStudentData();
      }

      // Refresh student data
      const updatedStudent = await getStudent(studentId);
      setStudent(updatedStudent);
    } catch (error) {
      console.error("Error withdrawing student:", error);
    } finally {
      setIsWithdrawing(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  if (!student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <User className="mx-auto h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            Student not found
          </h3>
          <p className="text-gray-500 mb-6">
            The requested student profile could not be found.
          </p>
          <Button variant="outline" onClick={goBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const isWithdrawn = student.status === "withdrawn";

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={goBack}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-gray-900">
                      Student Profile
                    </h1>
                    {isWithdrawn && (
                      <Badge
                        variant="destructive"
                        className="bg-gray-500 hover:bg-gray-600"
                      >
                        <UserX className="h-3 w-3" />
                        Withdrawn
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">{student.name}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={handleEditStudent}
                  className="bg-red-700 hover:bg-red-800 text-white"
                  disabled={isWithdrawn}
                >
                  <Edit className="h-4 w-4" />
                  Edit Profile
                </Button>

                {/* Withdraw Button with Confirmation Dialog */}
                {!isWithdrawn && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="border-red-700 text-red-700 hover:bg-red-50 hover:text-red-800"
                      >
                        <UserX className="h-4 w-4" />
                        Mark as Withdrawn
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2">
                          <AlertCircle className="h-5 w-5 text-red-700" />
                          Withdraw Student
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to mark{" "}
                          <span className="font-semibold text-gray-900">
                            {student.name}
                          </span>{" "}
                          as withdrawn? This action will:
                          <ul className="mt-3 space-y-2 text-sm">
                            <li className="flex items-start gap-2">
                              <span className="text-red-700 mt-0.5">•</span>
                              <span>Mark the student as inactive</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-red-700 mt-0.5">•</span>
                              <span>
                                Record the withdrawal date in the system
                              </span>
                            </li>
                            <li className="flex items-start gap-2">
                              <span className="text-red-700 mt-0.5">•</span>
                              <span>Prevent further enrollment activities</span>
                            </li>
                          </ul>
                          <p className="mt-3 text-red-700 font-medium">
                            This action can be reversed by an administrator if
                            needed.
                          </p>
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => {
                            const status = "withdrawn";
                            handleWithdrawStudent(student, status);
                          }}
                          disabled={isWithdrawing}
                          className="bg-red-700 hover:bg-red-800"
                        >
                          {isWithdrawing ? (
                            <>
                              <span className="animate-spin">⏳</span>
                              Withdrawing...
                            </>
                          ) : (
                            <>
                              <UserX className="h-4 w-4" />
                              Confirm Withdrawal
                            </>
                          )}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                )}

                {/* Reactivate Button for Withdrawn Students */}
                {isWithdrawn && (
                  <Button
                    variant="outline"
                    className="border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                    onClick={() => {
                      const status = "active";
                      handleWithdrawStudent(student, status);
                    }}
                  >
                    <User className="h-4 w-4" />
                    Reactivate Student
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Withdrawn Alert Banner */}
        {isWithdrawn && (
          <Card className="bg-orange-50 border-orange-200 p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-orange-900">
                  Student Withdrawn
                </h3>
                <p className="text-sm text-orange-700 mt-1">
                  This student has been marked as withdrawn. Student can not access to their account.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Main Student Info Card */}
        <BasicInfo student={student} />

        {/* Tabs Section */}
        <Card className="shadow-lg border bg-red-50 border-red-200 p-0 overflow-hidden">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            {/* TAB TRIGGERS */}
            <div className="border-b border-gray-200">
              <TabsList className="grid w-full grid-cols-3 h-auto p-0 bg-white rounded-none">
                <TabsTrigger
                  value="personal"
                  className="data-[state=active]:border-b-2 cursor-pointer data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
                >
                  <User className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline-block">Personal</span>
                </TabsTrigger>
                <TabsTrigger
                  value="family"
                  className="data-[state=active]:border-b-2 cursor-pointer data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
                >
                  <Users className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline-block">Family</span>
                </TabsTrigger>
                <TabsTrigger
                  value="address"
                  className="data-[state=active]:border-b-2 cursor-pointer data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline-block">Address</span>
                </TabsTrigger>
                <TabsTrigger
                  value="documents"
                  className="data-[state=active]:border-b-2 cursor-pointer data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline-block">Documents</span>
                </TabsTrigger>
                <TabsTrigger
                  value="additionalInfo"
                  className="data-[state=active]:border-b-2 cursor-pointer data-[state=active]:bg-red-700 data-[state=active]:text-gray-50 py-4 px-6 rounded-none"
                >
                  <List className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline-block">Additional</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Personal Info Tab */}
            <PersonalInfo student={student} />

            {/* Family Info Tab */}
            <FamilyInfo student={student} />

            {/* Address Tab */}
            <AddressInfo student={student} />

            {/* Documents Tab */}
            <DocumentsInfo student={student} />

            {/* Additional Info Tab */}
            <AdditionalInfo student={student} />
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
