/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FileDropzone from "@/components/common/FileDropzone";
import MultiStepForm from "@/components/common/MultiStepForm";
import { styles } from "@/theme";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  User,
  FileText,
  Trash2,
  Save,
  Camera,
  X,
  Repeat2,
  File,
  Phone,
  MapPin,
  GraduationCap,
  ArrowLeft,
  IndianRupee,
  Upload,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import createFormDataTeacher from "./fns/createFormDataTeacher";
import {
  getTeacher,
  registerTeacher,
  updateTeacher,
} from "@/services/teacher.service";
import createFormDataTeacherEdit from "./fns/createFormDataTeacherEdit";
import { getAllSalaries } from "@/services/salary.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import { TEACHER_PATH, getImageUrl } from "@/utils/constants";
import HRRecruitmentHeader from "../hr/HRRecruitmentHeader";

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const CATEGORIES = ["General", "OBC", "SC", "ST", "Other"];
const GENDERS = ["Male", "Female", "Other"];

// ✅ Updated Initial form state - Single document
const initialFormState = {
  name: "",
  email: "",
  phone: "",
  gender: "",
  dob: "",
  qualification: "",
  experience: 0,
  password: "",
  username: "",
  joiningDate: new Date().toISOString().slice(0, 10),
  status: "Active",
  category: "General",
  aadharNumber: "",
  bloodGroup: "",
  salary: "",
  teacherImage: null,
  address: {
    street: "",
    city: "",
    state: "",
    pincode: "",
  },
  document: { name: "", file: null }, // ✅ Changed to single document
};

