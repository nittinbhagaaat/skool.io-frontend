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
  Loader2,
  AlertCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getStudentProfile } from "../../services/student.service";
import { toast } from "sonner";
import { STUDENT_PATH } from "../../utils/constants";

export default function StudentProfile() {
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      toast.error("Failed to load student profile");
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

  useEffect(() => {
    fetchStudent();
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <Loader2 className="h-16 w-16 animate-spin text-red-700 mx-auto" />
          <h2 className="text-xl font-semibold text-gray-900">
            Loading Profile...
          </h2>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !student) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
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
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-sm">
          <CardContent className="">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate(-1)}
                  className="bg-red-700 hover:bg-red-800 text-white rounded-lg h-10 w-10 flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Student Profile
                  </h1>
                  <p className="text-sm text-gray-600">View own profile</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-gray-300"
                  onClick={fetchStudent}
                >
                  <RefreshCcw className="h-4 w-4" />
                  Refresh
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white text-4xl font-bold mb-4">
                    {student?.studentImage ? (
                      <img
                        src={`${STUDENT_PATH}/${student?.studentImage}`}
                        alt={student.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      getInitials(student.name)
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {student.name}
                  </h2>
                  <p className="text-sm text-gray-600 mb-1">
                    {student.studentClass?.className}
                  </p>
                  <Badge className="bg-red-100 text-red-800 mb-4">
                    {student.admissionNumber}
                  </Badge>

                  <Separator className="my-4" />

                  <div className="w-full space-y-3 text-left">
                    <div className="flex items-center gap-3 text-sm">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700 break-all">
                        {student.email}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">{student.phone}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-700">
                        Username: {student.username}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documents Card */}
            {student.documents && student.documents.length > 0 && (
              <Card className="shadow-sm mt-6 p-0 overflow-hidden pb-6">
                <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-red-700" />
                    Documents
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {student.documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-red-200 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-red-700" />
                          <span className="text-sm font-medium text-gray-900">
                            {doc.name}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(doc.path, "_blank")}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="shadow-sm p-0 overflow-hidden pb-6">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-red-700" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Full Name
                    </label>
                    <p className="text-sm text-gray-900">{student.name}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Gender
                    </label>
                    <p className="text-sm text-gray-900 capitalize">
                      {student.gender}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Date of Birth
                    </label>
                    <p className="text-sm text-gray-900">
                      {formatDate(student.dob)} ({calculateAge(student.dob)}{" "}
                      years)
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Blood Group
                    </label>
                    <Badge variant="outline" className="bg-red-50 text-red-700">
                      <Heart className="h-3 w-3 mr-1" />
                      {student.bloodGroup}
                    </Badge>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Nationality
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.nationality}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Religion
                    </label>
                    <p className="text-sm text-gray-900">{student.religion}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Caste
                    </label>
                    <p className="text-sm text-gray-900">{student.caste}</p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Category
                    </label>
                    <p className="text-sm text-gray-900">{student.category}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Academic Information */}
            <Card className="shadow-sm p-0 overflow-hidden pb-6">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-red-700" />
                  Academic Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Class
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.studentClass?.className}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Admission Number
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.admissionNumber}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Admission Date
                    </label>
                    <p className="text-sm text-gray-900">
                      {formatDate(student.admissionDate)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address */}
            <Card className="shadow-sm p-0 overflow-hidden pb-6">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-red-700" />
                  Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Street
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.address?.street || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      City
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.address?.city || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      State
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.address?.state || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Pincode
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.address?.pincode || "-"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Guardian Information */}
            <Card className="shadow-sm p-0 overflow-hidden pb-6">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Users className="h-5 w-5 text-red-700" />
                  Guardian Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Name
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.guardian?.name || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Relation
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.guardian?.relation || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Phone
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.guardian?.phone || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Email
                    </label>
                    <p className="text-sm text-gray-900 break-all">
                      {student.guardian?.email || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Occupation
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.guardian?.occupation || "-"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                      Address
                    </label>
                    <p className="text-sm text-gray-900">
                      {student.guardian?.address || "-"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Parents Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Father Information */}
              <Card className="shadow-sm p-0 overflow-hidden pb-6">
                <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-5 w-5 text-red-700" />
                    Father Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                        Name
                      </label>
                      <p className="text-sm text-gray-900">
                        {student.father?.name || "-"}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                        Phone
                      </label>
                      <p className="text-sm text-gray-900">
                        {student.father?.phone || "-"}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                        Occupation
                      </label>
                      <p className="text-sm text-gray-900">
                        {student.father?.occupation || "-"}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Mother Information */}
              <Card className="shadow-sm p-0 overflow-hidden pb-6">
                <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <User className="h-5 w-5 text-red-700" />
                    Mother Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                        Name
                      </label>
                      <p className="text-sm text-gray-900">
                        {student.mother?.name || "-"}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                        Phone
                      </label>
                      <p className="text-sm text-gray-900">
                        {student.mother?.phone || "-"}
                      </p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 uppercase mb-1 block">
                        Occupation
                      </label>
                      <p className="text-sm text-gray-900">
                        {student.mother?.occupation || "-"}
                      </p>
                    </div>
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
