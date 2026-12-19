import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getPublicSchoolPage, submitPublicEnquiry } from "@/services/school_page.service";
import { submitPublicContact } from "@/services/school_contact.service";

import {
  MapPin,
  Mail,
  Globe,
  Share2,
  Copy,
  Check,
  Building2,
  Calendar,
  Users,
  Award,
  BookOpen,
  Wifi,
  Bus,
  ShieldCheck,
  Sparkles,
  Send,
  Loader2,
  AlertCircle,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Modal from "@/components/common/Modal";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getThemeColors } from "@/theme";

export function PublicSchoolProfilePage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get("preview") === "true";

  const [loading, setLoading] = useState(true);
  const [pageData, setPageData] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTag, setActiveTag] = useState("General");

  // Admission Enquiry Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submittingModal, setSubmittingModal] = useState(false);
  const [admissionForm, setAdmissionForm] = useState({
    studentName: "",
    dob: "",
    enquiryDate: new Date().toISOString().slice(0, 10),
    forClass: "",
    session: "2024-2025",
    fatherName: "",
    fatherPhone: "",
    motherName: "",
    motherPhone: "",
    previousSchool: "",
    previousClass: "",
    address: "",
    referredBy: "",
    remark: "",
  });

  // Contact Us form state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [captchaCode, setCaptchaCode] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [submittingContact, setSubmittingContact] = useState(false);


  useEffect(() => {
    fetchPage();
    generateCaptcha();
  }, [slug]);

  const generateCaptcha = () => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let code = "";
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
  };

  const fetchPage = async () => {
    try {
      setLoading(true);
      setErrorMsg("");
      const data = await getPublicSchoolPage(slug, isPreview);
      setPageData(data);
    } catch (err) {
      console.error("Public page fetch error", err);
      setErrorMsg(
        err?.response?.data?.message ||
          "School profile page not found or is currently private."
      );
    } finally {
      setLoading(false);
    }

  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.phone) {
      alert("Please fill in your Name and Phone number.");
      return;
    }

    if (captchaInput.trim().toUpperCase() !== captchaCode) {
      alert("Captcha verification code does not match. Please try again.");
      generateCaptcha();
      setCaptchaInput("");
      return;
    }

    try {
      setSubmittingContact(true);
      const schoolId = pageData?.school?._id || pageData?.school;
      await submitPublicContact(schoolId, contactForm);
      setContactForm({ name: "", email: "", phone: "", subject: "", message: "" });
      setCaptchaInput("");
      generateCaptcha();
    } catch (err) {
      console.error("Contact submission failed", err);
    } finally {
      setSubmittingContact(false);
    }
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    if (!admissionForm.studentName || !admissionForm.fatherPhone) {
      alert("Please fill in Student Name and Father Mobile No.");
      return;
    }

    try {
      setSubmittingModal(true);
      const schoolId = pageData?.school?._id || pageData?.school;
      await submitPublicEnquiry(schoolId, admissionForm);
      setIsModalOpen(false);
      setAdmissionForm({
        studentName: "",
        dob: "",
        enquiryDate: new Date().toISOString().slice(0, 10),
        forClass: "",
        session: "2024-2025",
        fatherName: "",
        fatherPhone: "",
        motherName: "",
        motherPhone: "",
        previousSchool: "",
        previousClass: "",
        address: "",
        referredBy: "",
        remark: "",
      });
    } catch (err) {
      console.error("Modal admission enquiry submission failed", err);
    } finally {
      setSubmittingModal(false);
    }
  };


  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-10 h-10 text-amber-600 animate-spin mb-3" />
        <p className="text-gray-600 font-medium">Loading school profile...</p>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-md border border-gray-200 space-y-4">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-700">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">School Page Not Found</h2>
          <p className="text-gray-600 text-sm">
            The school page you are looking for does not exist or is currently private.
          </p>
          <Button
            onClick={() => (window.location.href = "/")}
            className="bg-red-700 hover:bg-red-800 text-white rounded-lg px-6 text-xs font-semibold shadow-xs"
          >
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const schoolObj = pageData?.school || {};
  const schoolTheme = schoolObj.theme || pageData?.theme || {};
  const resolvedTheme = getThemeColors(schoolTheme);
  const primaryColor = resolvedTheme.primary;
  const primaryLight = resolvedTheme.primaryLight;

  const schoolName = pageData?.schoolNameData?.name || schoolObj.name || "School Name";
  const tagline = pageData?.schoolNameData?.tagline || "";
  const logo = pageData?.schoolNameData?.logo || schoolObj.logo || "";
  const principal = pageData?.principalMessageData || {};
  const about = pageData?.aboutSchoolData || {};
  const features = pageData?.featuresFacilitiesData || {};
  const fees = pageData?.feeStructureData || {};
  const toppers = pageData?.resultTopperData?.toppers || [];
  const social = pageData?.socialMediaData || {};
  const gallery = pageData?.galleryData || [];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans pb-16">
      {/* 1. TOP HERO CARD (MATCHING IMAGE 2 TOP HERO) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="bg-white border rounded-2xl p-6 sm:p-10 text-center space-y-4 shadow-sm relative overflow-hidden" style={{ borderColor: primaryColor + '40' }}>
          {/* LOGO */}
          {logo ? (
            <img
              src={logo}
              alt={schoolName}
              className="w-20 border border-red-500 h-20 sm:w-24 sm:h-24 object-contain mx-auto rounded-full bg-white p-1 shadow-md border"
            />
          ) : (
            <div
              style={{ backgroundColor: primaryColor }}
              className="w-20 h-20 sm:w-24 sm:h-24 text-white rounded-full flex items-center justify-center mx-auto font-bold text-2xl shadow-md"
            >
              {schoolName.substring(0, 2).toUpperCase()}
            </div>
          )}

          {/* SUB-HEADER / ADDRESS */}
          {tagline && (
            <p className="text-xs sm:text-sm text-gray-500 font-medium tracking-wide">
              {tagline}
            </p>
          )}

          {/* HERO HEADLINE */}
          <h1
            style={{ color: primaryColor }}
            className="text-2xl sm:text-4xl font-extrabold leading-tight max-w-4xl mx-auto"
          >
            {schoolName}
          </h1>

          <p className="text-xs sm:text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {about.aboutText
              ? about.aboutText.substring(0, 180) + "..."
              : `${schoolName} is a distinguished institution dedicated to providing quality education, strong moral values, and holistic development.`}
          </p>

          {/* ADMISSION ENQUIRY CTA BUTTON */}
          <div className="pt-2">
            <Button
              onClick={() => setIsModalOpen(true)}
              style={{ backgroundColor: primaryColor }}
              className="text-white font-bold px-8 py-2.5 rounded-lg shadow-md hover:opacity-90 transition-all"
            >
              Admission Enquiry
            </Button>
          </div>



          {/* SOCIAL SHARE BUTTONS */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4 border-t border-red-500 max-w-md mx-auto text-xs">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, "_blank")
              }
              className="h-8 text-xs bg-white text-blue-600 border-gray-200 flex items-center gap-1.5"
            >
              <Facebook className="w-3.5 h-3.5 fill-current" /> Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`, "_blank")
              }
              className="h-8 text-xs bg-white text-sky-500 border-gray-200 flex items-center gap-1.5"
            >
              <Twitter className="w-3.5 h-3.5 fill-current" /> Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, "_blank")
              }
              className="h-8 text-xs bg-white text-blue-700 border-gray-200 flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 fill-current" /> Share
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="h-8 text-xs bg-white text-gray-700 border-gray-200 flex items-center gap-1.5"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedLink ? "Copied" : "Copy"}
            </Button>
          </div>
        </div>
      </div>

      {/* 2. CAMPUS IMAGE & MAIN DETAILS (IMAGE 2 SECTION 2) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* FEATURED IMAGE ON LEFT */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
              <img
                src={
                  about.featuredImage ||
                  "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=1000"
                }
                alt="School Campus"
                className="w-full h-80 lg:h-[450px] object-cover"
              />
            </div>
          </div>

          {/* ABOUT NARRATIVE & SPECS GRID ON RIGHT */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                {schoolName}
              </h2>
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">
                {about.aboutText ||
                  `${schoolName} is a distinguished institution dedicated to providing quality education, strong moral values, and holistic development to young minds. Our school believes that education is the most powerful tool for transforming lives, and we strive to create an environment where every student is inspired to learn, grow, and achieve their dreams.`}
              </p>
            </div>

            {/* TAB PILLS */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["General", "Infrastructure", "Sports", "Fee Structure"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTag(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeTag === tab
                      ? "bg-red-500 text-white border-red-500 shadow-sm"
                      : "bg-white text-red-800 border-red-500 hover:bg-red-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* DYNAMIC CONTENT BASED ON ACTIVE CHIP */}
            {activeTag === "General" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { icon: Calendar, label: "Establishment", val: about.yearEstablished || "N/A" },
                  { icon: Users, label: "Classification", val: about.classification || "N/A" },
                  { icon: Award, label: "Average Class Strength", val: about.avgClassStrength || "N/A" },
                  { icon: BookOpen, label: "Category", val: about.category || "N/A" },
                  { icon: Sparkles, label: "Minimum Age", val: about.minAge || "N/A" },
                  { icon: Wifi, label: "Smart Classrooms", val: about.smartClassrooms || "N/A" },
                  { icon: Building2, label: "Affiliation", val: about.affiliation || "N/A" },
                  { icon: Bus, label: "Transportation", val: about.transportation || "N/A" },
                  { icon: ShieldCheck, label: "Indoor Sports", val: about.indoorSports || "N/A" },
                  { icon: Sparkles, label: "AC Classes", val: about.acClasses || "N/A" },
                  { icon: BookOpen, label: "Language of Instruction", val: about.languageOfInstruction || "N/A" },
                  { icon: ShieldCheck, label: "Outdoor Sports", val: about.outdoorSports || "N/A" },
                ].map((spec, i) => (
                  <div
                    key={i}
                    className="p-3 bg-white border border-gray-100 rounded-xl shadow-xs flex items-center gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                      <spec.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold text-gray-900 tracking-tight">
                        {spec.label}
                      </span>
                      <span className="block text-xs text-gray-500 font-medium">{spec.val}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTag === "Infrastructure" && (
              <div className="space-y-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-red-600" /> Campus & Facilities
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(features.facilities && features.facilities.length > 0
                      ? features.facilities
                      : ["Science Laboratories", "Computer Lab", "Digital Library", "Smart Classrooms", "Auditorium", "Medical Room", "CCTV Security"]
                    ).map((fac, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-red-50 text-red-900 text-xs font-medium rounded-full border border-red-500"
                      >
                        ✓ {fac}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-red-600" /> Infrastructure Highlights
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(features.infrastructure && features.infrastructure.length > 0
                      ? features.infrastructure
                      : ["24/7 Security & CCTV", "Solar Power Backup", "Fire Safety Systems", "Spacious Playground", "Modern Furniture"]
                    ).map((inf, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-red-50 text-red-700 text-xs font-medium rounded-full border border-red-500"
                      >
                        • {inf}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTag === "Sports" && (
              <div className="space-y-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-red-600" /> Sports Facilities & Co-Curricular
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {(features.sports && features.sports.length > 0
                      ? features.sports
                      : ["Cricket Ground", "Basketball Court", "Volleyball Court", "Badminton Court", "Table Tennis", "Football Field", "Athletics Track", "Yoga & Meditation"]
                    ).map((sport, idx) => (
                      <div
                        key={idx}
                        className="p-2.5 bg-red-50 border border-red-500 rounded-lg text-xs font-semibold text-red-900 flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500" />
                        {sport}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTag === "Fee Structure" && (
              <div className="space-y-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-xs space-y-3">
                  <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-red-600" /> Fee Structure Overview
                  </h4>
                  {fees.description && (
                    <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-lg border">
                      {fees.description}
                    </p>
                  )}

                  {fees.feeItems && fees.feeItems.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-red-50 text-red-900 border-b border-red-200">
                            <th className="p-2.5 font-bold">Class / Grade</th>
                            <th className="p-2.5 font-bold">Tuition Fee</th>
                            <th className="p-2.5 font-bold">Admission Fee</th>
                            <th className="p-2.5 font-bold">Other Charges</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {fees.feeItems.map((item, idx) => (
                            <tr key={idx} className="hover:bg-gray-50">
                              <td className="p-2.5 font-semibold text-gray-900">{item.classGrade || "N/A"}</td>
                              <td className="p-2.5 text-gray-700">{item.tuitionFee || "N/A"}</td>
                              <td className="p-2.5 text-gray-700">{item.admissionFee || "N/A"}</td>
                              <td className="p-2.5 text-gray-700">{item.otherFee || "N/A"}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50/50 border border-amber-200 rounded-lg text-center">
                      <p className="text-xs text-amber-900 font-medium">
                        Please contact the school office or submit an enquiry for the detailed fee schedule.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* 3. FROM PRINCIPAL'S DESK (IMAGE 2 SECTION 3) */}
      {(principal.name || principal.message) && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
          <div className="border-b-2 border-gray-900 pb-2 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">From Principal's Desk</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
            {/* PRINCIPAL PHOTO */}
            <div className="md:col-span-4">
              <img
                src={
                  principal.photo ||
                  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                }
                alt={principal.name || "Principal"}
                className="w-full h-80 object-cover rounded-xl shadow-md border"
              />
            </div>

            {/* PRINCIPAL MESSAGE */}
            <div className="md:col-span-8 space-y-3">
              <h3 className="text-2xl font-bold text-gray-900">{principal.name || "Principal"}</h3>
              <p className="text-xs font-semibold text-red-600 uppercase tracking-wide">
                {principal.designation || "Principal"}
              </p>

              <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line pt-2">
                {principal.message ||
                  `Dear Students, Parents, and Well-Wishers,\n\nIt is my privilege and honor to welcome you to our school. Our institution is committed to empowering young minds through quality education, strong values, and holistic development. We believe that every child possesses unique talents and immense potential, and our mission is to provide an environment where these qualities can flourish with confidence and purpose.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 4. PHOTO GALLERY SECTION (IMAGE 2 SECTION 4) */}
      <div className="bg-red-200 border-y border-red-500 mt-14 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Photo Gallery</h2>
            <p className="text-xs text-gray-500 font-medium mt-1">Our All School Photos Gallery</p>
          </div>

          {gallery.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4">
              {gallery.map((g, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-xl shadow-md bg-white border border-gray-200">
                  <img
                    src={g.url}
                    alt={g.caption || "Gallery photo"}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {g.caption && (
                    <div className="p-2 text-xs font-medium text-gray-700 bg-white/90 backdrop-blur-xs text-center border-t">
                      {g.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 bg-white rounded-xl border border-dashed border-amber-300 max-w-xl mx-auto">
              <p className="text-sm text-gray-400">No media item available.</p>
            </div>
          )}
        </div>
      </div>

      {/* 5. CONTACT US & ENQUIRY FORM SECTION (MATCHING IMAGE 2 BOTTOM) */}
      <div id="contact-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="border-b-2 border-gray-900 pb-2 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Contact Us</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT SIDE: CONTACT INFO & SOCIAL LINKS */}
          <div className="lg:col-span-5 space-y-6">
            {/* ADDRESS CARD */}
            <div className="space-y-4 text-sm text-gray-700">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Address</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {tagline || schoolObj.address?.line1 || "Bisalpur - Bareilly road Mohammadpur bhaja pilibhit Uttar Pradesh"}
                  </p>
                  <p className="text-xs text-gray-500 font-semibold mt-1">
                    Pincode: {schoolObj.address?.postalCode || "262201"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    {schoolObj.contact?.email || "info@school.edu.in"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Website</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-blue-600 font-medium break-all underline">
                      {window.location.href.split("/", 3).join("/") + `...`}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopyLink}
                      className="h-6 text-[10px] px-2 flex items-center gap-1 border-gray-300"
                    >
                      <Copy className="w-3 h-3" /> Copy
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* SOCIAL LINKS */}
            <div className="space-y-2 pt-4">
              <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <Share2 className="w-4 h-4 text-red-600" /> Social Links
              </h4>
              <div className="flex items-center gap-3">
                {social.facebook && (
                  <a href={social.facebook} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 border flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                    <Facebook className="w-4 h-4" />
                  </a>
                )}
                {social.twitter && (
                  <a href={social.twitter} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-sky-50 text-sky-500 border flex items-center justify-center hover:bg-sky-500 hover:text-white transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {social.linkedin && (
                  <a href={social.linkedin} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-blue-50 text-blue-700 border flex items-center justify-center hover:bg-blue-700 hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {social.website && (
                  <a href={social.website} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-red-50 text-red-700 border flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: INTERACTIVE PUBLIC CONTACT FORM */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm space-y-4">
            <form onSubmit={handleContactSubmit} className="space-y-3">
              <Input
                placeholder="Your Name"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
                className="h-10 text-xs border-gray-300"
              />

              <Input
                type="email"
                placeholder="Your Email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                className="h-10 text-xs border-gray-300"
              />

              <Input
                type="tel"
                placeholder="Phone"
                value={contactForm.phone}
                onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                required
                className="h-10 text-xs border-gray-300"
              />

              <Input
                placeholder="Subject"
                value={contactForm.subject}
                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                className="h-10 text-xs border-gray-300"
              />

              <Textarea
                placeholder="Your Message"
                rows={4}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="text-xs border-gray-300"
              />

              {/* CAPTCHA BOX & INPUT */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <div
                  onClick={generateCaptcha}
                  title="Click to refresh captcha"
                  className="bg-red-200 border border-red-500 text-red-900 font-mono text-xl font-bold tracking-widest px-6 py-2 rounded-lg cursor-pointer select-none shadow-xs"
                >
                  -{captchaCode}
                </div>

                <Input
                  placeholder="Enter Captcha Here"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  required
                  className="h-10 text-xs border-gray-300 flex-1"
                />
              </div>

              {/* SEND MESSAGE BUTTON */}
              <div className="pt-3">
                <Button
                  type="submit"
                  disabled={submittingContact}
                  className="bg-red-500 hover:bg-red-800 text-white font-bold px-8 py-2.5 rounded text-xs tracking-wider uppercase shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {submittingContact ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" /> SEND MESSAGE
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* ADMISSION ENQUIRY POPUP MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Admission Enquiry"
        maxWidth="max-w-4xl"
      >
        <form onSubmit={handleModalSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {/* Student Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                Student Name <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Student Name"
                value={admissionForm.studentName}
                onChange={(e) => setAdmissionForm({ ...admissionForm, studentName: e.target.value })}
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* D.O.B */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                D.O.B <span className="text-red-500">*</span>
              </label>
              <Input
                type="date"
                value={admissionForm.dob}
                onChange={(e) => setAdmissionForm({ ...admissionForm, dob: e.target.value })}
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Date */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                Date <span className="text-red-500">*</span>
              </label>
              <Input
                type="date"
                value={admissionForm.enquiryDate}
                onChange={(e) => setAdmissionForm({ ...admissionForm, enquiryDate: e.target.value })}
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Admission Seeking */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                Admission Seeking <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Select Class (e.g. Class 10th)"
                value={admissionForm.forClass}
                onChange={(e) => setAdmissionForm({ ...admissionForm, forClass: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Admission Session */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                Admission Session <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Select Year (e.g. 2024-2025)"
                value={admissionForm.session}
                onChange={(e) => setAdmissionForm({ ...admissionForm, session: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Father Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                Father Name <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Father Name"
                value={admissionForm.fatherName}
                onChange={(e) => setAdmissionForm({ ...admissionForm, fatherName: e.target.value })}
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Father Mobile No. */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">
                Father Mobile No. <span className="text-red-500">*</span>
              </label>
              <Input
                type="tel"
                placeholder="Father Mobile No."
                value={admissionForm.fatherPhone}
                onChange={(e) => setAdmissionForm({ ...admissionForm, fatherPhone: e.target.value })}
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Mother Name */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">Mother Name</label>
              <Input
                placeholder="Mother Name"
                value={admissionForm.motherName}
                onChange={(e) => setAdmissionForm({ ...admissionForm, motherName: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Mother Mobile No. */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">Mother Mobile No.</label>
              <Input
                type="tel"
                placeholder="Mother Mobile No."
                value={admissionForm.motherPhone}
                onChange={(e) => setAdmissionForm({ ...admissionForm, motherPhone: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Previous School */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-bold text-gray-800">Previous School</label>
              <Input
                placeholder="Previous School"
                value={admissionForm.previousSchool}
                onChange={(e) => setAdmissionForm({ ...admissionForm, previousSchool: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Previous Class */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">Previous Class</label>
              <Input
                placeholder="Previous Class"
                value={admissionForm.previousClass}
                onChange={(e) => setAdmissionForm({ ...admissionForm, previousClass: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Address */}
            <div className="space-y-1 sm:col-span-3">
              <label className="text-xs font-bold text-gray-800">
                Address <span className="text-red-500">*</span>
              </label>
              <Input
                placeholder="Address"
                value={admissionForm.address}
                onChange={(e) => setAdmissionForm({ ...admissionForm, address: e.target.value })}
                required
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Referred By */}
            <div className="space-y-1 sm:col-span-2">
              <label className="text-xs font-bold text-gray-800">Referred By</label>
              <Input
                placeholder="Referred BY"
                value={admissionForm.referredBy}
                onChange={(e) => setAdmissionForm({ ...admissionForm, referredBy: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* Remark */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-800">Remark</label>
              <Input
                placeholder="Remark"
                value={admissionForm.remark}
                onChange={(e) => setAdmissionForm({ ...admissionForm, remark: e.target.value })}
                className="h-9 text-xs border-gray-300"
              />
            </div>
          </div>

          {/* MODAL FOOTER BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
              className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
            >
              Close
            </Button>
            <Button
              type="submit"
              disabled={submittingModal}
              style={{ backgroundColor: primaryColor }}
              className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
            >
              {submittingModal ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1" /> Submitting...
                </>
              ) : (
                "Add Admission Enquiry"
              )}
            </Button>
          </div>
        </form>
      </Modal>

    </div>
  );
}

