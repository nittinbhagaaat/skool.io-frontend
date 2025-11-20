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
  CreditCard,
  Droplet,
  Award,
  IndianRupee,
  Contact,
  Home,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { getTeacherProfile } from "../../services/teacher.service";
import { TEACHER_PATH } from "../../utils/constants.js";
import LoadingComponent from "@/components/common/LoadingComponent";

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

const formatCurrency = (amount) => {
  if (!amount) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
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
    return <LoadingComponent />;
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Teacher Profile
                </h1>
                <p className="text-xs text-gray-500">
                  View detailed teacher information
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={fetchData}
              className="hover:bg-gray-50"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Profile Card */}
          <div className="lg:col-span-1">
            {/* Profile Image Card */}
            <Card className="shadow-md border-0 bg-gradient-to-br from-red-600 to-red-800 text-white p-0 overflow-hidden">
              <CardContent className="pt-8 pb-6">
                <div className="flex flex-col items-center text-center">
                  {/* Profile Image */}
                  <div className="relative mb-4">
                    <Avatar className="h-32 w-32 border-4 border-white/30 shadow-xl">
                      <AvatarImage
                        src={`${TEACHER_PATH}/${teacher?.teacherImage}`}
                        alt={teacher?.name}
                        className="object-cover"
                      />
                      <AvatarFallback className="bg-white/20 backdrop-blur-sm text-white text-4xl font-bold">
                        {getInitials(teacher?.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-white text-red-700 font-semibold px-3 py-1 shadow-lg">
                        Teacher
                      </Badge>
                    </div>
                  </div>

                  {/* Name and Status */}
                  <h2 className="text-2xl font-bold mb-1 mt-4">
                    {teacher?.name || "N/A"}
                  </h2>
                  <p className="text-white/90 font-medium mb-2">
                    @{teacher?.username || "N/A"}
                  </p>
                  <Badge
                    className={
                      teacher?.status === "Active"
                        ? "bg-green-100 text-green-800 border-green-200"
                        : "bg-gray-100 text-gray-800 border-gray-200"
                    }
                  >
                    <CheckCircle className="h-3 w-3 mr-1" />
                    {teacher?.status || "N/A"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info Card */}
            <Card className="shadow-md border-0 mt-6 p-0 overflow-hidden">
              <CardHeader className="border-b bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Contact className="h-5 w-5 text-red-700" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-red-700" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                        Email
                      </p>
                      <p className="text-sm text-gray-900 break-all">
                        {teacher?.email || "N/A"}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-red-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                        Phone
                      </p>
                      <p className="text-sm text-gray-900">
                        {teacher?.phone || "N/A"}
                      </p>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-red-700" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                        Gender
                      </p>
                      <p className="text-sm text-gray-900 capitalize">
                        {teacher?.gender || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Address Card */}
            <Card className="shadow-md border-0 mt-6 p-0 overflow-hidden">
              <CardHeader className="border-b bg-gray-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Home className="h-5 w-5 text-red-700" />
                  Residential Address
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-red-700" />
                  </div>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p>{teacher?.address?.street || "N/A"}</p>
                    <p>
                      {teacher?.address?.city || "N/A"},{" "}
                      {teacher?.address?.state || "N/A"}
                    </p>
                    <p className="font-medium">
                      PIN: {teacher?.address?.pincode || "N/A"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT: Details Cards */}
          <div className="lg:col-span-2 space-y-6">
            {/* Professional Information */}
            <Card className="shadow-md border-0 p-0 overflow-hidden">
              <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-indigo-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-700" />
                  Professional Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Teacher ID",
                      value: teacher?.teacherId,
                      icon: Award,
                    },
                    {
                      label: "Username",
                      value: teacher?.username,
                      icon: User,
                    },
                    {
                      label: "Qualification",
                      value: teacher?.qualification,
                      icon: GraduationCap,
                    },
                    {
                      label: "Experience",
                      value: `${teacher?.experience || 0} years`,
                      icon: Clock,
                    },
                    {
                      label: "Category",
                      value: teacher?.category,
                      icon: FileText,
                    },
                    {
                      label: "Joining Date",
                      value: formatDate(teacher?.joiningDate),
                      icon: Calendar,
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border border-gray-200"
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
                        {item.value || "N/A"}
                      </p>
                    </div>
                  ))}

                  {/* Salary - Full Width */}
                  <div className="md:col-span-2 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <IndianRupee className="h-5 w-5 text-green-700" />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-gray-500 uppercase block">
                            Monthly Salary
                          </label>
                          <p className="text-2xl font-bold text-green-700">
                            {formatCurrency(teacher?.salary)}
                          </p>
                        </div>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-200">
                        Active
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="shadow-md border-0 p-0 overflow-hidden">
              <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50 pt-6">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="h-5 w-5 text-purple-700" />
                  Personal Information
                </CardTitle>
              </CardHeader>
              <CardContent className="pb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Aadhar Number",
                      value: teacher?.aadharNumber,
                      icon: CreditCard,
                    },
                    {
                      label: "Blood Group",
                      value: teacher?.bloodGroup,
                      icon: Droplet,
                      badge: true,
                    },
                    {
                      label: "Gender",
                      value: teacher?.gender,
                      icon: User,
                      capitalize: true,
                    },
                    {
                      label: "Date of Birth",
                      value: `${formatDate(teacher?.dob)} (${calculateAge(
                        teacher?.dob
                      )} years)`,
                      icon: Calendar,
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
                          <Droplet className="h-3 w-3 mr-1" />
                          {item.value || "N/A"}
                        </Badge>
                      ) : (
                        <p
                          className={`text-sm text-gray-900 font-medium ${
                            item.capitalize ? "capitalize" : ""
                          }`}
                        >
                          {item.value || "N/A"}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Documents */}
            {teacher?.documents && teacher.documents.length > 0 && (
              <Card className="shadow-md border-0 p-0 overflow-hidden">
                <CardHeader className="border-b bg-gradient-to-r from-orange-50 to-amber-50 pt-6">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5 text-orange-700" />
                    Documents ({teacher.documents.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {teacher.documents.map((doc, index) => (
                      <div
                        key={doc._id || index}
                        className="flex items-center justify-between p-4 border-2 border-gray-100 rounded-lg hover:border-red-200 hover:bg-red-50/50 transition-all group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center group-hover:bg-red-200 transition-colors">
                            <FileText className="h-5 w-5 text-red-700" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {doc.name || `Document ${index + 1}`}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatDate(doc.uploadedAt)}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => window.open(doc.file, "_blank")}
                          className="hover:bg-red-100 hover:text-red-700"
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
