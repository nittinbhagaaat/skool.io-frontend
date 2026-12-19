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
import { Checkbox } from "@/components/ui/checkbox";
import {
  User,
  BookOpen,
  FileText,
  Plus,
  Trash2,
  Save,
  Camera,
  X,
  Repeat2,
  File,
  MapPin,
  Users,
  School,
  ArrowLeft,
  List,
  Upload,
  Bus,
  Percent,
} from "lucide-react";
import { getAllDiscountStructures } from "@/services/discountStructure.service";
import {
  calculateDiscountBreakdown,
  getClassFeeStructuresTotal,
} from "@/utils/feeCalculator";
import {
  getStudent,
  registerStudent,
  updateStudent,
} from "@/services/student.service";
import { useNavigate, useLocation } from "react-router-dom";

import createFormDataStudentEdit from "./fns/createFormDataStudentEdit";
import createFormDataStudent from "./fns/createFormDataStudent";
import { getAllClasses } from "@/services/class.service";
import { getAllTransports } from "@/services/transport.service";
import { getAllFeeStructures } from "@/services/feeStructure.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import { STUDENT_PATH, getImageUrl } from "@/utils/constants";
import { getAllSections } from "@/services/section.service";
import AdmissionHeader from "../frontdesk/admission/AdmissionHeader";

const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
const CATEGORIES = ["General", "OBC", "SC", "ST", "Other"];
const GENDERS = ["Male", "Female", "Other"];
const RELATIONS = ["Father", "Mother", "Guardian"];

// ✅ Updated Initial form state with single document
const initialFormState = {
  name: "",
  gender: "",
  dob: "",
  bloodGroup: "",
  nationality: "Indian",
  religion: "",
  caste: "",
  category: "General",
  aadharNumber: "",
  email: "",
  phone: "",
  studentImage: null,
  password: "",
  studentClass: "",
  section: "",
  admissionNumber: "",
  admissionDate: new Date().toISOString().slice(0, 10),
  transport: "",
  address: {
    street: "",
    city: "",
    state: "",
    pincode: "",
  },
  guardian: {
    name: "",
    relation: "",
    phone: "",
    email: "",
    occupation: "",
    address: "",
  },
  mother: {
    name: "",
    phone: "",
    occupation: "",
  },
  father: {
    name: "",
    phone: "",
    occupation: "",
  },
  additionalFees: [
    { type: "", amount: "" },
    { type: "", amount: "" },
    { type: "", amount: "" },
  ],
  discountId: "",
  hasPreviousSchool: false,
  previousSchool: {
    name: "",
    mediumOfInstruction: "",
    board: "",
    lastClassAttended: "",
    tcNumber: "",
    tcIssueDate: "",
    marksheetPath: null,
  },
  // ✅ Changed from documents array to single document object
  document: {
    name: "",
    file: null,
  },
};

