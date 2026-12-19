import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Plus,
  Save,
  AlertCircle,
  User,
  Hash,
  Edit,
  IndianRupee,
  Layers,
} from "lucide-react";
import { createClass, updateClassById } from "@/services/class.service";
import { getTeachersWithQuery } from "@/services/teacher.service";
import { getAllSections } from "@/services/section.service";
import { getAllFeeStructures } from "@/services/feeStructure.service";
import Modal from "@/components/common/Modal";
import { useTheme } from "@/context/ThemeProvider";
import { getPrimaryColor } from "@/theme";

export function ClassForm({ edit = false, cls = null, fetchClasses = null }) {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [attendeeList, setAttendeeList] = useState([]);
  const [sectionList, setSectionList] = useState([]);
  const [feeStructureList, setFeeStructureList] = useState([]);
  const editClass = cls;

  const [formData, setFormData] = useState({
    oldClassCode: "",
    className: "",
    classCode: "",
    attendee: "",
    section: "",
    feeStructures: [],
    fees: "",
  });

  useEffect(() => {
    async function fetchData() {
      try {
        let attendees = await getTeachersWithQuery();
        setAttendeeList(attendees || []);
        let sections = await getAllSections();
        setSectionList(sections || []);
        let feeRes = await getAllFeeStructures(1, 100, "");
        setFeeStructureList(feeRes?.data || []);
      } catch (err) {
        console.error("Error fetching form data:", err);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (isOpen && edit && editClass) {
      const existingFsIds = (editClass.feeStructures || []).map((fs) =>
        typeof fs === "object" ? fs._id : fs
      );
      setFormData({
        oldClassCode: editClass.classCode || "",
        className: editClass.className || "",
        classCode: editClass.classCode || "",
        attendee: editClass.attendee?._id || "",
        section: editClass.section?._id || "",
        feeStructures: existingFsIds,
        fees: editClass.fees ? editClass.fees.toString() : "",
      });
    } else if (isOpen && !edit) {
      setFormData({
        oldClassCode: "",
        className: "",
        classCode: "",
        attendee: "",
        section: "",
        feeStructures: [],
        fees: "",
      });
    }
  }, [isOpen, edit, editClass]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const formatFeesDisplay = (value) => {
    if (!value) return "";
    const numericValue = value.replace(/[^\d.]/g, "");
    const number = parseFloat(numericValue);
    if (isNaN(number)) return "";
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(number);
  };

  const handleFeesChange = (e) => {
    const rawValue = e.target.value;
    const cleanValue = rawValue.replace(/[^\d.]/g, "");
    const parts = cleanValue.split(".");
    const formattedValue =
      parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleanValue;
    handleInputChange("fees", formattedValue);
  };

  const getRawFeesValue = () => {
    if (!formData.fees) return null;
    const cleanValue = formData.fees.replace(/[^\d.]/g, "");
    const numericValue = parseFloat(cleanValue);
    return isNaN(numericValue) ? null : numericValue;
  };

  const handleToggleFeeStructure = (feeStructureId) => {
    setFormData((prev) => {
      const exists = prev.feeStructures.includes(feeStructureId);
      const nextIds = exists
        ? prev.feeStructures.filter((id) => id !== feeStructureId)
        : [...prev.feeStructures, feeStructureId];

      const total = feeStructureList
        .filter((fs) => nextIds.includes(fs._id))
        .reduce((sum, fs) => sum + (Number(fs.amount) || 0), 0);

      return {
        ...prev,
        feeStructures: nextIds,
        fees: nextIds.length > 0 ? String(total) : "",
      };
    });
  };

  const handleReset = () => {
    setFormData({
      oldClassCode: "",
      className: "",
      classCode: "",
      attendee: "",
      section: "",
      feeStructures: [],
      fees: "",
    });
    setLoading(false);
    setIsOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const id = edit ? editClass._id : null;

    try {
      const payload = {
        ...formData,
        fees: getRawFeesValue(),
      };

      if (edit) {
        let updatedClass = await updateClassById(id, payload);
        if (updatedClass) {
          fetchClasses();
        }
      } else {
        let createdClass = await createClass(payload);
        if (createdClass) {
          fetchClasses();
        }
      }
      handleReset();
    } catch (error) {
      console.error("Error creating class:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateProgress = () => {
    const requiredFields = [
      formData.className,
      formData.classCode,
      formData.fees,
    ];
    const completed = requiredFields.filter(
      (field) => field && field.toString().trim()
    ).length;
    return Math.round((completed / requiredFields.length) * 100);
  };

  return (
    <>
      {edit ? (
        <Button
          size="sm"
          variant="outline"
          onClick={() => setIsOpen(true)}
          className="border-gray-300 text-gray-700 hover:border-green-700 hover:text-green-700 max-sm:flex-1"
        >
          <Edit className="h-4 w-4" />
        </Button>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          style={{ backgroundColor: primaryColor }}
          className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
        >
          <Plus className="h-4 w-4 stroke-[3]" /> Add New Class
        </Button>
      )}

      <Modal
        isOpen={isOpen}
        onClose={handleReset}
        title={edit ? "Edit Class" : "Add New Class"}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2 mb-3">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-600">
              <span>Form Completion</span>
              <span>{calculateProgress()}%</span>
            </div>
            <Progress value={calculateProgress()} className="h-1.5 bg-gray-100" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Class Name */}
            <div className="space-y-1.5">
              <Label htmlFor="className" className="text-xs font-bold text-gray-800">
                Class Name <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  id="className"
                  value={formData.className}
                  onChange={(e) => handleInputChange("className", e.target.value)}
                  placeholder="e.g., Grade 1, Class 10"
                  className="pl-9 h-9 text-xs border-gray-300"
                  required
                />
              </div>
            </div>

            {/* Section Selection */}
            <div className="space-y-1.5">
              <Label htmlFor="section" className="text-xs font-bold text-gray-800">
                Section (Optional)
              </Label>
              <div className="relative">
                <Layers className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
                <Select
                  value={formData.section || "none"}
                  onValueChange={(value) => handleInputChange("section", value === "none" ? "" : value)}
                >
                  <SelectTrigger className="pl-9 h-9 text-xs border-gray-300">
                    <SelectValue placeholder="Select section (Optional)" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    <SelectItem value="none">No Section</SelectItem>
                    {sectionList.map((sec) => (
                      <SelectItem key={sec._id} value={sec._id}>
                        <span className="font-medium text-xs">{sec.name}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Class Code */}
            <div className="space-y-1.5">
              <Label htmlFor="classCode" className="text-xs font-bold text-gray-800">
                Class Code <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  id="classCode"
                  value={formData.classCode}
                  onChange={(e) => handleInputChange("classCode", e.target.value.toUpperCase())}
                  placeholder="e.g., G1A, CLS10A"
                  className="pl-9 h-9 text-xs border-gray-300"
                  required
                />
              </div>
            </div>

            {/* Fees Field */}
            <div className="space-y-1.5">
              <Label htmlFor="fees" className="text-xs font-bold text-gray-800">
                Total Class Fees (₹) <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  id="fees"
                  type="text"
                  value={formData.fees}
                  onChange={handleFeesChange}
                  placeholder={
                    formData.feeStructures.length > 0
                      ? "Auto-calculated from fee structures"
                      : "Select fee structures below or enter amount"
                  }
                  readOnly={formData.feeStructures.length > 0}
                  className={`pl-9 h-9 text-xs border-gray-300 ${
                    formData.feeStructures.length > 0 ? "bg-gray-50 font-semibold" : ""
                  }`}
                  required
                />
              </div>
              {formData.fees && (
                <div className="p-2 bg-green-50 border border-green-200 rounded-md">
                  <p className="text-xs text-green-800 font-medium">
                    Total Monthly Fee: ₹{formatFeesDisplay(formData.fees)}
                  </p>
                </div>
              )}
            </div>

            {/* Fee Structures Selector */}
            <div className="space-y-2 sm:col-span-2">
              <div className="flex items-center justify-between">
                <Label className="text-xs font-bold text-gray-800">
                  Choose Fee Structures
                </Label>
                <span className="text-[11px] font-medium text-gray-500">
                  {formData.feeStructures.length} selected
                </span>
              </div>

              {feeStructureList.length === 0 ? (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
                  No fee structures created yet. Create them in Accounts → Fee Structure, or enter a manual class fee above.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-44 overflow-y-auto p-1">
                  {feeStructureList.map((fs) => {
                    const isChecked = formData.feeStructures.includes(fs._id);
                    return (
                      <div
                        key={fs._id}
                        onClick={() => handleToggleFeeStructure(fs._id)}
                        className={`p-2.5 rounded-lg border transition-all cursor-pointer flex items-center justify-between select-none ${
                          isChecked
                            ? "border-red-600 bg-red-50/60 shadow-xs"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            readOnly
                            className="w-3.5 h-3.5 rounded border-gray-300 text-red-700 pointer-events-none"
                          />
                          <span className="text-xs font-semibold text-gray-800 truncate">
                            {fs.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-emerald-700 shrink-0 ml-2">
                          ₹{Number(fs.amount).toLocaleString("en-IN")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Attendee Dropdown */}
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="attendee" className="text-xs font-bold text-gray-800">
                Class Teacher / Attendee
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none z-10" />
                <Select
                  value={formData.attendee}
                  onValueChange={(value) => handleInputChange("attendee", value)}
                >
                  <SelectTrigger className="pl-9 h-9 text-xs border-gray-300">
                    <SelectValue placeholder="Select a teacher/attendee" />
                  </SelectTrigger>
                  <SelectContent className="max-h-60">
                    {attendeeList.length === 0 ? (
                      <div className="p-3 text-xs text-gray-500 text-center">
                        No teachers available
                      </div>
                    ) : (
                      attendeeList.map((attendee) => (
                        <SelectItem key={attendee._id} value={attendee._id}>
                          <span className="font-medium text-xs">{attendee.name}</span>
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Form Guidelines */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-blue-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-bold">Guidelines:</p>
                <p className="mt-0.5">Assign a Class Teacher and optional Section to each class to scope student attendance and leave management.</p>
              </div>
            </div>
          </div>

          {/* MODAL FOOTER BUTTONS */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="secondary"
              onClick={handleReset}
              className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                loading ||
                !formData.className ||
                !formData.classCode ||
                !formData.fees
              }
              style={{ backgroundColor: primaryColor }}
              className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  {edit ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-1.5" />
                  {edit ? "Update Class" : "Create Class"}
                </>
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
