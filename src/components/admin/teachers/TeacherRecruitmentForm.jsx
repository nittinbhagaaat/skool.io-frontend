/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { TEACHER_PATH } from "@/utils/constants";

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
      navigate("/school/teachers");
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormState);
  };

  useEffect(() => {
    fetchTeacherData();
    fetchSalaries();
  }, []);

  if (!formData) return <LoadingComponent />;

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
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    {edit ? "Edit Teacher" : "Teacher Recruitment Form"}
                  </h1>
                  <p className="text-xs text-gray-500">
                    Fill in all the required information
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
              <User className="h-6 w-6 text-red-700" />
              <h2 className="text-xl font-bold text-gray-900">
                Personal Information
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                <Label htmlFor="name">
                  Teacher Name <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => updateFormField("name", e.target.value)}
                  placeholder="Enter teacher name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">
                  Password <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => updateFormField("password", e.target.value)}
                  placeholder="Enter password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">
                  Gender <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={formData.gender}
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

              <div className="space-y-2">
                <Label htmlFor="dob">
                  Date of Birth <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="dob"
                  type="date"
                  value={
                    edit && formData.dob
                      ? new Date(formData.dob).toISOString().split("T")[0]
                      : formData.dob || ""
                  }
                  onChange={(e) => updateFormField("dob", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select
                  value={formData.bloodGroup}
                  onValueChange={(value) =>
                    updateFormField("bloodGroup", value)
                  }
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

              <div className="space-y-2">
                <Label htmlFor="category">
                  Category <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={formData.category}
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

              <div className="space-y-2">
                <Label htmlFor="aadharNumber">Aadhaar Number</Label>
                <Input
                  id="aadharNumber"
                  value={formData.aadharNumber}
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
            <div className="mt-6 pt-6 border-t border-gray-200">
              <Label className="text-base font-semibold flex items-center gap-2 mb-4">
                <Camera className="h-5 w-5 text-red-700" />
                Teacher Photo
              </Label>
              <div className="flex items-start gap-4">
                <Input
                  id="teacherImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    updateFormField("teacherImage", e.target.files?.[0] || null)
                  }
                  className="hidden"
                />
                {!formData.teacherImage && (
                  <Label
                    htmlFor="teacherImage"
                    className="inline-flex items-center px-4 py-2 bg-red-700 text-white rounded-md hover:bg-red-800 cursor-pointer"
                  >
                    <Camera className="h-4 w-4 mr-2" />
                    Choose Image
                  </Label>
                )}
                {formData.teacherImage && (
                  <div className="relative">
                    <img
                      src={
                        typeof formData.teacherImage === "string"
                          ? `${TEACHER_PATH}/${formData.teacherImage}`
                          : URL.createObjectURL(formData.teacherImage)
                      }
                      alt="Teacher"
                      className="w-32 h-40 object-cover border-2 border-gray-200 rounded-lg"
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

          {/* Contact Information Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
              <Phone className="h-6 w-6 text-red-700" />
              <h2 className="text-xl font-bold text-gray-900">
                Contact Information
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email">
                  Email <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateFormField("email", e.target.value)}
                  placeholder="Enter email address"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    updateFormField("phone", e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter phone number"
                  maxLength={15}
                />
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
              <MapPin className="h-6 w-6 text-red-700" />
              <h2 className="text-xl font-bold text-gray-900">
                Address Information
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="street">Street Address</Label>
                <Input
                  id="street"
                  value={formData.address.street}
                  onChange={(e) =>
                    updateFormField("street", e.target.value, "address")
                  }
                  placeholder="Enter street address"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city">
                  City <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="city"
                  value={formData.address.city}
                  onChange={(e) =>
                    updateFormField("city", e.target.value, "address")
                  }
                  placeholder="Enter city"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="state">
                  State <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="state"
                  value={formData.address.state}
                  onChange={(e) =>
                    updateFormField("state", e.target.value, "address")
                  }
                  placeholder="Enter state"
                />
              </div>

              <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                <Label htmlFor="pincode">
                  Pincode <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="pincode"
                  value={formData.address.pincode}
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

          {/* Professional Information Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
              <GraduationCap className="h-6 w-6 text-red-700" />
              <h2 className="text-xl font-bold text-gray-900">
                Professional Information
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Label htmlFor="qualification">
                  Qualification <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="qualification"
                  value={formData.qualification}
                  onChange={(e) =>
                    updateFormField("qualification", e.target.value)
                  }
                  placeholder="Enter highest qualification (e.g., B.Ed, M.A)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">
                  Experience (Years) <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  max="50"
                  value={formData.experience}
                  onChange={(e) =>
                    updateFormField("experience", parseInt(e.target.value) || 0)
                  }
                  placeholder="Enter years of experience"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="salary">Salary Grade</Label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500 z-10 pointer-events-none" />
                  <Select
                    value={formData.salary?.toString() || ""}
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
                            key={salary._id}
                            value={salary.amount.toString()}
                          >
                            <div className="flex flex-col py-1">
                              <span className="font-semibold text-gray-900">
                                {salary.name}
                              </span>
                              <span className="text-xs text-gray-600">
                                {formatCurrency(salary.amount)} per month
                              </span>
                            </div>
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* ✅ UPDATED: Single Document Upload Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
              <FileText className="h-6 w-6 text-red-700" />
              <h2 className="text-xl font-bold text-gray-900">
                Document Upload
              </h2>
            </div>

            <div className="bg-linear-to-br from-red-50 to-red-50 p-6 rounded-lg border-2 border-red-200">
              <div className="space-y-4">
                <p className="text-sm text-gray-600 mb-4">
                  Upload one important document (Degree Certificate, ID Proof, etc.)
                </p>

                {/* Document Name Input */}
                <div className="space-y-2">
                  <Label htmlFor="documentName" className="text-sm font-semibold">
                    Document Name <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="documentName"
                    value={formData.document?.name || ""}
                    onChange={(e) => updateDocument("name", e.target.value)}
                    placeholder="e.g., Degree Certificate, ID Proof"
                    className="text-sm"
                  />
                </div>

                {/* Document File Upload */}
                <div className="space-y-2">
                  <Label htmlFor="documentFile" className="text-sm font-semibold">
                    Upload Document <span className="text-red-700">*</span>
                  </Label>
                  
                  {!formData.document?.file ? (
                    <div className="flex items-center gap-3">
                      <Input
                        id="documentFile"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={(e) =>
                          updateDocument("file", e.target.files?.[0] || null)
                        }
                        className="hidden"
                      />
                      <Label
                        htmlFor="documentFile"
                        className="inline-flex items-center px-4 py-2 bg-red-700 text-white rounded-md hover:bg-red-800 cursor-pointer transition-colors"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Choose File
                      </Label>
                      <span className="text-xs text-gray-500">
                        Supported: PDF, JPG, PNG (Max 5MB)
                      </span>
                    </div>
                  ) : (
                    <div className="bg-white p-4 rounded-lg border-2 border-blue-300 shadow-sm">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <File className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {typeof formData.document.file === "string"
                                ? formData.document.name || "Document"
                                : formData.document.file.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {typeof formData.document.file === "string"
                                ? "Existing document"
                                : `${(formData.document.file.size / 1024).toFixed(
                                    2
                                  )} KB`}
                            </p>
                          </div>
                        </div>
                        <Button
                          type="button"
                          onClick={removeDocument}
                          variant="ghost"
                          className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Existing Document Preview (for Edit mode) */}
                {edit &&
                  formData.document?.file &&
                  typeof formData.document.file === "string" && (
                    <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <p className="text-xs text-amber-800">
                        <strong>Note:</strong> Upload a new document to replace
                        the existing one, or leave it blank to keep the current
                        document.
                      </p>
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Submit Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-end">
              <Button
                type="button"
                onClick={handleReset}
                variant="outline"
                className="border-gray-300"
              >
                <Repeat2 className="h-4 w-4 mr-2" />
                Reset Form
              </Button>
              <Button
                type="submit"
                disabled={loading}
                className="bg-red-700 hover:bg-red-800"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    {edit ? "Updating..." : "Submitting..."}
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    {edit ? "Update Teacher" : "Submit Recruitment"}
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