export function StudentAdmissionForm({ edit, studentId }) {
  const [formData, setFormData] = useState(
    edit ? null : { ...initialFormState }
  );
  const [loading, setLoading] = useState(false);
  const [classList, setClassList] = useState([]);
  const [transportList, setTransportList] = useState([]);
  const [sectionsList, setSectionsList] = useState([]);
  const [feeStructuresList, setFeeStructuresList] = useState([]);
  const [discountStructuresList, setDiscountStructuresList] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const enquiryData = location.state?.enquiryData;

  useEffect(() => {
    if (!edit && enquiryData) {
      const clsId = enquiryData.forClass?._id || enquiryData.forClass || "";
      setFormData((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          name: enquiryData.studentName || prev.name,
          dob: enquiryData.dob ? enquiryData.dob.slice(0, 10) : prev.dob,
          studentClass: clsId || prev.studentClass,
          phone: enquiryData.fatherPhone || enquiryData.phone || prev.phone,
          address: {
            ...prev.address,
            street: enquiryData.address || prev.address?.street || "",
          },
          father: {
            ...prev.father,
            name: enquiryData.fatherName || enquiryData.guardianName || prev.father?.name || "",
            phone: enquiryData.fatherPhone || enquiryData.phone || prev.father?.phone || "",
          },
          mother: {
            ...prev.mother,
            name: enquiryData.motherName || prev.mother?.name || "",
            phone: enquiryData.motherPhone || prev.mother?.phone || "",
          },
          guardian: {
            ...prev.guardian,
            name: enquiryData.fatherName || enquiryData.guardianName || prev.guardian?.name || "",
            phone: enquiryData.fatherPhone || enquiryData.phone || prev.guardian?.phone || "",
            relation: "Father",
            address: enquiryData.address || prev.guardian?.address || "",
          },
          hasPreviousSchool: !!(enquiryData.previousSchool || enquiryData.previousClass),
          previousSchool: {
            ...prev.previousSchool,
            name: enquiryData.previousSchool || prev.previousSchool?.name || "",
            lastClassAttended: enquiryData.previousClass || prev.previousSchool?.lastClassAttended || "",
          },
        };
      });
    }
  }, [enquiryData, edit]);


  const fetchStudentData = async () => {
    try {
      const studentData = await getStudent(studentId);

      const classFeeNames = new Set(
        (studentData.studentClass?.feeStructures || []).map((fs) => fs.name)
      );

      // Filter out base tuition fee, class fee structures, and transport fee
      const additionalFeesFromDB =
        studentData.fees?.filter(
          (f) =>
            f.type !== "Basic Tution Fee" &&
            f.type !== "Basic Tuition Fee" &&
            !classFeeNames.has(f.type) &&
            !f.type?.toLowerCase().includes("transport")
        ) || [];

      console.log("📚 Additional fees from DB:", additionalFeesFromDB);

      // Create exactly 3 slots, filling with existing fees first
      const paddedAdditionalFees = [];

      for (let i = 0; i < 3; i++) {
        if (additionalFeesFromDB[i]) {
          paddedAdditionalFees.push({
            type: additionalFeesFromDB[i].type,
            amount: additionalFeesFromDB[i].amount,
          });
        } else {
          paddedAdditionalFees.push({ type: "", amount: "" });
        }
      }

      console.log("📝 Padded additional fees for form:", paddedAdditionalFees);
      
      setFormData({
        ...studentData,
        studentClass: studentData.studentClass?._id,
        section: studentData.section?._id,
        transport: studentData?.transport?._id,
        discountId:
          studentData.discount?.discountStructure?._id ||
          studentData.discount?.discountStructure ||
          "",
        additionalFees: paddedAdditionalFees,
        // ✅ Ensure document is an object (not array)
        document: studentData.document || { name: "", file: null },
        guardian: studentData.guardian || { name: "", relation: "", phone: "", email: "", occupation: "", address: "" },
        mother: studentData.mother || { name: "", phone: "", occupation: "" },
        father: studentData.father || { name: "", phone: "", occupation: "" },
      });
    } catch (error) {
      console.error("Error fetching student data:", error);
    }
  };

  const fetchClasses = async () => {
    let classes = await getAllClasses();
    setClassList(classes);
  };

  const fetchTransports = async () => {
    let transports = await getAllTransports();
    setTransportList(transports);
  };
  
  const fetchSections = async () => {
    let sections = await getAllSections();
    setSectionsList(sections);
  };

  const fetchFeeStructures = async () => {
    try {
      const res = await getAllFeeStructures(1, 100);
      setFeeStructuresList(res.data || []);
    } catch (err) {
      console.error("Error fetching fee structures:", err);
    }
  };

  const handleToggleFeeStructure = (fsItem) => {
    setFormData((prev) => {
      const currentFees = prev.additionalFees || [];
      const exists = currentFees.some(
        (af) => af.type === fsItem.name && Number(af.amount) === Number(fsItem.amount)
      );

      let updatedFees;
      if (exists) {
        updatedFees = currentFees.filter(
          (af) => !(af.type === fsItem.name && Number(af.amount) === Number(fsItem.amount))
        );
      } else {
        updatedFees = [
          ...currentFees,
          { type: fsItem.name, amount: Number(fsItem.amount) },
        ];
      }
      return { ...prev, additionalFees: updatedFees };
    });
  };

  const handleToggleSelectAllFeeStructures = (checked) => {
    setFormData((prev) => {
      const currentFees = prev.additionalFees || [];
      const customFees = currentFees.filter(
        (af) => !feeStructuresList.some((fs) => fs.name === af.type)
      );

      if (!checked) {
        return { ...prev, additionalFees: customFees };
      } else {
        const allAdminFees = feeStructuresList.map((fs) => ({
          type: fs.name,
          amount: Number(fs.amount),
        }));
        return { ...prev, additionalFees: [...customFees, ...allAdminFees] };
      }
    });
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

  const updateAdditionalFee = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      additionalFees: prev.additionalFees.map((fee, i) =>
        i === index ? { ...fee, [field]: value } : fee
      ),
    }));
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
    console.log(formData.section);
    try {
      if (edit) {
        const fd = createFormDataStudentEdit(formData);
        console.log(fd);
        await updateStudent(formData._id, fd);
      } else {
        const fd = createFormDataStudent(formData);
        await registerStudent(fd);
      }
      setFormData(initialFormState);
      navigate("/school/students");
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

  const fetchDiscountStructures = async () => {
    try {
      const res = await getAllDiscountStructures(1, 100, "");
      setDiscountStructuresList(res?.data || []);
    } catch (error) {
      console.error("Error fetching discount structures:", error);
    }
  };

  useEffect(() => {
    fetchClasses();
    fetchTransports();
    fetchSections();
    fetchFeeStructures();
    fetchDiscountStructures();
    if (edit && studentId) {
      fetchStudentData(studentId);
    }
  }, [edit, studentId]);

  if (!formData) return <LoadingComponent />;

  // Calculate fees
  const selectedClassData = classList.find(
    (cls) => cls._id === (formData.studentClass?._id || formData.studentClass)
  );

  const classFeeStructures = Array.isArray(selectedClassData?.feeStructures)
    ? selectedClassData.feeStructures
    : [];

  const baseTuitionFee = getClassFeeStructuresTotal(selectedClassData);

  const selectedTransport = transportList.find(
    (t) => t._id === (formData.transport?._id || formData.transport)
  );
  const transportFee = Number(selectedTransport?.fees) || 0;

  const additionalFeesTotal =
    formData.additionalFees?.reduce(
      (sum, fee) => sum + (Number(fee.amount) || 0),
      0
    ) || 0;

  const grossFees = baseTuitionFee + transportFee + additionalFeesTotal;

  const selectedDiscount = discountStructuresList.find(
    (ds) => ds._id === formData.discountId
  );

  const {
    grossAmount,
    discountPercentage,
    discountAmount,
    netAmount: totalFees,
  } = calculateDiscountBreakdown(grossFees, selectedDiscount?.percentage || 0);

  const admissionSteps = [
    {
      id: "class-identity",
      title: "Class & Basic Identity",
      shortTitle: "Class & Basic",
      icon: BookOpen,
      description: "Class placement, student identity & login",
      validate: () => {
        if (!formData.studentClass) return "Please select a Class.";
        if (!formData.section) return "Please select a Section.";
        if (!formData.name?.trim()) return "Student Name is required.";
        if (!formData.gender) return "Please select Gender.";
        if (!formData.dob) return "Date of Birth is required.";
        if (!edit && !formData.password?.trim())
          return "Password is required for new student admissions.";
        return true;
      },
      content: (
        <div className="space-y-5">
          <div>
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">
              <BookOpen className="h-4 w-4 text-red-700" />
              Class & Admission Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="class">
                  Class <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={formData.studentClass?._id || formData.studentClass}
                  onValueChange={(value) =>
                    updateFormField("studentClass", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Class" />
                  </SelectTrigger>
                  <SelectContent>
                    {classList.map((cls) => (
                      <SelectItem key={cls._id} value={cls._id}>
                        {cls.className}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="section">
                  Section <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={formData.section?._id || formData.section}
                  onValueChange={(value) => updateFormField("section", value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select Section" />
                  </SelectTrigger>
                  <SelectContent>
                    {sectionsList.map((section) => (
                      <SelectItem key={section._id} value={section._id}>
                        {section.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admissionNumber">Admission Number</Label>
                <Input
                  disabled
                  id="admissionNumber"
                  value={formData.admissionNumber || ""}
                  placeholder="Auto-generated"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="admissionDate">Admission Date</Label>
                <Input
                  disabled
                  id="admissionDate"
                  type="date"
                  value={
                    edit
                      ? new Date(formData.admissionDate)
                          .toISOString()
                          .split("T")[0]
                      : formData.admissionDate
                  }
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-3">
              <User className="h-4 w-4 text-red-700" />
              Student Core Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="name">
                  Student Name <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="name"
                  value={formData.name || ""}
                  onChange={(e) => updateFormField("name", e.target.value)}
                  placeholder="Enter student name"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="gender">
                  Gender <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={formData.gender || ""}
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
                    edit && formData.dob
                      ? new Date(formData.dob).toISOString().split("T")[0]
                      : formData.dob || ""
                  }
                  onChange={(e) => updateFormField("dob", e.target.value)}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="password">
                  Portal Password {!edit && <span className="text-red-700">*</span>}
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password || ""}
                  onChange={(e) => updateFormField("password", e.target.value)}
                  placeholder={
                    edit ? "Leave blank to keep existing" : "Enter password"
                  }
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <Select
                  value={formData.bloodGroup || ""}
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

              <div className="space-y-1.5">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={formData.category || ""}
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
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "profile-photo",
      title: "Profile, Contact & Photo",
      shortTitle: "Profile & Photo",
      icon: User,
      description: "Demographic attributes, contact & photo",
      content: (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="nationality">Nationality</Label>
              <Input
                id="nationality"
                value={formData.nationality || ""}
                onChange={(e) =>
                  updateFormField("nationality", e.target.value)
                }
                placeholder="Enter nationality"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="religion">Religion</Label>
              <Input
                id="religion"
                value={formData.religion || ""}
                onChange={(e) => updateFormField("religion", e.target.value)}
                placeholder="Enter religion"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="caste">Caste</Label>
              <Input
                id="caste"
                value={formData.caste || ""}
                onChange={(e) => updateFormField("caste", e.target.value)}
                placeholder="Enter caste"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="aadharNumber">Aadhaar Number</Label>
              <Input
                id="aadharNumber"
                value={formData.aadharNumber || ""}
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

            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email || ""}
                onChange={(e) => updateFormField("email", e.target.value)}
                placeholder="Enter email"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone || ""}
                onChange={(e) =>
                  updateFormField("phone", e.target.value.replace(/\D/g, ""))
                }
                placeholder="Enter phone"
                maxLength={15}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <Label className="text-sm font-semibold flex items-center gap-2 mb-3">
              <Camera className="h-4 w-4 text-red-700" />
              Student Photo
            </Label>
            <div className="flex items-start gap-4">
              {!formData.studentImage && (
                <div className="w-full max-w-sm">
                  <FileDropzone
                    id="studentImage"
                    accept="image/*"
                    compact
                    icon={Camera}
                    title="Drag & drop student photo here, or click to browse"
                    subtitle="Supported: JPG, PNG, WEBP"
                    onFileSelect={(file) =>
                      updateFormField("studentImage", file)
                    }
                  />
                </div>
              )}
              {formData.studentImage && (
                <div className="relative">
                  <img
                    src={
                      typeof formData.studentImage === "string"
                        ? getImageUrl(formData.studentImage, STUDENT_PATH)
                        : URL.createObjectURL(formData.studentImage)
                    }
                    alt="Student"
                    className="w-28 h-32 object-cover border-2 border-gray-200 rounded-lg"
                  />
                  <Button
                    type="button"
                    onClick={() => updateFormField("studentImage", null)}
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-700 hover:bg-red-800 rounded-full"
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
      id: "address-family",
      title: "Address & Family Details",
      shortTitle: "Family & Address",
      icon: Users,
      description: "Residential address, guardian & parents",
      validate: () => {
        if (!formData.guardian?.name?.trim())
          return "Primary Guardian Name is required.";
        if (!formData.guardian?.relation)
          return "Primary Guardian Relation is required.";
        if (!formData.guardian?.phone?.trim())
          return "Primary Guardian Phone is required.";
        return true;
      },
      content: (
        <div className="space-y-4">
          {/* Primary Guardian */}
          <div className="bg-red-50/70 p-4 rounded-lg border border-red-200">
            <h3 className="text-sm font-semibold mb-3 text-red-800 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Primary Guardian
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              <div className="space-y-1">
                <Label htmlFor="guardianName">
                  Guardian Name <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="guardianName"
                  className="bg-white"
                  value={formData.guardian?.name || ""}
                  onChange={(e) =>
                    updateFormField("name", e.target.value, "guardian")
                  }
                  placeholder="Enter guardian name"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="guardianRelation">
                  Relation <span className="text-red-700">*</span>
                </Label>
                <Select
                  value={formData.guardian?.relation || ""}
                  onValueChange={(value) =>
                    updateFormField("relation", value, "guardian")
                  }
                >
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select Relation" />
                  </SelectTrigger>
                  <SelectContent>
                    {RELATIONS.map((relation) => (
                      <SelectItem key={relation} value={relation}>
                        {relation}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="guardianPhone">
                  Guardian Phone <span className="text-red-700">*</span>
                </Label>
                <Input
                  id="guardianPhone"
                  className="bg-white"
                  value={formData.guardian?.phone || ""}
                  onChange={(e) =>
                    updateFormField(
                      "phone",
                      e.target.value.replace(/\D/g, ""),
                      "guardian"
                    )
                  }
                  placeholder="Enter guardian phone"
                  maxLength={15}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="guardianEmail">Guardian Email</Label>
                <Input
                  id="guardianEmail"
                  type="email"
                  className="bg-white"
                  value={formData.guardian?.email || ""}
                  onChange={(e) =>
                    updateFormField("email", e.target.value, "guardian")
                  }
                  placeholder="Enter guardian email"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="guardianOccupation">Occupation</Label>
                <Input
                  id="guardianOccupation"
                  className="bg-white"
                  value={formData.guardian?.occupation || ""}
                  onChange={(e) =>
                    updateFormField("occupation", e.target.value, "guardian")
                  }
                  placeholder="Enter occupation"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="guardianAddress">Guardian Address</Label>
                <Input
                  id="guardianAddress"
                  className="bg-white"
                  value={formData.guardian?.address || ""}
                  onChange={(e) =>
                    updateFormField("address", e.target.value, "guardian")
                  }
                  placeholder="Enter address"
                />
              </div>
            </div>
          </div>

          {/* Mother & Father Compact */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-blue-50/70 p-4 rounded-lg border border-blue-200 space-y-2.5">
              <h3 className="text-sm font-semibold text-blue-800">
                Mother Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <Input
                  id="motherName"
                  className="bg-white"
                  value={formData.mother?.name || ""}
                  onChange={(e) =>
                    updateFormField("name", e.target.value, "mother")
                  }
                  placeholder="Mother name"
                />
                <Input
                  id="motherPhone"
                  className="bg-white"
                  value={formData.mother?.phone || ""}
                  onChange={(e) =>
                    updateFormField(
                      "phone",
                      e.target.value.replace(/\D/g, ""),
                      "mother"
                    )
                  }
                  placeholder="Mother phone"
                  maxLength={15}
                />
                <Input
                  id="motherOccupation"
                  className="bg-white"
                  value={formData.mother?.occupation || ""}
                  onChange={(e) =>
                    updateFormField("occupation", e.target.value, "mother")
                  }
                  placeholder="Occupation"
                />
              </div>
            </div>

            <div className="bg-green-50/70 p-4 rounded-lg border border-green-200 space-y-2.5">
              <h3 className="text-sm font-semibold text-green-800">
                Father Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <Input
                  id="fatherName"
                  className="bg-white"
                  value={formData.father?.name || ""}
                  onChange={(e) =>
                    updateFormField("name", e.target.value, "father")
                  }
                  placeholder="Father name"
                />
                <Input
                  id="fatherPhone"
                  className="bg-white"
                  value={formData.father?.phone || ""}
                  onChange={(e) =>
                    updateFormField(
                      "phone",
                      e.target.value.replace(/\D/g, ""),
                      "father"
                    )
                  }
                  placeholder="Father phone"
                  maxLength={15}
                />
                <Input
                  id="fatherOccupation"
                  className="bg-white"
                  value={formData.father?.occupation || ""}
                  onChange={(e) =>
                    updateFormField("occupation", e.target.value, "father")
                  }
                  placeholder="Occupation"
                />
              </div>
            </div>
          </div>

          {/* Residential Address */}
          <div className="pt-2 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2 mb-2.5">
              <MapPin className="h-4 w-4 text-red-700" />
              Residential Address
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="sm:col-span-2">
                <Input
                  id="street"
                  value={formData.address.street || ""}
                  onChange={(e) =>
                    updateFormField("street", e.target.value, "address")
                  }
                  placeholder="Street address"
                />
              </div>
              <Input
                id="city"
                value={formData.address.city || ""}
                onChange={(e) =>
                  updateFormField("city", e.target.value, "address")
                }
                placeholder="City"
              />
              <div className="grid grid-cols-2 gap-2">
                <Input
                  id="state"
                  value={formData.address.state || ""}
                  onChange={(e) =>
                    updateFormField("state", e.target.value, "address")
                  }
                  placeholder="State"
                />
                <Input
                  id="pincode"
                  value={formData.address.pincode || ""}
                  onChange={(e) =>
                    updateFormField(
                      "pincode",
                      e.target.value.replace(/\D/g, ""),
                      "address"
                    )
                  }
                  placeholder="Pincode"
                  maxLength={10}
                />
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "fees-transport",
      title: "Transport, Fees & Discounts",
      shortTitle: "Fees & Transport",
      icon: Percent,
      description: "Class fee heads, transport & discount plan",
      content: (
        <div className="space-y-4">
          {/* Transport */}
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="text-sm font-semibold mb-3 text-red-800 flex items-center gap-2">
              <Bus className="h-4 w-4" />
              Transport Route Selection
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="transport">Transport Route</Label>
                <Select
                  value={
                    formData.transport?._id ||
                    formData.transport ||
                    "NO_TRANSPORT"
                  }
                  onValueChange={(value) =>
                    updateFormField(
                      "transport",
                      value === "NO_TRANSPORT" ? "" : value
                    )
                  }
                >
                  <SelectTrigger className="border-gray-300 bg-white">
                    <SelectValue placeholder="Select Transport Route" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NO_TRANSPORT">
                      No Transport Required
                    </SelectItem>
                    {transportList?.map((transport) => (
                      <SelectItem key={transport?._id} value={transport?._id}>
                        {transport?.routeName || transport?.route || "Route"} (
                        {transport?.startPoint || "Start"} →{" "}
                        {transport?.endPoint || "End"}) — ₹
                        {Number(transport?.fees || 0).toLocaleString("en-IN")}
                        /month
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedTransport && (
                <div className="bg-white p-3 rounded-xl border border-red-200 shadow-xs flex flex-col justify-center">
                  <p className="text-xs text-gray-500 font-medium">
                    Selected Route Fare
                  </p>
                  <p className="text-base font-bold text-red-700">
                    ₹
                    {Number(selectedTransport.fees || 0).toLocaleString(
                      "en-IN"
                    )}
                    <span className="text-xs font-normal text-gray-500">
                      {" "}
                      / month
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Fees Section */}
          <div className="bg-linear-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-blue-900 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Monthly Fee Structure for{" "}
                {selectedClassData?.className || "Selected Class"}
              </h3>
              <span className="text-sm font-bold text-blue-700">
                Class Base Fee: ₹{baseTuitionFee.toLocaleString("en-IN")}
              </span>
            </div>

            {classFeeStructures.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {classFeeStructures.map((fs) => (
                  <div
                    key={fs._id}
                    className="flex items-center justify-between px-3 py-1.5 rounded-md bg-white border border-blue-100 text-xs"
                  >
                    <span className="font-medium text-gray-800 truncate">
                      {fs.name}
                    </span>
                    <span className="font-bold text-blue-700 shrink-0 ml-2">
                      ₹{Number(fs.amount || 0).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Admin Created Fee Structures */}
            {feeStructuresList.length > 0 && (
              <div className="bg-white p-3.5 rounded-lg border border-blue-200 space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                  {(() => {
                    const isAllSelected =
                      feeStructuresList.length > 0 &&
                      feeStructuresList.every((fs) =>
                        formData.additionalFees?.some(
                          (af) =>
                            af.type === fs.name &&
                            Number(af.amount) === Number(fs.amount)
                        )
                      );
                    return (
                      <div
                        className="flex items-center gap-2 cursor-pointer select-none"
                        onClick={() =>
                          handleToggleSelectAllFeeStructures(!isAllSelected)
                        }
                      >
                        <input
                          type="checkbox"
                          id="select-all-fee-structures"
                          checked={Boolean(isAllSelected)}
                          readOnly
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer pointer-events-none"
                        />
                        <label
                          htmlFor="select-all-fee-structures"
                          className="text-xs sm:text-sm font-bold text-gray-900 cursor-pointer flex items-center gap-2 pointer-events-none"
                        >
                          <span>Select All Admin Fee Structures (Monthly)</span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-semibold">
                            {feeStructuresList.length} Available
                          </span>
                        </label>
                      </div>
                    );
                  })()}

                  <span className="text-xs text-gray-500 font-medium">
                    {
                      formData.additionalFees?.filter((af) =>
                        feeStructuresList.some((fs) => fs.name === af.type)
                      ).length
                    }{" "}
                    Selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {feeStructuresList.map((fs) => {
                    const isChecked = Boolean(
                      formData.additionalFees?.some(
                        (af) =>
                          af.type === fs.name &&
                          Number(af.amount) === Number(fs.amount)
                      )
                    );
                    const inputId = `fee-structure-${fs._id}`;

                    return (
                      <div
                        key={fs._id}
                        onClick={() => handleToggleFeeStructure(fs)}
                        className={`p-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between select-none ${
                          isChecked
                            ? "border-blue-500 bg-blue-50/50 shadow-xs"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            id={inputId}
                            checked={isChecked}
                            readOnly
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer pointer-events-none"
                          />
                          <label
                            htmlFor={inputId}
                            className="cursor-pointer pointer-events-none"
                          >
                            <p className="text-xs font-bold text-gray-800">
                              {fs.name}
                            </p>
                          </label>
                        </div>
                        <span className="text-xs font-bold text-blue-700">
                          ₹{Number(fs.amount).toLocaleString("en-IN")}/mo
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Custom Manual Monthly Fees + Discount Structure */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="bg-white p-2.5 rounded-lg border border-gray-200 space-y-1.5"
                >
                  <span className="text-[11px] font-semibold text-gray-600 block">
                    Custom Fee #{idx + 1}
                  </span>
                  <Input
                    value={formData.additionalFees?.[idx]?.type || ""}
                    onChange={(e) =>
                      updateAdditionalFee(idx, "type", e.target.value)
                    }
                    placeholder="Fee Name"
                    className="text-xs h-7"
                  />
                  <Input
                    type="number"
                    value={formData.additionalFees?.[idx]?.amount || ""}
                    onChange={(e) =>
                      updateAdditionalFee(idx, "amount", e.target.value)
                    }
                    placeholder="Amount (₹)"
                    min="0"
                    className="text-xs h-7"
                  />
                </div>
              ))}

              <div className="bg-white p-2.5 rounded-lg border border-emerald-200 space-y-1.5">
                <Label className="text-[11px] font-semibold text-emerald-800 flex items-center gap-1">
                  <Percent className="h-3 w-3" />
                  Discount Plan
                </Label>
                <Select
                  value={formData.discountId || "none"}
                  onValueChange={(value) =>
                    updateFormField("discountId", value === "none" ? "" : value)
                  }
                >
                  <SelectTrigger className="bg-white h-8 text-xs">
                    <SelectValue placeholder="No Discount" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No Discount (0%)</SelectItem>
                    {discountStructuresList.map((ds) => (
                      <SelectItem key={ds._id} value={ds._id}>
                        {ds.name} ({ds.percentage}% off)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Total Fee Calculation Banner */}
            <div className="bg-linear-to-r from-green-50 to-emerald-50 p-3.5 rounded-lg border-2 border-green-400">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs sm:text-sm font-bold text-gray-800">
                    Total Calculated Monthly Fee
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">
                    <span>
                      Class Fee: ₹{baseTuitionFee.toLocaleString("en-IN")}
                    </span>
                    {transportFee > 0 && (
                      <span>
                        + Transport: ₹{transportFee.toLocaleString("en-IN")}
                      </span>
                    )}
                    {additionalFeesTotal > 0 && (
                      <span>
                        + Additional: ₹
                        {additionalFeesTotal.toLocaleString("en-IN")}
                      </span>
                    )}
                    {discountPercentage > 0 && (
                      <span className="text-emerald-700 font-semibold">
                        | −{selectedDiscount?.name} ({discountPercentage}%): -₹
                        {discountAmount.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-green-900">
                    ₹{totalFees.toLocaleString("en-IN")}
                  </span>
                  <p className="text-[11px] text-gray-500">
                    Net monthly due amount
                  </p>
                </div>
              </div>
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
      description: "Upload document & review admission summary",
      content: (
        <div className="space-y-4">
          <div className="bg-blue-50/70 p-4 rounded-lg border border-blue-200 space-y-3">
            <p className="text-xs sm:text-sm text-gray-600">
              Upload one important document (Aadhaar Card, Birth Certificate,
              Previous School Certificate, etc.)
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
              <div className="space-y-1.5">
                <Label htmlFor="documentName" className="text-sm font-semibold">
                  Document Name
                </Label>
                <Input
                  id="documentName"
                  value={formData.document?.name || ""}
                  onChange={(e) => updateDocument("name", e.target.value)}
                  placeholder="e.g., Aadhaar Card, Birth Certificate"
                  className="text-sm bg-white"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="documentFile" className="text-sm font-semibold">
                  Upload Document
                </Label>
                {!formData.document?.file ? (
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
                            {typeof formData.document.file === "string"
                              ? formData.document.name || "Document"
                              : formData.document.file.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {typeof formData.document.file === "string"
                              ? "Existing document"
                              : `${(formData.document.file.size / 1024).toFixed(2)} KB`}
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
              formData.document?.file &&
              typeof formData.document.file === "string" && (
                <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-xs text-amber-800">
                    <strong>Note:</strong> Upload a new document to replace the
                    existing one, or leave it blank to keep the current document.
                  </p>
                </div>
              )}
          </div>

          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
              Admission Summary
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-xs text-gray-500 block">Student</span>
                <span className="font-medium text-gray-900 truncate block">
                  {formData.name || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Class</span>
                <span className="font-medium text-gray-900 truncate block">
                  {selectedClassData?.className || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Guardian</span>
                <span className="font-medium text-gray-900 truncate block">
                  {formData.guardian?.name || "—"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-500 block">Net Monthly Fee</span>
                <span className="font-bold text-emerald-700 truncate block">
                  ₹{totalFees.toLocaleString("en-IN")}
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
        <AdmissionHeader />
        <MultiStepForm
          steps={admissionSteps}
          currentStep={currentStep}
          onStepChange={setCurrentStep}
          onSubmit={handleSubmit}
          onReset={edit ? undefined : handleReset}
          isSubmitting={loading}
          submitLabel={edit ? "Update Student" : "Submit Admission"}
          submittingLabel={edit ? "Updating..." : "Submitting..."}
          allowFreeNavigation={edit}
        />
      </div>
    </div>
  );
}
