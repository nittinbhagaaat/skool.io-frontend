import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FileDropzone from "@/components/common/FileDropzone";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import {
  School,
  MapPin,
  Phone,
  Upload,
  FileText,
  Plus,
  X,
  Save,
  Image,
  File,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";
import superAdminService from "@/services/superadmin.service";

const INITIAL_FORM_STATE = {
  name: "",
  code: "",
  principalName: "",
  udiseCode: "",
  board: "",
  affiliationNumber: "",
  recognition: "",
  yearEstablished: "",
  username: "",
  password: "",
  address: {
    line1: "",
    line2: "",
    city: "",
    state: "",
    country: "India",
    postalCode: "",
  },
  contact: {
    landline: "",
    phone: "",
    email: "",
    website: "",
  },
  logo: null,
  banner: null,
  mediumOfInstruction: [],
  documents: [],
};

const BOARDS = ["CBSE", "ICSE", "State Board", "Other"];
const RECOGNITION_TYPES = ["Private", "Government", "Aided", "Unaided"];
const INSTRUCTION_MEDIUMS = ["English", "Hindi", "Urdu", "Regional Language"];

export default function AddSchoolPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  const handleInputChange = (field, value, section = null) => {
    if (section) {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleFileChange = (field, file) => {
    setFormData((prev) => ({
      ...prev,
      [field]: file,
    }));
  };

  const handleMediumChange = (medium, checked) => {
    setFormData((prev) => ({
      ...prev,
      mediumOfInstruction: checked
        ? [...prev.mediumOfInstruction, medium]
        : prev.mediumOfInstruction.filter((m) => m !== medium),
    }));
  };

  const addDocument = () => {
    if (formData.documents.length >= 3) {
      toast.error("Maximum 3 documents allowed");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      documents: [...prev.documents, { name: "", file: null }],
    }));
  };

  const updateDocument = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.map((doc, i) =>
        i === index ? { ...doc, [field]: value } : doc
      ),
    }));
  };

  const removeDocument = (index) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  const handleClearForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.code.trim() ||
      !formData.udiseCode.trim() ||
      !formData.principalName.trim() ||
      !formData.board ||
      !formData.username.trim() ||
      !formData.password ||
      !formData.address.line1.trim() ||
      !formData.address.city.trim() ||
      !formData.address.state.trim() ||
      !formData.address.postalCode.trim() ||
      !formData.contact.phone.trim() ||
      !formData.contact.email.trim()
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const submitData = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key === "address" || key === "contact") {
          submitData.append(key, JSON.stringify(formData[key]));
        } else if (key === "mediumOfInstruction") {
          formData[key].forEach((medium) => {
            submitData.append("mediumOfInstruction", medium);
          });
        } else if (key === "logo" || key === "banner") {
          if (formData[key]) {
            submitData.append(key, formData[key]);
          }
        } else if (key === "documents") {
          formData[key].forEach((doc) => {
            if (doc.file) {
              submitData.append("documents", doc.file);
              submitData.append("documentNames", doc.name || doc.file.name);
            }
          });
        } else if (
          formData[key] !== undefined &&
          formData[key] !== null &&
          formData[key] !== ""
        ) {
          submitData.append(key, formData[key]);
        }
      });

      const res = await superAdminService.createSchool(submitData);
      if (res?.success) {
        toast.success(res.message || "School created successfully");
        handleClearForm();
        navigate("/admin");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to create school. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const calculateProgress = () => {
    const requiredFields = [
      formData.name,
      formData.code,
      formData.udiseCode,
      formData.principalName,
      formData.board,
      formData.username,
      formData.password,
      formData.address.line1,
      formData.address.city,
      formData.address.state,
      formData.address.postalCode,
      formData.contact.phone,
      formData.contact.email,
    ];
    const completed = requiredFields.filter(
      (field) => field && field.toString().trim()
    ).length;
    return Math.round((completed / requiredFields.length) * 100);
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="max-w-5xl w-full mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-red-50">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-700 rounded-lg">
                <School className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Add New School
                </h1>
                <p className="text-gray-600 text-sm">
                  Create a new educational institution profile
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50"
              onClick={() => navigate("/admin")}
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">
              Form Completion
            </span>
            <span className="text-sm text-gray-600">{calculateProgress()}%</span>
          </div>
          <Progress value={calculateProgress()} className="h-2 bg-gray-100" />
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1">
          <div className="flex-1 px-6 py-6 space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <School className="h-5 w-5 text-red-700" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Basic Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-gray-700 font-medium">
                    School Name <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter school name"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="code" className="text-gray-700 font-medium">
                    School Code <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) => handleInputChange("code", e.target.value)}
                    placeholder="Enter school code"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="udiseCode" className="text-gray-700 font-medium">
                    UDISE Code <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="udiseCode"
                    value={formData.udiseCode}
                    onChange={(e) => handleInputChange("udiseCode", e.target.value)}
                    placeholder="Enter UDISE code"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="yearEstablished" className="text-gray-700 font-medium">
                    Year Established
                  </Label>
                  <Input
                    id="yearEstablished"
                    type="number"
                    value={formData.yearEstablished}
                    onChange={(e) =>
                      handleInputChange("yearEstablished", e.target.value)
                    }
                    placeholder="Enter establishment year"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="principalName" className="text-gray-700 font-medium">
                    Principal Name <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="principalName"
                    value={formData.principalName}
                    onChange={(e) => handleInputChange("principalName", e.target.value)}
                    placeholder="Enter principal name"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="board" className="text-gray-700 font-medium">
                    Board <span className="text-red-700">*</span>
                  </Label>
                  <Select
                    value={formData.board}
                    onValueChange={(value) => handleInputChange("board", value)}
                  >
                    <SelectTrigger className="border-gray-200 focus:border-red-700 focus:ring-red-700">
                      <SelectValue placeholder="Select board" />
                    </SelectTrigger>
                    <SelectContent>
                      {BOARDS.map((board) => (
                        <SelectItem key={board} value={board}>
                          {board}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="recognition" className="text-gray-700 font-medium">
                    Recognition Type
                  </Label>
                  <Select
                    value={formData.recognition}
                    onValueChange={(value) => handleInputChange("recognition", value)}
                  >
                    <SelectTrigger className="border-gray-200 focus:border-red-700 focus:ring-red-700">
                      <SelectValue placeholder="Select recognition type" />
                    </SelectTrigger>
                    <SelectContent>
                      {RECOGNITION_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="affiliationNumber"
                    className="text-gray-700 font-medium"
                  >
                    Affiliation Number
                  </Label>
                  <Input
                    id="affiliationNumber"
                    value={formData.affiliationNumber}
                    onChange={(e) =>
                      handleInputChange("affiliationNumber", e.target.value)
                    }
                    placeholder="Enter affiliation number"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="username" className="text-gray-700 font-medium">
                    Username <span className="text-red-700">*</span>
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                      id="username"
                      value={formData.username}
                      onChange={(e) => handleInputChange("username", e.target.value)}
                      placeholder="Enter username"
                      className="border-gray-200 focus:border-red-700 focus:ring-red-700 pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-gray-700 font-medium">
                    Password <span className="text-red-700">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      placeholder="Enter password"
                      className="border-gray-200 focus:border-red-700 focus:ring-red-700 pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-gray-500 hover:text-gray-700"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Address Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-red-700" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Address Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="line1" className="text-gray-700 font-medium">
                    Address Line 1 <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="line1"
                    value={formData.address.line1}
                    onChange={(e) =>
                      handleInputChange("line1", e.target.value, "address")
                    }
                    placeholder="Street address, building name"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="line2" className="text-gray-700 font-medium">
                    Address Line 2
                  </Label>
                  <Input
                    id="line2"
                    value={formData.address.line2}
                    onChange={(e) =>
                      handleInputChange("line2", e.target.value, "address")
                    }
                    placeholder="Area, locality"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city" className="text-gray-700 font-medium">
                    City <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="city"
                    value={formData.address.city}
                    onChange={(e) =>
                      handleInputChange("city", e.target.value, "address")
                    }
                    placeholder="Enter city"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="state" className="text-gray-700 font-medium">
                    State <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="state"
                    value={formData.address.state}
                    onChange={(e) =>
                      handleInputChange("state", e.target.value, "address")
                    }
                    placeholder="Enter state"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="country" className="text-gray-700 font-medium">
                    Country
                  </Label>
                  <Input
                    id="country"
                    value={formData.address.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value, "address")
                    }
                    placeholder="Enter country"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="postalCode" className="text-gray-700 font-medium">
                    Postal Code <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="postalCode"
                    value={formData.address.postalCode}
                    onChange={(e) =>
                      handleInputChange("postalCode", e.target.value, "address")
                    }
                    placeholder="Enter postal code"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Contact Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="h-5 w-5 text-red-700" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="landline" className="text-gray-700 font-medium">
                    Landline Number
                  </Label>
                  <Input
                    id="landline"
                    value={formData.contact.landline}
                    onChange={(e) =>
                      handleInputChange("landline", e.target.value, "contact")
                    }
                    placeholder="Enter landline number"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-gray-700 font-medium">
                    Mobile Number <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="phone"
                    value={formData.contact.phone}
                    onChange={(e) =>
                      handleInputChange("phone", e.target.value, "contact")
                    }
                    placeholder="Enter mobile number"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700 font-medium">
                    Email Address <span className="text-red-700">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.contact.email}
                    onChange={(e) =>
                      handleInputChange("email", e.target.value, "contact")
                    }
                    placeholder="Enter email address"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="website" className="text-gray-700 font-medium">
                    Website URL
                  </Label>
                  <Input
                    id="website"
                    type="url"
                    value={formData.contact.website}
                    onChange={(e) =>
                      handleInputChange("website", e.target.value, "contact")
                    }
                    placeholder="https://www.example.com"
                    className="border-gray-200 focus:border-red-700 focus:ring-red-700"
                  />
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Medium of Instruction */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="h-5 w-5 text-red-700" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Medium of Instruction
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {INSTRUCTION_MEDIUMS.map((medium) => (
                  <div key={medium} className="flex items-center space-x-2">
                    <Checkbox
                      id={medium}
                      checked={formData.mediumOfInstruction.includes(medium)}
                      onCheckedChange={(checked) =>
                        handleMediumChange(medium, checked)
                      }
                      className="border-gray-200 data-[state=checked]:bg-red-700 data-[state=checked]:border-red-700"
                    />
                    <Label
                      htmlFor={medium}
                      className="text-sm font-medium text-gray-700 cursor-pointer"
                    >
                      {medium}
                    </Label>
                  </div>
                ))}
              </div>

              {formData.mediumOfInstruction.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {formData.mediumOfInstruction.map((medium) => (
                    <Badge
                      key={medium}
                      className="bg-red-700 hover:bg-red-800 text-white"
                    >
                      {medium}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <Separator className="my-6" />

            {/* Media & Documents */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Upload className="h-5 w-5 text-red-700" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Media & Documents
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Logo Upload */}
                <div className="space-y-2">
                  <Label htmlFor="logo" className="text-gray-700 font-medium">
                    School Logo
                  </Label>
                  <div className="space-y-2">
                    <FileDropzone
                      id="logo"
                      accept="image/*"
                      compact
                      title="Drag & drop school logo, or click to browse"
                      subtitle="Supported: PNG, JPG, SVG, WEBP"
                      onFileSelect={(file) => handleFileChange("logo", file)}
                    />
                    {formData.logo && (
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                        <div className="flex items-center gap-2 min-w-0">
                          <Image className="h-4 w-4 text-gray-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 truncate">
                            {formData.logo.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-gray-500">
                            {formatFileSize(formData.logo.size)}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => handleFileChange("logo", null)}
                            className="h-6 w-6 text-red-600 hover:text-red-800 hover:bg-red-50"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Banner Upload */}
                <div className="space-y-2">
                  <Label htmlFor="banner" className="text-gray-700 font-medium">
                    School Banner
                  </Label>
                  <div className="space-y-2">
                    <FileDropzone
                      id="banner"
                      accept="image/*"
                      compact
                      title="Drag & drop school banner, or click to browse"
                      subtitle="Supported: PNG, JPG, WEBP"
                      onFileSelect={(file) => handleFileChange("banner", file)}
                    />
                    {formData.banner && (
                      <div className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                        <div className="flex items-center gap-2 min-w-0">
                          <Image className="h-4 w-4 text-gray-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 truncate">
                            {formData.banner.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-xs text-gray-500">
                            {formatFileSize(formData.banner.size)}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => handleFileChange("banner", null)}
                            className="h-6 w-6 text-red-600 hover:text-red-800 hover:bg-red-50"
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Documents Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-medium text-gray-900">
                    Documents
                  </h4>
                  <Button
                    type="button"
                    onClick={addDocument}
                    disabled={formData.documents.length >= 3}
                    variant="outline"
                    size="sm"
                    className="border-red-700 text-red-700 hover:bg-red-700 hover:text-white"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Document
                  </Button>
                </div>

                <div className="space-y-3">
                  {formData.documents.length > 0 ? (
                    formData.documents.map((document, index) => (
                      <div
                        key={index}
                        className="flex gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50"
                      >
                        <FileText className="h-5 w-5 text-gray-500 mt-1 flex-shrink-0" />
                        <div className="flex-1 space-y-2">
                          <Input
                            value={document.name}
                            onChange={(e) =>
                              updateDocument(index, "name", e.target.value)
                            }
                            placeholder="Document name"
                            className="border-gray-200 focus:border-red-700 focus:ring-red-700 bg-white"
                          />
                          <div className="space-y-2">
                            <FileDropzone
                              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                              compact
                              title="Drag & drop document here, or click to browse"
                              subtitle="Supported: PDF, DOC, DOCX, JPG, PNG"
                              onFileSelect={(file) =>
                                updateDocument(index, "file", file)
                              }
                            />
                            {document.file && (
                              <div className="flex items-center justify-between p-2 bg-white rounded-md border">
                                <div className="flex items-center gap-2 min-w-0">
                                  <File className="h-4 w-4 text-gray-500 flex-shrink-0" />
                                  <span className="text-sm text-gray-700 truncate">
                                    {document.file.name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <span className="text-xs text-gray-500">
                                    {formatFileSize(document.file.size)}
                                  </span>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => updateDocument(index, "file", null)}
                                    className="h-6 w-6 text-red-600 hover:text-red-800 hover:bg-red-50"
                                  >
                                    <X className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                        <Button
                          type="button"
                          onClick={() => removeDocument(index)}
                          variant="ghost"
                          size="icon"
                          className="text-red-600 hover:text-red-800 hover:bg-red-50 flex-shrink-0"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500 italic">
                      No documents added yet
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex flex-col sm:flex-row justify-between gap-3 w-full">
              <Button
                type="button"
                variant="outline"
                onClick={handleClearForm}
                disabled={loading}
                className="border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset Form
              </Button>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/admin")}
                  disabled={loading}
                  className="border-gray-300 text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-red-700 hover:bg-red-800 text-white flex-1 sm:flex-none"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Create School
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
