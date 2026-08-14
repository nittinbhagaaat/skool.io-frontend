import { useState, useEffect } from "react";
import {
  getMySchoolPage,
  updateMySchoolPage,
  checkSlugAvailability,
  toggleSchoolPageStatus,
} from "@/services/school_page.service";
import {
  Eye,
  EyeOff,
  ExternalLink,
  Check,
  Plus,
  Trash2,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTheme } from "@/context/ThemeProvider";

const TABS = [
  { id: "schoolName", label: "School Name", num: "01" },
  { id: "principalMessage", label: "Principle Message", num: "02" },
  { id: "aboutSchool", label: "About Of School", num: "03" },
  { id: "featuresFacilities", label: "Features & Facilities", num: "04" },
  { id: "feeStructure", label: "Fee Structure", num: "05" },
  { id: "resultTopper", label: "Result & Topper", num: "06" },
  { id: "socialMedia", label: "Social Media", num: "07" },
  { id: "galleryPage", label: "Gallery Page", num: "08" },
  { id: "seoPage", label: "SEO Page", num: "09" },
];

export default function AdminSchoolPageEditor() {
  const { theme } = useTheme();
  const primaryColor = theme?.primaryColor || "#b91c1c";
  const primaryLight = theme?.primaryLight || "#fef2f2";
  const primaryHover = theme?.primaryHover || "#991b1b";

  const [isPrivateHovered, setIsPrivateHovered] = useState(false);
  const [isSaveHovered, setIsSaveHovered] = useState(false);

  const hexToRGBA = (hex, opacity) => {
    if (!hex || !hex.startsWith("#")) return hex;
    let fullHex = hex;
    if (hex.length === 4) {
      fullHex = "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    const r = parseInt(fullHex.slice(1, 3), 16);
    const g = parseInt(fullHex.slice(3, 5), 16);
    const b = parseInt(fullHex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageData, setPageData] = useState(null);

  // Slug check states
  const [slugInput, setSlugInput] = useState("");
  const [slugChecking, setSlugChecking] = useState(false);
  const [slugStatus, setSlugStatus] = useState({ isAvailable: true, message: "" });

  useEffect(() => {
    fetchPageData();
  }, []);

  const fetchPageData = async () => {
    try {
      setLoading(true);
      const data = await getMySchoolPage();
      if (data) {
        setPageData(data);
        setSlugInput(data.slug || "");
      }
    } catch (error) {
      console.error("Failed to load school page settings", error);
    } finally {
      setLoading(false);
    }
  };

  // Debounce check for slug uniqueness
  useEffect(() => {
    if (!pageData || slugInput === pageData.slug) {
      setSlugStatus({ isAvailable: true, message: "Current URL slug" });
      return;
    }

    if (!slugInput.trim()) {
      setSlugStatus({ isAvailable: false, message: "Slug cannot be empty" });
      return;
    }

    const timer = setTimeout(async () => {
      setSlugChecking(true);
      const res = await checkSlugAvailability(slugInput);
      setSlugChecking(false);
      setSlugStatus({
        isAvailable: res.isAvailable,
        message: res.message,
        sanitizedSlug: res.sanitizedSlug,
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [slugInput, pageData]);

  const handleStatusToggle = async () => {
    if (!pageData) return;
    try {
      const updated = await toggleSchoolPageStatus(!pageData.isPublic);
      setPageData(updated);
    } catch (err) {
      console.error("Toggle error", err);
    }
  };

  const handleSaveTab = async (currentTabId) => {
    if (!pageData) return;

    if (currentTabId === "schoolName" && !slugStatus.isAvailable) {
      alert("Please fix the URL slug error before saving.");
      return;
    }

    try {
      setSaving(true);
      const updatedTabStatus = {
        ...pageData.tabStatus,
        [currentTabId]: true,
      };

      const payload = {
        ...pageData,
        slug: slugInput,
        tabStatus: updatedTabStatus,
      };

      const result = await updateMySchoolPage(payload, true);
      setPageData(result);

      // Automatically advance to next tab if available
      if (activeTab < TABS.length - 1) {
        setActiveTab(activeTab + 1);
      }
    } catch (error) {
      console.error("Save error", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin mb-2" style={{ color: primaryColor }} />
        <p className="text-gray-500 font-medium">Loading school page editor...</p>
      </div>
    );
  }

  const currentTab = TABS[activeTab];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* HEADER SECTION */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 sm:p-6 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">School Page</h1>
          <p className="text-sm text-gray-500">
            Configure your school's public website details visible at{" "}
            <span
              className="font-mono px-2 py-0.5 rounded text-xs"
              style={{ color: primaryColor, backgroundColor: primaryLight }}
            >
              /school-profile/{pageData?.slug}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* PRIVATE / PUBLIC TOGGLE BADGE */}
          <button
            onClick={handleStatusToggle}
            onMouseEnter={() => setIsPrivateHovered(true)}
            onMouseLeave={() => setIsPrivateHovered(false)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm border"
            style={
              pageData?.isPublic
                ? { backgroundColor: "#ecfdf5", color: "#047857", borderColor: "#a7f3d0" }
                : {
                    backgroundColor: isPrivateHovered ? hexToRGBA(primaryColor, 0.1) : primaryLight,
                    color: primaryColor,
                    borderColor: hexToRGBA(primaryColor, 0.3),
                  }
            }
          >
            {pageData?.isPublic ? (
              <>
                <Eye className="w-3.5 h-3.5 text-emerald-600" />
                <span>Public</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" style={{ color: primaryColor }} />
                <span>Private</span>
              </>
            )}
          </button>

          {/* VISIT PAGE BUTTON */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(`/school-profile/${pageData?.slug}?preview=true`, "_blank")}
            className="flex items-center gap-1.5 text-gray-700 border-gray-300 hover:bg-gray-50 rounded-full"
          >
            <Eye className="w-4 h-4 text-gray-600" />
            <span>Visit Page</span>
            <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
          </Button>
        </div>
      </div>

      {/* TABS STEPPER HEADER */}
      <div
        className="border rounded-xl p-3 sm:p-4 overflow-x-auto shadow-sm"
        style={{ backgroundColor: primaryLight, borderColor: hexToRGBA(primaryColor, 0.15) }}
      >
        <div className="flex items-center justify-between min-w-[900px]">
          {TABS.map((tab, idx) => {
            const isCompleted = pageData?.tabStatus?.[tab.id];
            const isActive = activeTab === idx;

            return (
              <div key={tab.id} className="flex items-center flex-1">
                <button
                  onClick={() => setActiveTab(idx)}
                  className="flex items-center gap-2 group text-left transition-all focus:outline-none"
                >
                  {/* STEP CIRCLE / CHECKMARK */}
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                    style={
                      isCompleted || isActive
                        ? {
                            backgroundColor: primaryColor,
                            color: "white",
                            boxShadow: `0 0 0 2px ${hexToRGBA(primaryColor, 0.3)}`,
                          }
                        : {
                            border: `2px solid ${hexToRGBA(primaryColor, 0.3)}`,
                            color: primaryColor,
                            backgroundColor: "white",
                          }
                    }
                  >
                    {isCompleted ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <span>{tab.num}</span>
                    )}
                  </div>

                  {/* STEP TITLE */}
                  <div className="flex flex-col">
                    <span
                      className={`text-xs font-semibold whitespace-nowrap transition-colors ${
                        isActive ? "text-gray-900 font-bold" : "text-gray-400 group-hover:text-gray-600"
                      }`}
                      style={!isActive && isCompleted ? { color: primaryColor } : {}}
                    >
                      <span className="font-bold mr-1">{tab.num}</span>
                      {tab.label}
                    </span>
                  </div>
                </button>

                {/* DASHED CONNECTOR LINE */}
                {idx < TABS.length - 1 && (
                  <div
                    className="flex-1 mx-2 h-[2px] border-b-2 border-dashed"
                    style={{ borderColor: isCompleted ? primaryColor : hexToRGBA(primaryColor, 0.2) }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* FORM CONTENT CONTAINER */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              {currentTab.num} {currentTab.label}
            </h2>
            <p className="text-xs text-gray-500">Fill in the details for this section of your public page.</p>
          </div>
          {pageData?.tabStatus?.[currentTab.id] && (
            <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Tab Saved
            </span>
          )}
        </div>

        {/* TAB 01: SCHOOL NAME & SLUG */}
        {currentTab.id === "schoolName" && (
          <div className="space-y-5">
            <div
              className="p-4 border rounded-lg space-y-2"
              style={{ backgroundColor: hexToRGBA(primaryColor, 0.05), borderColor: hexToRGBA(primaryColor, 0.15) }}
            >
              <label className="block text-sm font-bold text-gray-800">
                Custom Unique Public URL Slug <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 font-mono bg-white px-3 py-2 rounded border border-gray-200">
                  /school-profile/
                </span>
                <div className="relative flex-1">
                  <Input
                    value={slugInput}
                    onChange={(e) => setSlugInput(e.target.value)}
                    placeholder="my-school-name"
                    className="font-mono text-sm pr-10"
                  />
                  {slugChecking && (
                    <Loader2
                      className="w-4 h-4 animate-spin absolute right-3 top-3"
                      style={{ color: primaryColor }}
                    />
                  )}
                </div>
              </div>

              {/* Slug status message */}
              <div className="flex items-center gap-1.5 text-xs font-medium mt-1">
                {slugStatus.isAvailable ? (
                  <span className="text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {slugStatus.message} — Public link will be:{" "}
                    <code className="bg-emerald-100/70 px-1.5 py-0.5 rounded">
                      /school-profile/{slugStatus.sanitizedSlug || slugInput}
                    </code>
                  </span>
                ) : (
                  <span className="text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {slugStatus.message}
                  </span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">School Full Name</label>
                <Input
                  value={pageData?.schoolNameData?.name || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      schoolNameData: { ...pageData.schoolNameData, name: e.target.value },
                    })
                  }
                  placeholder="e.g. Adarsh Public Girls Higher Secondary School"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Tagline / Subtitle Address</label>
                <Input
                  value={pageData?.schoolNameData?.tagline || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      schoolNameData: { ...pageData.schoolNameData, tagline: e.target.value },
                    })
                  }
                  placeholder="e.g. Bisalpur - Bareilly road Mohammadpur bhaja pilibhit Uttar Pradesh"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">School Logo URL</label>
                <Input
                  value={pageData?.schoolNameData?.logo || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      schoolNameData: { ...pageData.schoolNameData, logo: e.target.value },
                    })
                  }
                  placeholder="https://example.com/logo.png"
                />
                {pageData?.schoolNameData?.logo && (
                  <img
                    src={pageData.schoolNameData.logo}
                    alt="Logo Preview"
                    className="h-12 w-12 object-contain mt-2 border rounded p-1 bg-gray-50"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Banner Image URL</label>
                <Input
                  value={pageData?.schoolNameData?.banner || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      schoolNameData: { ...pageData.schoolNameData, banner: e.target.value },
                    })
                  }
                  placeholder="https://example.com/banner.jpg"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 02: PRINCIPAL MESSAGE */}
        {currentTab.id === "principalMessage" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Principal Name</label>
                <Input
                  value={pageData?.principalMessageData?.name || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      principalMessageData: { ...pageData.principalMessageData, name: e.target.value },
                    })
                  }
                  placeholder="e.g. JK Pathak"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Designation Title</label>
                <Input
                  value={pageData?.principalMessageData?.designation || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      principalMessageData: {
                        ...pageData.principalMessageData,
                        designation: e.target.value,
                      },
                    })
                  }
                  placeholder="e.g. Principal / Managing Director"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Principal Photo URL</label>
              <Input
                value={pageData?.principalMessageData?.photo || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    principalMessageData: { ...pageData.principalMessageData, photo: e.target.value },
                  })
                }
                placeholder="https://example.com/principal.jpg"
              />
              {pageData?.principalMessageData?.photo && (
                <img
                  src={pageData.principalMessageData.photo}
                  alt="Principal"
                  className="h-20 w-20 object-cover mt-2 rounded-lg border shadow-sm"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Principal's Message</label>
              <Textarea
                rows={6}
                value={pageData?.principalMessageData?.message || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    principalMessageData: { ...pageData.principalMessageData, message: e.target.value },
                  })
                }
                placeholder="Dear Students, Parents, and Well-Wishers, It is my privilege and honor to welcome you to..."
              />
            </div>
          </div>
        )}

        {/* TAB 03: ABOUT OF SCHOOL */}
        {currentTab.id === "aboutSchool" && (
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">School Description / Narrative</label>
              <Textarea
                rows={5}
                value={pageData?.aboutSchoolData?.aboutText || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    aboutSchoolData: { ...pageData.aboutSchoolData, aboutText: e.target.value },
                  })
                }
                placeholder="Write detailed about school paragraph..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Featured Campus Image URL</label>
              <Input
                value={pageData?.aboutSchoolData?.featuredImage || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    aboutSchoolData: { ...pageData.aboutSchoolData, featuredImage: e.target.value },
                  })
                }
                placeholder="https://example.com/school-building.jpg"
              />
            </div>

            {/* 12 SPECS GRID matching IMAGE 2 */}
            <div className="pt-2">
              <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" style={{ color: primaryColor }} /> Key Overview Stats & Specs
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { key: "yearEstablished", label: "Establishment", ph: "e.g. 1995" },
                  { key: "classification", label: "Classification", ph: "e.g. Co-ed / Girls" },
                  { key: "avgClassStrength", label: "Average Class Strength", ph: "e.g. 50" },
                  { key: "category", label: "Category", ph: "e.g. Senior Secondary" },
                  { key: "minAge", label: "Minimum Age", ph: "e.g. 3" },
                  { key: "smartClassrooms", label: "Smart Classrooms", ph: "e.g. Yes / NA" },
                  { key: "affiliation", label: "Affiliation", ph: "e.g. State Board / CBSE" },
                  { key: "transportation", label: "Transportation", ph: "e.g. Yes" },
                  { key: "indoorSports", label: "Indoor Sports", ph: "e.g. Yes" },
                  { key: "acClasses", label: "AC Classes", ph: "e.g. NA / Yes" },
                  { key: "languageOfInstruction", label: "Language of Instruction", ph: "e.g. Hindi/English" },
                  { key: "outdoorSports", label: "Outdoor Sports", ph: "e.g. Yes" },
                ].map((spec) => (
                  <div key={spec.key} className="p-3 bg-gray-50 border rounded-lg">
                    <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1">
                      {spec.label}
                    </label>
                    <Input
                      size="sm"
                      value={pageData?.aboutSchoolData?.[spec.key] || ""}
                      onChange={(e) =>
                        setPageData({
                          ...pageData,
                          aboutSchoolData: {
                            ...pageData.aboutSchoolData,
                            [spec.key]: e.target.value,
                          },
                        })
                      }
                      placeholder={spec.ph}
                      className="bg-white text-xs h-8"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 04: FEATURES & FACILITIES */}
        {currentTab.id === "featuresFacilities" && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Facilities (comma separated tags)
              </label>
              <Input
                value={(pageData?.featuresFacilitiesData?.facilities || []).join(", ")}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    featuresFacilitiesData: {
                      ...pageData.featuresFacilitiesData,
                      facilities: e.target.value.split(",").map((s) => s.trim()),
                    },
                  })
                }
                placeholder="Library, Science Labs, Computer Lab, Auditorium, Medical Care"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Infrastructure Highlights (comma separated)
              </label>
              <Input
                value={(pageData?.featuresFacilitiesData?.infrastructure || []).join(", ")}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    featuresFacilitiesData: {
                      ...pageData.featuresFacilitiesData,
                      infrastructure: e.target.value.split(",").map((s) => s.trim()),
                    },
                  })
                }
                placeholder="Solar Powered, High Speed Wi-Fi, CCTV Monitored, Fire Safety"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Sports & Activities (comma separated)
              </label>
              <Input
                value={(pageData?.featuresFacilitiesData?.sports || []).join(", ")}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    featuresFacilitiesData: {
                      ...pageData.featuresFacilitiesData,
                      sports: e.target.value.split(",").map((s) => s.trim()),
                    },
                  })
                }
                placeholder="Basketball Court, Cricket Pitch, Swimming Pool, Table Tennis, Yoga"
              />
            </div>
          </div>
        )}

        {/* TAB 05: FEE STRUCTURE */}
        {currentTab.id === "feeStructure" && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Public Fee Overview / Notes
              </label>
              <Textarea
                rows={3}
                value={pageData?.feeStructureData?.description || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    feeStructureData: { ...pageData.feeStructureData, description: e.target.value },
                  })
                }
                placeholder="Note on fee structure, payment schedules, scholarship opportunities..."
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-gray-800">Fee Items Breakdown</label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const currentItems = pageData?.feeStructureData?.feeItems || [];
                    setPageData({
                      ...pageData,
                      feeStructureData: {
                        ...pageData.feeStructureData,
                        feeItems: [...currentItems, { classGrade: "", tuitionFee: "", admissionFee: "", otherFee: "" }],
                      },
                    });
                  }}
                  className="h-7 text-xs flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Fee Item
                </Button>
              </div>

              {(pageData?.feeStructureData?.feeItems || []).map((item, idx) => (
                <div key={idx} className="flex flex-wrap items-center gap-2 bg-gray-50 p-2.5 rounded-lg border">
                  <Input
                    placeholder="Class / Grade"
                    value={item.classGrade}
                    className="flex-1 h-8 text-xs bg-white min-w-[120px]"
                    onChange={(e) => {
                      const items = [...pageData.feeStructureData.feeItems];
                      items[idx].classGrade = e.target.value;
                      setPageData({
                        ...pageData,
                        feeStructureData: { ...pageData.feeStructureData, feeItems: items },
                      });
                    }}
                  />
                  <Input
                    placeholder="Tuition Fee"
                    value={item.tuitionFee}
                    className="flex-1 h-8 text-xs bg-white min-w-[100px]"
                    onChange={(e) => {
                      const items = [...pageData.feeStructureData.feeItems];
                      items[idx].tuitionFee = e.target.value;
                      setPageData({
                        ...pageData,
                        feeStructureData: { ...pageData.feeStructureData, feeItems: items },
                      });
                    }}
                  />
                  <Input
                    placeholder="Admission Fee"
                    value={item.admissionFee}
                    className="flex-1 h-8 text-xs bg-white min-w-[100px]"
                    onChange={(e) => {
                      const items = [...pageData.feeStructureData.feeItems];
                      items[idx].admissionFee = e.target.value;
                      setPageData({
                        ...pageData,
                        feeStructureData: { ...pageData.feeStructureData, feeItems: items },
                      });
                    }}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-red-500 hover:bg-red-50"
                    onClick={() => {
                      const items = pageData.feeStructureData.feeItems.filter((_, i) => i !== idx);
                      setPageData({
                        ...pageData,
                        feeStructureData: { ...pageData.feeStructureData, feeItems: items },
                      });
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 06: RESULT & TOPPER */}
        {currentTab.id === "resultTopper" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-800">Academic Toppers & Achievers</label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const toppers = pageData?.resultTopperData?.toppers || [];
                  setPageData({
                    ...pageData,
                    resultTopperData: {
                      ...pageData.resultTopperData,
                      toppers: [
                        ...toppers,
                        { name: "", photo: "", percentage: "", classGrade: "", year: "", description: "" },
                      ],
                    },
                  });
                }}
                className="h-7 text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Topper
              </Button>
            </div>

            {(pageData?.resultTopperData?.toppers || []).map((t, idx) => (
              <div key={idx} className="p-3 bg-gray-50 rounded-lg border space-y-2 relative">
                <button
                  type="button"
                  onClick={() => {
                    const toppers = pageData.resultTopperData.toppers.filter((_, i) => i !== idx);
                    setPageData({
                      ...pageData,
                      resultTopperData: { ...pageData.resultTopperData, toppers },
                    });
                  }}
                  className="absolute right-3 top-3 text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <Input
                    placeholder="Student Name"
                    value={t.name}
                    className="h-8 text-xs bg-white"
                    onChange={(e) => {
                      const toppers = [...pageData.resultTopperData.toppers];
                      toppers[idx].name = e.target.value;
                      setPageData({
                        ...pageData,
                        resultTopperData: { ...pageData.resultTopperData, toppers },
                      });
                    }}
                  />
                  <Input
                    placeholder="Percentage / Rank (e.g. 98.4%)"
                    value={t.percentage}
                    className="h-8 text-xs bg-white"
                    onChange={(e) => {
                      const toppers = [...pageData.resultTopperData.toppers];
                      toppers[idx].percentage = e.target.value;
                      setPageData({
                        ...pageData,
                        resultTopperData: { ...pageData.resultTopperData, toppers },
                      });
                    }}
                  />
                  <Input
                    placeholder="Class / Stream (e.g. Class 12th Science)"
                    value={t.classGrade}
                    className="h-8 text-xs bg-white"
                    onChange={(e) => {
                      const toppers = [...pageData.resultTopperData.toppers];
                      toppers[idx].classGrade = e.target.value;
                      setPageData({
                        ...pageData,
                        resultTopperData: { ...pageData.resultTopperData, toppers },
                      });
                    }}
                  />
                </div>
                <Input
                  placeholder="Photo URL"
                  value={t.photo}
                  className="h-8 text-xs bg-white"
                  onChange={(e) => {
                    const toppers = [...pageData.resultTopperData.toppers];
                    toppers[idx].photo = e.target.value;
                    setPageData({
                      ...pageData,
                      resultTopperData: { ...pageData.resultTopperData, toppers },
                    });
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 07: SOCIAL MEDIA */}
        {currentTab.id === "socialMedia" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: "facebook", label: "Facebook Page URL", ph: "https://facebook.com/yourschool" },
              { key: "twitter", label: "Twitter / X Profile URL", ph: "https://x.com/yourschool" },
              { key: "instagram", label: "Instagram URL", ph: "https://instagram.com/yourschool" },
              { key: "youtube", label: "YouTube Channel URL", ph: "https://youtube.com/@yourschool" },
              { key: "linkedin", label: "LinkedIn Company URL", ph: "https://linkedin.com/school/yourschool" },
              { key: "website", label: "Official Website URL", ph: "https://yourschool.edu.in" },
            ].map((soc) => (
              <div key={soc.key}>
                <label className="block text-xs font-semibold text-gray-700 mb-1">{soc.label}</label>
                <Input
                  value={pageData?.socialMediaData?.[soc.key] || ""}
                  onChange={(e) =>
                    setPageData({
                      ...pageData,
                      socialMediaData: {
                        ...pageData.socialMediaData,
                        [soc.key]: e.target.value,
                      },
                    })
                  }
                  placeholder={soc.ph}
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 08: GALLERY PAGE */}
        {currentTab.id === "galleryPage" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-800">School Photo Gallery</label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  const gallery = pageData?.galleryData || [];
                  setPageData({
                    ...pageData,
                    galleryData: [...gallery, { url: "", caption: "" }],
                  });
                }}
                className="h-7 text-xs flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Image
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {(pageData?.galleryData || []).map((img, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-lg border space-y-2 relative">
                  <button
                    type="button"
                    onClick={() => {
                      const gallery = pageData.galleryData.filter((_, i) => i !== idx);
                      setPageData({ ...pageData, galleryData: gallery });
                    }}
                    className="absolute right-2 top-2 text-red-500 hover:text-red-700 bg-white rounded-full p-1 border shadow-xs"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <Input
                    placeholder="Image URL"
                    value={img.url}
                    className="h-8 text-xs bg-white"
                    onChange={(e) => {
                      const gallery = [...pageData.galleryData];
                      gallery[idx].url = e.target.value;
                      setPageData({ ...pageData, galleryData: gallery });
                    }}
                  />
                  <Input
                    placeholder="Caption / Title"
                    value={img.caption}
                    className="h-8 text-xs bg-white"
                    onChange={(e) => {
                      const gallery = [...pageData.galleryData];
                      gallery[idx].caption = e.target.value;
                      setPageData({ ...pageData, galleryData: gallery });
                    }}
                  />
                  {img.url && (
                    <img src={img.url} alt="Gallery item" className="h-24 w-full object-cover rounded" />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 09: SEO PAGE */}
        {currentTab.id === "seoPage" && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Meta Title</label>
              <Input
                value={pageData?.seoData?.metaTitle || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    seoData: { ...pageData.seoData, metaTitle: e.target.value },
                  })
                }
                placeholder="e.g. Adarsh Public Girls Higher Secondary School - Official Website"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Meta Description</label>
              <Textarea
                rows={3}
                value={pageData?.seoData?.metaDescription || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    seoData: { ...pageData.seoData, metaDescription: e.target.value },
                  })
                }
                placeholder="A distinguished institution dedicated to providing quality education..."
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Meta Keywords</label>
              <Input
                value={pageData?.seoData?.metaKeywords || ""}
                onChange={(e) =>
                  setPageData({
                    ...pageData,
                    seoData: { ...pageData.seoData, metaKeywords: e.target.value },
                  })
                }
                placeholder="school, education, admissions, girls school, pilibhit, CBSE"
              />
            </div>
          </div>
        )}

        {/* BOTTOM SAVE BUTTON */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="text-xs text-gray-500">
            Step {activeTab + 1} of {TABS.length}
          </div>

          <Button
            onClick={() => handleSaveTab(currentTab.id)}
            disabled={saving || (currentTab.id === "schoolName" && !slugStatus.isAvailable)}
            onMouseEnter={() => setIsSaveHovered(true)}
            onMouseLeave={() => setIsSaveHovered(false)}
            className="text-white flex items-center gap-2 px-6 transition-all duration-200"
            style={{
              backgroundColor: isSaveHovered ? primaryHover : primaryColor,
            }}
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save & {activeTab < TABS.length - 1 ? "Next Tab" : "Finish"}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
