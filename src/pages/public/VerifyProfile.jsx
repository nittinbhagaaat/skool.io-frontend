/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ShieldCheck,
  ShieldAlert,
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  Droplet,
  GraduationCap,
  BookOpen,
  Award,
  MapPin,
  ArrowLeft,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  verifyStudentProfile,
  verifyTeacherProfile,
} from "@/services/verification.service";
import { STUDENT_PATH, TEACHER_PATH, SCHOOL_PATH, getImageUrl } from "@/utils/constants";

export default function VerifyProfile() {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    fetchProfileData();
  }, [type, id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const fetchProfileData = async () => {
    setLoading(true);
    setError(null);

    try {
      let response;

      if (type === "student") {
        response = await verifyStudentProfile(id);
      } else if (type === "teacher") {
        response = await verifyTeacherProfile(id);
      } else {
        throw new Error("Invalid verification type");
      }

      if (response.success) {
        setProfileData(response.data);
      } else {
        setError(response.message || "Failed to verify profile");
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
      setError(
        err.response?.data?.message || "Failed to load verification data"
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const getInitials = (name) => {
    if (!name) return "NA";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-red-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-0">
          <CardContent className="p-8 text-center">
            <Loader2 className="h-12 w-12 text-red-700 mx-auto mb-4 animate-spin" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Verifying Profile
            </h2>
            <p className="text-sm text-gray-600">
              Please wait while we verify the profile information...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error State
  if (error || !profileData) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-0">
          <CardContent className="p-8 text-center">
            <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Verification Failed
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              {error || "Unable to verify this profile"}
            </p>
            <Button
              onClick={() => navigate("/")}
              className="bg-red-600 hover:bg-red-700"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { isVerified, profile } = profileData;
  const isStudent = type === "student";

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Card */}
        <Card className="border-0 shadow-xl bg-white overflow-hidden p-0">
          <div
            className={`h-6 ${
              isVerified
                ? "bg-linear-to-r from-green-500 to-emerald-500"
                : "bg-linear-to-r from-red-500 to-orange-500"
            }`}
          />
          <CardContent className="p-8">
            <div className="flex items-center justify-center mb-6">
              {isVerified ? (
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="h-12 w-12 text-green-600" />
                </div>
              ) : (
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                  <ShieldAlert className="h-12 w-12 text-red-600" />
                </div>
              )}
            </div>

            <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
              {isVerified ? "Verified Profile" : "Unverified Profile"}
            </h1>

            <p className="text-center text-gray-600 mb-6 max-w-2xl mx-auto">
              This profile{" "}
              {isVerified ? (
                <span className="font-semibold text-green-600">
                  is a verified {isStudent ? "student" : "teacher"}
                </span>
              ) : (
                <span className="font-semibold text-red-600">
                  is not currently active
                </span>
              )}{" "}
              of <span className="font-bold">{profile.school.name}</span> under
              registration number{" "}
              <span className="font-mono bg-gray-100 px-2 py-1 rounded">
                {profile.username}
              </span>
            </p>

            <div className="flex justify-center">
              <Badge
                className={`text-sm px-4 py-2 ${
                  isVerified
                    ? "bg-green-100 text-green-800 border-green-200"
                    : "bg-red-100 text-red-800 border-red-200"
                }`}
              >
                Status: {profile.status?.toUpperCase()}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details Card */}
        <Card className="border-0 shadow-xl bg-white overflow-hidden p-0">
          <CardHeader className="bg-blue-50 p-6">
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Profile Information
              </CardTitle>
              <Badge
                variant="outline"
                className="bg-red-50 text-red-700 border-red-200"
              >
                {isStudent ? "Student" : "Teacher"}
              </Badge>
            </div>
          </CardHeader>

          <CardContent className="p-8">
            {/* Profile Image and Name */}
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-8">
              {/* Image */}
              <div className="shrink-0">
                <div className="w-32 h-32 rounded-full bg-red-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg overflow-hidden">
                  {profile[isStudent ? "studentImage" : "teacherImage"] ? (
                    <img
                      src={getImageUrl(
                        profile[isStudent ? "studentImage" : "teacherImage"],
                        isStudent ? STUDENT_PATH : TEACHER_PATH
                      )}
                      alt={profile.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getInitials(profile.name)
                  )}
                </div>
              </div>

              {/* Name and Basic Info */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {profile.name}
                </h2>
                <p className="text-lg text-gray-600 mb-1">{profile.username}</p>
                {isStudent ? (
                  <p className="text-md text-gray-500">
                    Class: {profile.class} - {profile.section}
                  </p>
                ) : (
                  <p className="text-md text-gray-500">
                    {profile.designation || profile.category}
                  </p>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Contact Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Phone className="h-5 w-5 text-red-600" />
                Contact Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Mail className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-500 uppercase">
                      Email
                    </p>
                    <p className="text-sm text-gray-900 truncate">
                      {profile.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                    <Phone className="h-5 w-5 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-500 uppercase">
                      Phone
                    </p>
                    <p className="text-sm text-gray-900">{profile.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Personal Details */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="h-5 w-5 text-red-600" />
                Personal Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    label: "Gender",
                    value: profile.gender,
                    icon: User,
                    capitalize: true,
                  },
                  {
                    label: "Date of Birth",
                    value: formatDate(profile.dob),
                    icon: Calendar,
                  },
                  {
                    label: "Blood Group",
                    value: profile.bloodGroup,
                    icon: Droplet,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-linear-to-br from-gray-50 to-gray-100 rounded-lg"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <item.icon className="h-4 w-4 text-gray-600" />
                      <p className="text-xs font-semibold text-gray-500 uppercase">
                        {item.label}
                      </p>
                    </div>
                    <p
                      className={`text-sm font-semibold text-gray-900 ${
                        item.capitalize ? "capitalize" : ""
                      }`}
                    >
                      {item.value || "N/A"}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Student/Teacher Specific Info */}
            {isStudent ? (
              <>
                <Separator className="my-6" />
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-red-600" />
                    Academic Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-red-50 rounded-lg border-2 border-red-200">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="h-4 w-4 text-red-600" />
                        <p className="text-xs font-semibold text-gray-500 uppercase">
                          Class
                        </p>
                      </div>
                      <p className="text-lg font-bold text-red-700">
                        {profile.class} - {profile.section}
                      </p>
                    </div>

                    <div className="p-4 bg-indigo-50 rounded-lg border-2 border-indigo-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Award className="h-4 w-4 text-red-600" />
                        <p className="text-xs font-semibold text-gray-500 uppercase">
                          Admission Number
                        </p>
                      </div>
                      <p className="text-lg font-bold text-red-700 font-mono">
                        {profile.admissionNumber}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Separator className="my-6" />
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-red-600" />
                    Professional Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        label: "Teacher ID",
                        value: profile.teacherId,
                        icon: Award,
                      },
                      {
                        label: "Qualification",
                        value: profile.qualification,
                        icon: GraduationCap,
                      },
                      {
                        label: "Experience",
                        value: `${profile.experience || 0} years`,
                        icon: Calendar,
                      },
                      {
                        label: "Category",
                        value: profile.category,
                        icon: BookOpen,
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-linear-to-br from-gray-50 to-gray-100 rounded-lg"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <item.icon className="h-4 w-4 text-gray-600" />
                          <p className="text-xs font-semibold text-gray-500 uppercase">
                            {item.label}
                          </p>
                        </div>
                        <p className="text-sm font-semibold text-gray-900">
                          {item.value || "N/A"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            <Separator className="my-6" />

            {/* School Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-red-600" />
                School Information
              </h3>
              <Card className="bg-linear-to-br from-purple-50 to-pink-50 border-2 border-purple-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* School Logo */}
                    <div className="shrink-0">
                      <div className="w-16 h-16 bg-white shadow-md flex items-center justify-center overflow-hidden rounded-full">
                        {profile.school.logo ? (
                          <img
                            src={getImageUrl(profile.school.logo, SCHOOL_PATH)}
                            alt={profile.school.name}
                            className="w-full h-full object-contain rounded-full"
                          />
                        ) : (
                          <Building2 className="h-8 w-8 text-purple-600" />
                        )}
                      </div>
                    </div>

                    {/* School Details */}
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {profile.school.name}
                      </h4>

                      {/* ✅ Fixed: Handle address object properly */}
                      {(profile.school.address ||
                        profile.school.city ||
                        profile.school.state) && (
                        <p className="text-sm text-gray-600 flex items-start gap-2">
                          <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                          <span>
                            {/* Handle address as object */}
                            {typeof profile.school.address === "object" ? (
                              <>
                                {profile.school.address.line1 &&
                                  `${profile.school.address.line1}`}
                                {profile.school.address.line2 &&
                                  `, ${profile.school.address.line2}`}
                                {profile.school.address.city &&
                                  `, ${profile.school.address.city}`}
                                {profile.school.address.state &&
                                  `, ${profile.school.address.state}`}
                                {profile.school.address.postalCode &&
                                  ` - ${profile.school.address.postalCode}`}
                              </>
                            ) : (
                              // Handle address as string (fallback)
                              <>
                                {profile.school.address}
                                {profile.school.city &&
                                  `, ${profile.school.city}`}
                                {profile.school.state &&
                                  `, ${profile.school.state}`}
                              </>
                            )}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center py-6">
          <p className="text-sm text-gray-500 mb-4">
            This verification page is provided for authentication purposes only.
          </p>
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="hover:bg-gray-100"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
