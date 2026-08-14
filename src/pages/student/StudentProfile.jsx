import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Users,
  FileText,
  Heart,
  BookOpen,
  Download,
  ArrowLeft,
  RefreshCcw,
  AlertCircle,
  GraduationCap,
  Home,
  Briefcase,
  Contact,
  Eye,
  CheckCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getStudentProfile } from "../../services/student.service";
import { STUDENT_PATH, getImageUrl } from "../../utils/constants";
import LoadingComponent from "@/components/common/LoadingComponent";
import { viewDocument, downloadDocument } from "@/utils/documentUtils";
import { toast } from "sonner";
import { changeStudentPassword } from "@/services/auth.service";
import ChangePasswordModal from "@/components/common/ChangePasswordModal";

export default function StudentProfile() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handlePasswordChange = async (data) => {
    await changeStudentPassword(data);
  };

  const fetchStudent = async () => {
    setLoading(true);
    setError(null);
    try {
      const studentData = await getStudentProfile();
      console.log("Student Data:", studentData);
      setStudent(studentData || null);
    } catch (error) {
      console.error("Error fetching student:", error);
      setError("Failed to load student profile");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  };

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "ST";

  // ✅ View document using utility function
  const handleViewDocument = (doc) => {
    if (!doc?.path) {
      toast.error("Document file not found");
      return;
    }

    const success = viewDocument(
      "student",
      doc.path,
      doc.name || "Student Document"
    );

    if (success) {
      toast.success("Opening document...");
    }
  };

  // ✅ Download document using utility function
  const handleDownloadDocument = async (doc) => {
    if (!doc?.path) {
      toast.error("Document file not found");
      return;
    }

    toast.loading("Preparing download...");

    const success = await downloadDocument(
      "student",
      doc.path,
      doc.name || "Student Document"
    );

    toast.dismiss();

    if (success) {
      toast.success("Document downloaded successfully!");
    }
  };

  useEffect(() => {
    fetchStudent();
  }, []);

  // Loading State
  if (loading) {
    return <LoadingComponent />;
  }

  // Error State
  if (error || !student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-0">
          <CardContent className="p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-700 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Unable to Load Profile
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              {error || "Student data could not be loaded"}
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                onClick={fetchStudent}
                className="bg-red-700 hover:bg-red-800"
              >
                <RefreshCcw className="h-4 w-4 mr-2" />
                Retry
              </Button>
              <Button variant="outline" onClick={() => navigate(-1)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <User className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    My Profile
                  </h1>
                  <p className="text-xs text-gray-500">
                    View and manage your profile information
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  onClick={fetchStudent}
                  className="hover:bg-gray-50"
                >
                  <RefreshCcw className="h-4 w-4" />
                  Refresh
                </Button>
                <Button
                  onClick={() => setShowPasswordModal(true)}
                  className="bg-red-700 hover:bg-red-800 text-white"
                >
                  Change Password
                </Button>
                <ChangePasswordModal
                  isOpen={showPasswordModal}
                  onClose={() => setShowPasswordModal(false)}
                  userType="school"
                  onPasswordChange={handlePasswordChange}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            {/* Profile Image Card */}
            <Card className="shadow-md border-0 p-0 bg-linear-to-br from-red-600 to-red-800 text-white overflow-hidden">
              <CardContent className="pt-8 pb-6">
                <div className="flex flex-col items-center text-center">
                  {/* Profile Image */}
                  <div className="relative mb-4">
                    <div className="w-32 h-32 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-5xl font-bold border-4 border-white/30 shadow-xl">
                      {student?.studentImage ? (
                        <img
                          src={getImageUrl(student?.studentImage, STUDENT_PATH)}
                          alt={student.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-white">
                          {getInitials(student.name)}
                        </span>
                      )}
                    </div>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-white text-red-700 font-semibold px-3 py-1 shadow-lg">
                        Student
                      </Badge>
                    </div>
                  </div>

                  {/* Name and Class */}
                  <h2 className="text-2xl font-bold mb-1 mt-4">
                    {student.name}
                  </h2>
                  <p className="text-white/90 font-medium mb-2">
                    {student.studentClass?.className}
                  </p>
                  <Badge className="bg-white/20 text-white border-white/30 mb-4">
                    {student.admissionNumber}
                  </Badge>
                  <Badge
                    className={
                      student?.status === "active"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : "bg-gray-100 text-gray-800 border-gray-200"
                    }
                  >
                    <CheckCircle className="h-3 w-3" />
                    {student?.status || "N/A"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info Card */}
            <Card className="shadow-md border-0 p-0 overflow-hidden mt-6">
              <CardHeader className="border-b bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Contact className="h-5 w-5 text-red-700" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5 text-red-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                        Email
                      </p>
                      <p className="text-sm text-gray-900 break-all">
                        {student.email}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-red-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                        Phone
                      </p>
                      <p className="text-sm text-gray-900">{student.phone}</p>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center shrink-0">
                      <User className="h-5 w-5 text-red-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                        Username
                      </p>
                      <p className="text-sm text-gray-900">
                        {student.username}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* ✅ Documents Card - Updated with utility functions */}
            {student.documents && student.documents.length > 0 && (
              <Card className="shadow-md border-0 mt-6 p-0 overflow-hidden">
                <CardHeader className="border-b bg-linear-to-r from-orange-50 to-amber-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-orange-700" />
                    Documents ({student.documents.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <div className="space-y-3">
                    {student.documents.map((doc, index) => (
                      <Card
                        key={index}
                        className="hover:shadow-md transition-shadow bg-linear-to-br from-orange-50 to-amber-50 border-2 border-orange-200"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            {/* Document Icon */}
                            <div className="shrink-0">
                              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center shadow-md">
                                <FileText className="h-5 w-5 text-white" />
                              </div>
                            </div>

                            {/* Document Info */}
                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-gray-900 text-sm mb-1">
                                {doc.name || `Document ${index + 1}`}
                              </h4>
                              {doc.uploadedAt && (
                                <p className="text-xs text-gray-600">
                                  Uploaded: {formatDate(doc.uploadedAt)}
                                </p>
                              )}

                              {/* Action Buttons */}
                              <div className="flex gap-2 mt-3">
                                <Button
                                  size="sm"
                                  onClick={() => handleViewDocument(doc)}
                                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white border-0 h-9 text-xs"
                                >
                                  <Eye className="h-3 w-3 mr-1" />
                                  View
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={() => handleDownloadDocument(doc)}
                                  className="flex-1 bg-green-600 hover:bg-green-700 text-white border-0 h-9 text-xs"
                                >
                                  <Download className="h-3 w-3 mr-1" />
                                  Download
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="shadow-md border-0 p-0 overflow-hidden">
              <CardHeader className="border-b bg-linear-to-r from-red-50 to-orange-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-red-700" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: "Full Name", value: student.name, icon: User },
                    {
                      label: "Gender",
                      value: student.gender,
                      icon: User,
                      capitalize: true,
                    },
                    {
                      label: "Date of Birth",
                      value: `${formatDate(student.dob)} (${calculateAge(
                        student.dob
                      )} years)`,
                      icon: Calendar,
                    },
                    {
                      label: "Blood Group",
                      value: student.bloodGroup,
                      icon: Heart,
                      badge: true,
                    },
                    {
                      label: "Nationality",
                      value: student.nationality,
                      icon: MapPin,
                    },
                    {
                      label: "Religion",
                      value: student.religion,
                      icon: BookOpen,
                    },
                    { label: "Caste", value: student.caste, icon: Users },
                    {
                      label: "Category",
                      value: student.category,
                      icon: FileText,
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                        <item.icon className="h-3 w-3" />
                        {item.label}
                      </label>
                      {item.badge ? (
                        <Badge
                          variant="outline"
                          className="bg-red-50 text-red-700 border-red-200"
                        >
                          <Heart className="h-3 w-3 mr-1" />
                          {item.value}
                        </Badge>
                      ) : (
                        <p
                          className={`text-sm text-gray-900 font-medium ${
                            item.capitalize ? "capitalize" : ""
                          }`}
                        >
                          {item.value || "-"}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card className="shadow-md border-0 p-0 overflow-hidden">
              <CardHeader className="border-b bg-linear-to-r from-blue-50 to-indigo-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-blue-700" />
                  Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      label: "Class",
                      value: student.studentClass?.className,
                      icon: BookOpen,
                    },
                    {
                      label: "Admission Number",
                      value: student.admissionNumber,
                      icon: FileText,
                    },
                    {
                      label: "Admission Date",
                      value: formatDate(student.admissionDate),
                      icon: Calendar,
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-linear-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                          <item.icon className="h-4 w-4 text-blue-700" />
                        </div>
                        <label className="text-xs font-semibold text-gray-500 uppercase">
                          {item.label}
                        </label>
                      </div>
                      <p className="text-sm text-gray-900 font-semibold">
                        {item.value || "-"}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="shadow-md border-0 p-0 overflow-hidden">
              <CardHeader className="border-b bg-linear-to-r from-green-50 to-emerald-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Home className="h-5 w-5 text-green-700" />
                  Residential Address
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Street",
                      value: student.address?.street,
                      icon: MapPin,
                    },
                    { label: "City", value: student.address?.city, icon: Home },
                    {
                      label: "State",
                      value: student.address?.state,
                      icon: MapPin,
                    },
                    {
                      label: "Pincode",
                      value: student.address?.pincode,
                      icon: FileText,
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                        <item.icon className="h-3 w-3" />
                        {item.label}
                      </label>
                      <p className="text-sm text-gray-900 font-medium">
                        {item.value || "-"}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Guardian Information */}
            <Card className="shadow-md border-0 p-0 overflow-hidden">
              <CardHeader className="border-b bg-linear-to-r from-purple-50 to-pink-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-700" />
                  Guardian Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Name",
                      value: student.guardian?.name,
                      icon: User,
                    },
                    {
                      label: "Relation",
                      value: student.guardian?.relation,
                      icon: Users,
                    },
                    {
                      label: "Phone",
                      value: student.guardian?.phone,
                      icon: Phone,
                    },
                    {
                      label: "Email",
                      value: student.guardian?.email,
                      icon: Mail,
                    },
                    {
                      label: "Occupation",
                      value: student.guardian?.occupation,
                      icon: Briefcase,
                    },
                    {
                      label: "Address",
                      value: student.guardian?.address,
                      icon: MapPin,
                    },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                        <item.icon className="h-3 w-3" />
                        {item.label}
                      </label>
                      <p className="text-sm text-gray-900 font-medium break-all">
                        {item.value || "-"}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Parents Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Father Information */}
              <Card className="shadow-md border-0 p-0 overflow-hidden">
                <CardHeader className="border-b bg-linear-to-r from-cyan-50 to-blue-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-5 w-5 text-cyan-700" />
                    Father's Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <div className="space-y-4">
                    {[
                      {
                        label: "Name",
                        value: student.father?.name,
                        icon: User,
                      },
                      {
                        label: "Phone",
                        value: student.father?.phone,
                        icon: Phone,
                      },
                      {
                        label: "Occupation",
                        value: student.father?.occupation,
                        icon: Briefcase,
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                          <item.icon className="h-3 w-3" />
                          {item.label}
                        </label>
                        <p className="text-sm text-gray-900 font-medium">
                          {item.value || "-"}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Mother Information */}
              <Card className="shadow-md border-0 p-0 overflow-hidden">
                <CardHeader className="border-b bg-linear-to-r from-pink-50 to-rose-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-5 w-5 text-pink-700" />
                    Mother's Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <div className="space-y-4">
                    {[
                      {
                        label: "Name",
                        value: student.mother?.name,
                        icon: User,
                      },
                      {
                        label: "Phone",
                        value: student.mother?.phone,
                        icon: Phone,
                      },
                      {
                        label: "Occupation",
                        value: student.mother?.occupation,
                        icon: Briefcase,
                      },
                    ].map((item, idx) => (
                      <div key={idx} className="space-y-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                          <item.icon className="h-3 w-3" />
                          {item.label}
                        </label>
                        <p className="text-sm text-gray-900 font-medium">
                          {item.value || "-"}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
