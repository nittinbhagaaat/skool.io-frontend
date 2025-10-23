/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  FileText,
  User,
  Download,
  RefreshCw,
  CheckCircle,
  Building2,
  CreditCard,
  Award,
  Droplet,
} from "lucide-react";
import { toast } from "sonner";
import { getTeacherProfile } from "../../services/teacher.service";
import { TEACHER_PATH } from "../../utils/constants.js";

const fetchTeacherDetails = async (teacherId) => {
  try {
    const teacher = await getTeacherProfile(teacherId);
    return teacher || null;
  } catch (error) {
    console.error("Error fetching teacher details", error);
    return null;
  }
};

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return new Date(dateString).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const calculateAge = (dob) => {
  if (!dob) return "-";
  console.log(dob);
  const birthDate = new Date(dob);
  console.log(birthDate);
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

export default function TeacherProfile() {
  const { teacherId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [teacher, setTeacher] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetchTeacherDetails(teacherId);
      console.log(res);
      setTeacher(res);
    } catch {
      toast.error("Failed to fetch teacher details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [teacherId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-700"></div>
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">No teacher data found.</p>
      </div>
    );
  }

  const getInitials = (name) => {
    if (!name) return "T";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };
  console.log(TEACHER_PATH);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="bg-red-700 hover:bg-red-800 text-white rounded-lg h-10 w-10 flex items-center justify-center cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Profile</h1>
                <p className="text-sm text-gray-600">View your profile</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={fetchData}
                className="border-gray-300"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Profile Card */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm p-0 pb-4">
              <CardContent className="pt-6">
                {/* Profile Photo */}
                <div className="flex flex-col items-center">
                  <Avatar className="h-32 w-32 border-4 border-red-100">
                    <AvatarImage
                      src={`${TEACHER_PATH}/${teacher?.teacherImage}`}
                      alt={teacher?.name}
                      className={"object-cover object-center"}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-red-700 to-red-800 text-white text-3xl font-bold">
                      {getInitials(teacher?.name)}
                    </AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold text-gray-900 mt-4">
                    {teacher?.name || "N/A"}
                  </h2>
                  <p className="text-sm text-gray-600 mb-2">
                    {teacher?.username || "N/A"}
                  </p>
                  <Badge
                    variant="secondary"
                    className={
                      teacher?.status === "Active"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {teacher?.status || "N/A"}
                  </Badge>
                </div>

                <Separator className="my-6" />

                {/* Quick Info */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      {teacher?.email || "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      {teacher?.phone || "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <User className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700 capitalize">
                      {teacher?.gender || "N/A"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      {formatDate(teacher?.dob)} ({calculateAge(teacher?.dob)}{" "}
                      years)
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Briefcase className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-700">
                      {teacher?.experience || 0} years experience
                    </span>
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Address */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-red-700" />
                    Address
                  </h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>{teacher?.address?.street || "N/A"}</p>
                    <p>
                      {teacher?.address?.city || "N/A"},{" "}
                      {teacher?.address?.state || "N/A"}
                    </p>
                    <p>PIN: {teacher?.address?.pincode || "N/A"}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT: Details Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Professional Information */}
            <Card className="shadow-sm p-0 overflow-hidden pb-4">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-red-700" />
                  Professional Information
                </CardTitle>
              </CardHeader>
              <CardContent className="">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Teacher ID
                    </label>
                    <p className="text-sm text-gray-900 mt-1">
                      {teacher?.teacherId || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Username
                    </label>
                    <p className="text-sm text-gray-900 mt-1">
                      {teacher?.username || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Qualification
                    </label>
                    <p className="text-sm text-gray-900 mt-1 flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-red-700" />
                      {teacher?.qualification || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Category
                    </label>
                    <p className="text-sm text-gray-900 mt-1">
                      {teacher?.category || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Joining Date
                    </label>
                    <p className="text-sm text-gray-900 mt-1">
                      {formatDate(teacher?.joiningDate)}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Salary
                    </label>
                    <p className="text-sm mt-1 font-semibold text-red-700">
                      ₹{teacher?.salary?.toLocaleString("en-IN") || "0"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="shadow-sm p-0 overflow-hidden pb-4">
              <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-red-700" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Aadhar Number
                    </label>
                    <p className="text-sm text-gray-900 mt-1 flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-red-700" />
                      {teacher?.aadharNumber || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Blood Group
                    </label>
                    <p className="text-sm text-gray-900 mt-1 flex items-center gap-2">
                      <Droplet className="h-4 w-4 text-red-700" />
                      {teacher?.bloodGroup || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Gender
                    </label>
                    <p className="text-sm text-gray-900 mt-1 capitalize">
                      {teacher?.gender || "N/A"}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">
                      Date of Birth
                    </label>
                    <p className="text-sm text-gray-900 mt-1">
                      {formatDate(teacher?.dob)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            {teacher?.documents && teacher.documents.length > 0 && (
              <Card className="shadow-sm p-0 overflow-hidden pb-4">
                <CardHeader className="border-b border-gray-200 bg-gray-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-red-700" />
                    Documents ({teacher.documents.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {teacher.documents.map((doc, index) => (
                      <div
                        key={doc._id || index}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-red-300 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 text-red-700" />
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {doc.name || `Document ${index + 1}`}
                            </p>
                            <p className="text-xs text-gray-500">
                              Uploaded: {formatDate(doc.uploadedAt)}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(doc.file, "_blank")}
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
        </div>
      </div>
    </div>
  );
}