export function TeacherRecruitmentForm({ edit = false, teacherId = null }) {
  const [formData, setFormData] = useState(
    edit ? null : { ...initialFormState }
  );
  const [loading, setLoading] = useState(false);
  const [salaries, setSalaries] = useState([]);
  const [loadingSalaries, setLoadingSalaries] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const fetchSalaries = async () => {
    setLoadingSalaries(true);
    try {
      const salaries = await getAllSalaries();
      if (salaries) {
        setSalaries(salaries || []);
      }
    } catch (error) {
      console.error("Error fetching salaries:", error);
      setSalaries([]);
    } finally {
      setLoadingSalaries(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const fetchTeacherData = async () => {
    if (edit && teacherId) {
      setLoading(true);
      try {
        const teacherData = await getTeacher(teacherId);
        // ✅ Ensure document is an object
        if (!teacherData.document) {
          teacherData.document = { name: "", file: null };
        }
        setFormData({ ...teacherData });
      } catch (error) {
        console.error("Error fetching teacher data:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const updateFormField = (field, value, section = null) => {
    setFormData((prev) => {
      if (section) {
        return {
          ...prev,
          [section]: {
            ...prev[section],
            [field]: value,
          },
        };
      }
      return {
        ...prev,
        [field]: value,
      };
    });
  };

  // ✅ Updated: Handle single document
  const updateDocument = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      document: {
        ...prev.document,
        [key]: value,
      },
    }));
  };

  // ✅ Updated: Remove document
  const removeDocument = () => {
    setFormData((prev) => ({
      ...prev,
      document: { name: "", file: null },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (edit) {
        const fd = createFormDataTeacherEdit(formData);
        await updateTeacher(formData._id, fd);
      } else {
        const fd = createFormDataTeacher(formData);
        await registerTeacher(fd);
      }
      setFormData(initialFormState);
      navigate("/school/user-management/teachers");
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
    setCurrentStep(0);
  };

  useEffect(() => {
    fetchTeacherData();
    fetchSalaries();
  }, []);

  if (!formData) return <LoadingComponent />;

  const teacherSteps = [
    {
      id: "personal",
      title: "Personal Information & Photo",
      shortTitle: "Personal Info",
      icon: User,
      description: "Identity details & profile photograph",
      validate: () => {
        if (!formData?.name?.trim()) return "Teacher Name is required.";
        if (!edit && !formData?.password?.trim())
          return "Password is required for new teachers.";
        if (!formData?.gender) return "Please select a gender.";
        if (!formData?.dob) return "Date of Birth is required.";
        return true;
      },
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">
                Teacher Name <span className="text-red-700">*</span>
              </Label>
              <Input
                id="name"
                value={formData?.name}
                onChange={(e) => updateFormField("name", e.target.value)}
                placeholder="Enter teacher name"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">
                Password {!edit && <span className="text-red-700">*</span>}
              </Label>
              <Input
                id="password"
                type="password"
                value={formData?.password}
                onChange={(e) => updateFormField("password", e.target.value)}
                placeholder={
                  edit ? "Leave blank to keep existing" : "Enter password"
                }
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="gender">
                Gender <span className="text-red-700">*</span>
              </Label>
              <Select
                value={formData?.gender}
                onValueChange={(value) => updateFormField("gender", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
                <SelectContent>
                  {GENDERS.map((gender) => (
                    <SelectItem key={gender} value={gender}>
                      {gender}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dob">
                Date of Birth <span className="text-red-700">*</span>
              </Label>
              <Input
                id="dob"
                type="date"
                value={
                  edit && formData?.dob
                    ? new Date(formData?.dob).toISOString().split("T")[0]
                    : formData?.dob || ""
                }
                onChange={(e) => updateFormField("dob", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="bloodGroup">Blood Group</Label>
              <Select
                value={formData?.bloodGroup}
                onValueChange={(value) => updateFormField("bloodGroup", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Blood Group" />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((bg) => (
                    <SelectItem key={bg} value={bg}>
                      {bg}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="category">Category</Label>
              <Select
                value={formData?.category}
                onValueChange={(value) => updateFormField("category", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="aadharNumber">Aadhaar Number</Label>
              <Input
                id="aadharNumber"
                value={formData?.aadharNumber}
                onChange={(e) =>
                  updateFormField(
                    "aadharNumber",
                    e.target.value.replace(/\D/g, "")
                  )
                }
                placeholder="Enter Aadhaar number"
                maxLength={12}
              />
            </div>
          </div>

          {/* Teacher Photo */}
          <div className="pt-4 border-t border-gray-200">
            <Label className="text-sm font-semibold flex items-center gap-2 mb-3">
              <Camera className="h-4 w-4 text-red-700" />
              Teacher Photo
            </Label>
            <div className="flex items-start gap-4">
              {!formData.teacherImage && (
                <div className="w-full max-w-sm">
                  <FileDropzone
                    id="teacherImage"
                    accept="image/*"
                    compact
                    icon={Camera}
                    title="Drag & drop teacher photo here, or click to browse"
                    subtitle="Supported: JPG, PNG, WEBP"
                    onFileSelect={(file) =>
                      updateFormField("teacherImage", file)
                    }
                  />
                </div>
              )}
              {formData.teacherImage && (
                <div className="relative">
                  <img
                    src={
                      typeof formData?.teacherImage === "string"
                        ? getImageUrl(formData?.teacherImage, TEACHER_PATH)
                        : URL.createObjectURL(formData?.teacherImage)
                    }
                    alt="Teacher"
                    className="w-28 h-32 object-cover border-2 border-gray-200 rounded-lg"
                  />
                  <Button
                    type="button"
                    onClick={() => updateFormField("teacherImage", null)}
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-600 hover:bg-red-700 rounded-full"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "contact-address",
      title: "Contact & Address Details",
      shortTitle: "Contact & Address",
      icon: Phone,
      description: "Phone, email & residential address",
      validate: () => {
        if (!formData?.email?.trim()) return "Email address is required.";
        if (!formData?.phone?.trim()) return "Phone number is required.";
        return true;
      },
      content: (
        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">
              <Phone className="h-4 w-4 text-red-700" />
              Contact Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">
                  Email <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData?.email}
                  onChange={(e) => updateFormField("email", e.target.value)}
                  placeholder="Enter email address"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">
                  Phone <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="phone"
                  value={formData?.phone}
                  onChange={(e) =>
                    updateFormField("phone", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter phone number"
                  maxLength={15}
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">
              <MapPin className="h-4 w-4 text-red-700" />
              Address Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="street">Street Address</Label>
                <Input
                  id="street"
                  value={formData?.address?.street}
                  onChange={(e) =>
                    updateFormField("street", e.target.value, "address")
                  }
                  placeholder="Enter street address"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  value={formData?.address?.city}
                  onChange={(e) =>
                    updateFormField("city", e.target.value, "address")
                  }
                  placeholder="Enter city"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  value={formData?.address?.state}
                  onChange={(e) =>
                    updateFormField("state", e.target.value, "address")
                  }
                  placeholder="Enter state"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="pincode">Pincode</Label>
                <Input
                  id="pincode"
                  value={formData?.address?.pincode}
                  onChange={(e) =>
                    updateFormField(
                      "pincode",
                      e.target.value.replace(/\D/g, ""),
                      "address"
                    )
                  }
                  placeholder="Enter pincode"
                  maxLength={10}
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "professional",
      title: "Professional & Salary Grade",
      shortTitle: "Professional",
      icon: GraduationCap,
      description: "Qualification, experience & pay scale",
      validate: () => {
        if (!formData?.qualification?.trim())
          return "Qualification is required.";
        return true;
      },
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="space-y-1.5">
            <Label htmlFor="qualification">
              Qualification <span className="text-red-700">*</span>
            </Label>
            <Input
              id="qualification"
              value={formData?.qualification}
              onChange={(e) =>
                updateFormField("qualification", e.target.value)
              }
              placeholder="Enter highest qualification (e.g., B.Ed, M.A)"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="experience">Experience (Years)</Label>
            <Input
              id="experience"
              type="number"
              min="0"
              max="50"
              value={formData?.experience}
              onChange={(e) =>
                updateFormField("experience", parseInt(e.target.value) || 0)
              }
              placeholder="Enter years of experience"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="salary">Salary Grade</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 z-10 pointer-events-none" />
              <Select
                value={formData?.salary?.toString() || ""}
                onValueChange={(value) =>
                  updateFormField("salary", parseInt(value))
                }
                disabled={loadingSalaries}
              >
                <SelectTrigger className="pl-10">
                  <SelectValue
                    placeholder={
                      loadingSalaries
                        ? "Loading salaries..."
                        : "Select salary grade"
                    }
                  />
                </SelectTrigger>
                <SelectContent className="max-h-60">
                  {loadingSalaries ? (
                    <div className="p-4 text-sm text-gray-500 text-center">
                      Loading...
                    </div>
                  ) : salaries.length === 0 ? (
                    <div className="p-4 text-sm text-gray-500 text-center">
                      No salary grades available
                    </div>
                  ) : (
                    salaries.map((salary) => (
                      <SelectItem
                        key={salary?._id}
                        value={salary?.amount.toString()}
                      >
                        <div className="flex flex-col py-1">
                          <span className="font-semibold text-gray-900">
                            {salary?.name}
                          </span>
                          <span className="text-xs text-gray-600">
                            {formatCurrency(salary?.amount)} per month
                          </span>
                        </div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-3 p-4 rounded-lg bg-gray-50 border border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="joiningDate">Joining Date</Label>
              <Input
                id="joiningDate"
                type="date"
                value={
                  edit && formData?.joiningDate
                    ? new Date(formData?.joiningDate).toISOString().split("T")[0]
                    : formData?.joiningDate || ""
                }
                onChange={(e) => updateFormField("joiningDate", e.target.value)}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="status">Employment Status</Label>
              <Select
                value={formData?.status || "Active"}
                onValueChange={(value) => updateFormField("status", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "documents",
      title: "Document Upload & Review",
      shortTitle: "Documents",
      icon: FileText,
      description: "Supporting certificate & summary review",
      content: (
        <div className="space-y-4">
          <div className="bg-red-50/70 p-4 rounded-lg border border-red-200 space-y-3">
            <p className="text-xs sm:text-sm text-gray-600">
              Upload one important document (Degree Certificate, ID Proof, etc.)
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="space-y-1.5">
                <Label htmlFor="documentName" className="text-sm font-semibold">
                  Document Name
                </Label>
                <Input
                  id="documentName"
                  value={formData?.document?.name || ""}
                  onChange={(e) => updateDocument("name", e.target.value)}
                  placeholder="e.g., Degree Certificate, ID Proof"
                  className="text-sm bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="documentFile" className="text-sm font-semibold">
                  Upload Document
                </Label>
                {!formData?.document?.file ? (
                  <FileDropzone
                    id="documentFile"
                    accept=".pdf,.jpg,.jpeg,.png"
                    maxSizeMB={5}
                    compact
                    title="Drag & drop document here, or click to browse"
                    subtitle="Supported: PDF, JPG, PNG (Max 5MB)"
                    onFileSelect={(file) => updateDocument("file", file)}
                  />
                ) : (
                  <div className="bg-white p-3 rounded-lg border border-blue-300 shadow-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                          <File className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {typeof formData?.document?.file === "string"
                              ? formData?.document?.name || "Document"
                              : formData?.document?.file?.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {typeof formData?.document?.file === "string"
                              ? "Existing document"
                              : `${(formData?.document?.file?.size / 1024).toFixed(2)} KB`}
                          </p>
                        </div>
                      </div>
                      <Button
                        type="button"
                        onClick={removeDocument}
                        variant="ghost"
                        className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50 shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {edit &&
              formData?.document?.file &&
              typeof formData?.document?.file === "string" && (
                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-xs text-amber-800">
                    <strong>Note:</strong> Upload a new document to replace the
                    existing one, or leave it blank to keep the current document.
                  </p>
                </div>
              )}
          </div>

          {/* Compact Review Summary */}
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
              Recruitment Summary
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-xs text-gray-500 block">Name</span>
                <span className="font-medium text-gray-900 truncate block">
                  {formData?.name || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Email</span>
                <span className="font-medium text-gray-900 truncate block">
                  {formData?.email || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Qualification</span>
                <span className="font-medium text-gray-900 truncate block">
                  {formData?.qualification || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Salary Grade</span>
                <span className="font-medium text-gray-900 truncate block">
                  {formData?.salary ? formatCurrency(formData.salary) : "—"}
                </span>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <HRRecruitmentHeader />

        {/* Multi-Step Recruitment Wizard */}
        <MultiStepForm
          steps={teacherSteps}
          currentStep={currentStep}
          onStepChange={setCurrentStep}
          onSubmit={handleSubmit}
          onReset={edit ? undefined : handleReset}
          isSubmitting={loading}
          submitLabel={edit ? "Update Teacher" : "Submit Recruitment"}
          submittingLabel={edit ? "Updating..." : "Submitting..."}
          allowFreeNavigation={edit}
        />
      </div>
    </div>
  );
}
