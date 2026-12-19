import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FileDropzone from "@/components/common/FileDropzone";
import CommonHeader from "@/components/common/CommonHeader";
import MultiStepForm from "@/components/common/MultiStepForm";
import { styles } from "@/theme";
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
  const [currentStep, setCurrentStep] = useState(0);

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
    setCurrentStep(0);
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

  const schoolSteps = [
    {
      id: "basic-credentials",
      title: "School Identity & Account",
      shortTitle: "Identity & Login",
      icon: School,
      description: "School registration, board & admin credentials",
      validate: () => {
        if (!formData.name.trim()) return "School Name is required.";
        if (!formData.code.trim()) return "School Code is required.";
        if (!formData.udiseCode.trim()) return "UDISE Code is required.";
        if (!formData.principalName.trim()) return "Principal Name is required.";
        if (!formData.board) return "Please select a Board.";
        if (!formData.username.trim()) return "Username is required.";
        if (!formData.password) return "Password is required.";
        return true;
      },
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
            <Label htmlFor="principalName" className="text-gray-700 font-medium">
              Principal Name <span className="text-red-700">*</span>
            </Label>
            <Input
              id="principalName"
              value={formData.principalName}
              onChange={(e) =>
                handleInputChange("principalName", e.target.value)
              }
              placeholder="Enter principal name"
              className="border-gray-200 focus:border-red-700 focus:ring-red-700"
            />
          </div>

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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
      ),
    },
    {
      id: "address",
      title: "School Address",
      shortTitle: "Address",
      icon: MapPin,
      description: "Campus street location, city, state & PIN",
      validate: () => {
        if (!formData.address.line1.trim())
          return "Address Line 1 is required.";
        if (!formData.address.city.trim()) return "City is required.";
        if (!formData.address.state.trim()) return "State is required.";
        if (!formData.address.postalCode.trim())
          return "Postal Code is required.";
        return true;
      },
      content: (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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

          <div className="space-y-1.5">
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
      ),
    },
    {
      id: "contact-medium",
      title: "Contact & Medium of Instruction",
      shortTitle: "Contact & Medium",
      icon: Phone,
      description: "Phone, official email, website & teaching medium",
      validate: () => {
        if (!formData.contact.phone.trim())
          return "Mobile Number is required.";
        if (!formData.contact.email.trim())
          return "Email Address is required.";
        return true;
      },
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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

            <div className="space-y-1.5">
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

          <Separator />

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-red-700" />
              Medium of Instruction
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
              <div className="flex flex-wrap gap-2 pt-1">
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
        </div>
      ),
    },
    {
      id: "media-documents",
      title: "Logo, Banner & Documents",
      shortTitle: "Media & Docs",
      icon: Upload,
      description: "School branding assets and up to 3 documents",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Logo Upload */}
            <div className="space-y-1.5">
              <Label htmlFor="logo" className="text-gray-700 font-medium">
                School Logo
              </Label>
              <FileDropzone
                id="logo"
                accept="image/*"
                compact
                title="Drag & drop school logo, or click to browse"
                subtitle="Supported: PNG, JPG, SVG, WEBP"
                onFileSelect={(file) => handleFileChange("logo", file)}
              />
              {formData.logo && (
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-md border">
                  <div className="flex items-center gap-2 min-w-0">
                    <Image className="h-4 w-4 text-gray-500 flex-shrink-0" />
                    <span className="text-xs text-gray-700 truncate">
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

            {/* Banner Upload */}
            <div className="space-y-1.5">
              <Label htmlFor="banner" className="text-gray-700 font-medium">
                School Banner
              </Label>
              <FileDropzone
                id="banner"
                accept="image/*"
                compact
                title="Drag & drop school banner, or click to browse"
                subtitle="Supported: PNG, JPG, WEBP"
                onFileSelect={(file) => handleFileChange("banner", file)}
              />
              {formData.banner && (
                <div className="flex items-center justify-between p-2 bg-gray-50 rounded-md border">
                  <div className="flex items-center gap-2 min-w-0">
                    <Image className="h-4 w-4 text-gray-500 flex-shrink-0" />
                    <span className="text-xs text-gray-700 truncate">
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

          {/* Documents Section */}
          <div className="space-y-3 pt-2 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-semibold text-gray-900">
                Supporting Documents ({formData.documents.length}/3)
              </h4>
              <Button
                type="button"
                onClick={addDocument}
                disabled={formData.documents.length >= 3}
                variant="outline"
                size="sm"
                className="border-red-700 text-red-700 hover:bg-red-700 hover:text-white"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Add Document
              </Button>
            </div>

            {formData.documents.length > 0 ? (
              <div className="space-y-2.5">
                {formData.documents.map((document, index) => (
                  <div
                    key={index}
                    className="flex gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50 items-start"
                  >
                    <FileText className="h-4 w-4 text-gray-500 mt-2 shrink-0" />
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
                      <Input
                        value={document.name}
                        onChange={(e) =>
                          updateDocument(index, "name", e.target.value)
                        }
                        placeholder="Document name"
                        className="border-gray-200 focus:border-red-700 focus:ring-red-700 bg-white"
                      />
                      <div>
                        <FileDropzone
                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                          compact
                          title="Drag & drop document, or browse"
                          subtitle="PDF, DOC, JPG, PNG"
                          onFileSelect={(file) =>
                            updateDocument(index, "file", file)
                          }
                        />
                        {document.file && (
                          <p className="text-xs text-gray-600 mt-1 truncate">
                            {document.file.name} ({formatFileSize(document.file.size)})
                          </p>
                        )}
                      </div>
                    </div>
                    <Button
                      type="button"
                      onClick={() => removeDocument(index)}
                      variant="ghost"
                      size="icon"
                      className="text-red-600 hover:text-red-800 hover:bg-red-50 shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-sm text-gray-500 italic bg-gray-50 rounded-lg border border-dashed border-gray-200">
                No supporting documents added yet
              </div>
            )}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
      <CommonHeader title="Add New School" />
      <MultiStepForm
        steps={schoolSteps}
        currentStep={currentStep}
        onStepChange={setCurrentStep}
        onSubmit={handleSubmit}
        onReset={handleClearForm}
        isSubmitting={loading}
        submitLabel="Create School"
        submittingLabel="Creating..."
        footerExtra={
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin")}
            disabled={loading}
            className="border-gray-300 text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </Button>
        }
      />
      </div>
    </div>
  );
}
