import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  CheckCircle2,
  CreditCard,
  Download,
  Eye,
  FileText,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  KeyRound,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Shield,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { getSchool } from "@/services/school.service";
import { changeSchoolPassword } from "@/services/auth.service";
import { SCHOOL_PATH, getImageUrl } from "@/utils/constants";
import LoadingComponent from "@/components/common/LoadingComponent";
import ChangePasswordModal from "@/components/common/ChangePasswordModal";
import AdminProfileHeader from "@/components/admin/settings/AdminProfileHeader";
import {
  downloadDocument,
  getFileExtension,
  isImage,
  isPDF,
  viewDocument,
} from "@/utils/documentUtils";
import { formatAddressParts, formatDisplayDate } from "@/utils/profileFormatters";

export default function AdminSchoolProfilePage() {
  const navigate = useNavigate();
  const [schoolData, setSchoolData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handlePasswordChange = async (data) => {
    await changeSchoolPassword(data);
  };

  useEffect(() => {
    fetchSchoolProfile();
  }, []);

  const fetchSchoolProfile = async () => {
    try {
      setLoading(true);
      const data = await getSchool();
      if (data) {
        setSchoolData(data);
      }
    } catch (error) {
      console.error("Error fetching school profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  if (!schoolData) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <Card className="max-w-md w-full border border-[var(--color-border)] shadow-sm">
          <CardContent className="p-6 text-center">
            <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              School Profile Not Found
            </h2>
            <Button
              variant="primary"
              onClick={() => navigate(-1)}
              className="mt-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = schoolData.stats || {};
  const contact = schoolData.contact || {};
  const address = schoolData.address || {};

  const campusStats = [
    {
      label: "Students",
      value: stats.totalStudents ?? 0,
      icon: GraduationCap,
      colorClass: "bg-blue-50 text-blue-700",
    },
    {
      label: "Teachers",
      value: stats.totalTeachers ?? 0,
      icon: Users,
      colorClass: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Classes",
      value: stats.totalClasses ?? 0,
      icon: BookOpen,
      colorClass: "bg-violet-50 text-violet-700",
    },
    {
      label: "Subjects",
      value: stats.totalSubjects ?? 0,
      icon: Award,
      colorClass: "bg-amber-50 text-amber-700",
    },
    {
      label: "Bus Routes",
      value: stats.transportRoutes ?? 0,
      icon: Bus,
      colorClass: "bg-cyan-50 text-cyan-700",
    },
    {
      label: "Avg Attendance",
      value: `${stats.avgAttendance || 0}%`,
      icon: UserCheck,
      colorClass: "bg-red-50 text-[var(--color-primary)]",
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminProfileHeader
          elements={[
            <Button
              key="theme"
              variant="outline"
              size="sm"
              onClick={() => navigate("/school/settings/theme")}
            >
              <Palette className="h-4 w-4" />
              Theme Settings
            </Button>,
            <Button
              key="query"
              variant="outline"
              size="sm"
              onClick={() => navigate("/school/settings/query")}
            >
              <MessageCircle className="h-4 w-4" />
              Support Query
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
          userType="school"
          onPasswordChange={handlePasswordChange}
        />

        {/* Hero Institution Profile Banner */}
        <Card className="shadow-sm border border-[var(--color-border)] bg-white overflow-hidden p-0">
          {schoolData.banner && (
            <div className="relative h-40 sm:h-48 w-full bg-gray-900">
              <img
                src={getImageUrl(schoolData.banner, SCHOOL_PATH)}
                alt="School Campus Banner"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            </div>
          )}

          <CardContent className="p-6">
            <div
              className={`flex flex-col md:flex-row md:items-end justify-between gap-5 ${
                schoolData.banner ? "-mt-14 relative z-10" : ""
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white flex items-center justify-center shrink-0">
                  {schoolData.logo ? (
                    <img
                      src={getImageUrl(schoolData.logo, SCHOOL_PATH)}
                      alt={schoolData.name || "School Logo"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-[var(--color-primary)] flex items-center justify-center">
                      <Building2 className="h-12 w-12 text-white" />
                    </div>
                  )}
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {schoolData.name || "School Name"}
                    </h2>
                    <Badge
                      variant="outline"
                      className={
                        schoolData.isActive !== false
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-red-50 text-red-700 border-red-200"
                      }
                    >
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {schoolData.isActive !== false ? "Active Campus" : "Inactive"}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-600">
                    Principal:{" "}
                    <span className="font-semibold text-gray-900">
                      {schoolData.principalName || "Not assigned"}
                    </span>
                    {schoolData.code ? ` • Code: ${schoolData.code}` : ""}
                    {schoolData.udiseCode ? ` • UDISE: ${schoolData.udiseCode}` : ""}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {schoolData.board && (
                      <Badge variant="outline" className="bg-gray-50 text-gray-700">
                        {schoolData.board}
                      </Badge>
                    )}
                    {schoolData.recognition && (
                      <Badge variant="outline" className="bg-gray-50 text-gray-700">
                        {schoolData.recognition}
                      </Badge>
                    )}
                    {schoolData.session && (
                      <Badge variant="outline" className="bg-red-50 text-[var(--color-primary)] border-red-200">
                        Session {schoolData.session}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate("/school/academics/classes")}
                >
                  Classes & Sections
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate("/school/hr")}
                >
                  HR & Faculty
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Institutional Overview KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {campusStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card
                key={stat.label}
                className="shadow-xs border border-[var(--color-border)] bg-white p-0"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.colorClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-gray-500 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-lg font-bold text-gray-900 truncate">
                      {stat.value}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Institution Governance & Academics */}
          <div className="space-y-6">
            <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0">
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[var(--color-primary)]" />
                  Affiliation & Governance
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-3.5 text-sm">
                {[
                  { label: "Principal Name", value: schoolData.principalName },
                  { label: "Affiliation No.", value: schoolData.affiliationNumber },
                  { label: "Education Board", value: schoolData.board },
                  { label: "Recognition", value: schoolData.recognition },
                  { label: "Year Established", value: schoolData.yearEstablished },
                  { label: "Current Session", value: schoolData.session },
                  { label: "School Code", value: schoolData.code },
                  { label: "UDISE Code", value: schoolData.udiseCode },
                  { label: "Portal Username", value: schoolData.username },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 py-1 border-b border-gray-50 last:border-b-0"
                  >
                    <span className="text-gray-500">{row.label}</span>
                    <span className="font-semibold text-gray-900 text-right">
                      {row.value || "Not set"}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0">
              <CardHeader className="px-5 py-4 border-b border-gray-100">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <Languages className="h-4 w-4 text-[var(--color-primary)]" />
                  Medium & Operations
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
                    Medium of Instruction
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(schoolData.mediumOfInstruction || []).length > 0 ? (
                      schoolData.mediumOfInstruction.map((lang, index) => (
                        <Badge
                          key={`${lang}-${index}`}
                          variant="outline"
                          className="bg-gray-50 text-gray-800"
                        >
                          {lang}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-xs text-gray-500">Not specified</span>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <CreditCard className="h-4 w-4" />
                      Online Payments
                    </span>
                    <Badge
                      variant="outline"
                      className={
                        schoolData.isPaymentConnected
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-gray-50 text-gray-600"
                      }
                    >
                      {schoolData.isPaymentConnected ? "Razorpay Connected" : "Not Connected"}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <Users className="h-4 w-4" />
                      Operators
                    </span>
                    <span className="font-semibold text-gray-900">
                      {stats.totalOperators ?? 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      Last Updated
                    </span>
                    <span className="font-medium text-gray-800">
                      {formatDisplayDate(schoolData.updatedAt)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Contact, Address & Verified Documents */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0">
                <CardHeader className="px-5 py-4 border-b border-gray-100">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                    Contact Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 space-y-3 text-sm">
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-[var(--color-primary)] hover:underline truncate"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <span className="text-gray-500">Email not set</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                    <span>{contact.phone || "Mobile phone not set"}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                    <span>{contact.landline || "Landline not set"}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-gray-400 shrink-0" />
                    {contact.website ? (
                      <a
                        href={contact.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--color-primary)] hover:underline truncate"
                      >
                        {contact.website}
                      </a>
                    ) : (
                      <span className="text-gray-500">Website not set</span>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0">
                <CardHeader className="px-5 py-4 border-b border-gray-100">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[var(--color-primary)]" />
                    Campus Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-5 space-y-2 text-sm text-gray-700">
                  <p className="font-medium text-gray-900">
                    {address.line1 || "Address line not specified"}
                  </p>
                  {address.line2 && <p>{address.line2}</p>}
                  <p>{formatAddressParts({ city: address.city, state: address.state, country: address.country, postalCode: address.postalCode })}</p>
                  {address.city && address.state && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        formatAddressParts(address)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-primary)] hover:underline pt-2"
                    >
                      Open in Maps
                    </a>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0">
              <CardHeader className="px-5 py-4 border-b border-gray-100 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-bold flex items-center gap-2">
                  <FileText className="h-4 w-4 text-[var(--color-primary)]" />
                  Institutional Documents ({schoolData.documents?.length || 0})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                {schoolData.documents && schoolData.documents.length > 0 ? (
                  <div className="space-y-3">
                    {schoolData.documents.map((doc, index) => (
                      <div
                        key={doc._id || index}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-[var(--color-primary)]/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                            {isImage(doc.file) ? (
                              <ImageIcon className="h-5 w-5" />
                            ) : (
                              <FileText className="h-5 w-5" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-gray-900 truncate">
                              {doc.name || "Untitled Document"}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5 text-xs text-gray-500">
                              <span className="font-mono uppercase">
                                {getFileExtension(doc.file)}
                              </span>
                              <span>•</span>
                              <span>{isPDF(doc.file) ? "PDF" : isImage(doc.file) ? "Image" : "File"}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-2 shrink-0">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              const success = viewDocument("school", doc.file, doc.name);
                              if (success) toast.success("Opening document...");
                            }}
                          >
                            <Eye className="h-3.5 w-3.5 mr-1" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={async () => {
                              toast.loading("Preparing download...");
                              const success = await downloadDocument(
                                "school",
                                doc.file,
                                doc.name
                              );
                              toast.dismiss();
                              if (success) toast.success("Downloaded successfully!");
                            }}
                          >
                            <Download className="h-3.5 w-3.5 mr-1" />
                            Download
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-8 border border-dashed rounded-xl">
                    No institutional documents uploaded yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
