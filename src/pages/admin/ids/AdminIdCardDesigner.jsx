import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Palette,
  CreditCard,
  CheckCircle2,
  Save,
  Trash2,
  Sparkles,
  Layout,
  QrCode,
  UserCheck,
  Building,
  Sliders,
  FileSignature,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  Type,
  Code,
  Image as ImageIcon,
  Move,
  Square,
  Layers,
  Copy,
  ArrowUp,
  ArrowDown,
  Maximize2,
  Grid,
  Eye,
  User,
  Phone,
  MapPin,
  Calendar,
  Heart,
} from "lucide-react";
import { toast } from "sonner";
import {
  getTemplates,
  createTemplate,
  updateTemplateById,
  deleteTemplateById,
  setActiveTemplateById,
} from "@/services/idCardTemplate.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import CommonHeader from "@/components/common/CommonHeader";
import { colors } from "@/theme";

const fontOptions = [
  { name: "Inter (Modern Clean)", value: "Inter" },
  { name: "Roboto (Classic Sans)", value: "Roboto" },
  { name: "Poppins (Rounded Tech)", value: "Poppins" },
  { name: "Outfit (Geometric Premium)", value: "Outfit" },
  { name: "Cinzel (Traditional Elegant)", value: "Cinzel" },
  { name: "Montserrat (Bold Corporate)", value: "Montserrat" },
];

const defaultCanvasElements = [
  {
    id: "header-bg",
    type: "shape",
    content: "",
    x: 0,
    y: 0,
    width: 420,
    height: 52,
    backgroundColor: colors.idCard.primary,
    zIndex: 1,
  },
  {
    id: "school-logo",
    type: "logo",
    content: "LOGO",
    x: 12,
    y: 10,
    width: 32,
    height: 32,
    zIndex: 2,
  },
  {
    id: "school-title",
    type: "text",
    content: "ST. XAVIER HIGH SCHOOL",
    fieldKey: "schoolName",
    x: 52,
    y: 10,
    width: 310,
    height: 18,
    fontSize: 13,
    fontWeight: "bold",
    color: colors.white,
    textAlign: "center",
    zIndex: 3,
  },
  {
    id: "school-subtitle",
    type: "text",
    content: "STUDENT IDENTITY CARD",
    fieldKey: "subtitle",
    x: 52,
    y: 28,
    width: 310,
    height: 14,
    fontSize: 9,
    fontWeight: "normal",
    color: colors.idCard.highlightYellow,
    textAlign: "center",
    zIndex: 3,
  },
  {
    id: "photo",
    type: "photo",
    content: "PHOTO",
    x: 16,
    y: 68,
    width: 72,
    height: 90,
    borderColor: colors.idCard.primary,
    borderWidth: 2,
    borderRadius: 8,
    zIndex: 2,
  },
  {
    id: "student-name",
    type: "placeholder",
    content: "Rohan Kumar Sharma",
    fieldKey: "name",
    x: 100,
    y: 68,
    width: 220,
    height: 22,
    fontSize: 14,
    fontWeight: "bold",
    color: colors.idCard.primary,
    zIndex: 2,
  },
  {
    id: "lbl-adm",
    type: "text",
    content: "Adm No  :  2026-STU-042",
    fieldKey: "admissionNumber",
    x: 100,
    y: 96,
    width: 220,
    height: 16,
    fontSize: 10,
    fontWeight: "600",
    color: colors.idCard.text,
    zIndex: 2,
  },
  {
    id: "lbl-class",
    type: "text",
    content: "Class     :  Grade 10-A",
    fieldKey: "className",
    x: 100,
    y: 114,
    width: 220,
    height: 16,
    fontSize: 10,
    fontWeight: "600",
    color: colors.idCard.text,
    zIndex: 2,
  },
  {
    id: "lbl-father",
    type: "text",
    content: "Father    :  Raju Kumar",
    fieldKey: "fatherName",
    x: 100,
    y: 132,
    width: 220,
    height: 16,
    fontSize: 10,
    fontWeight: "600",
    color: colors.idCard.text,
    zIndex: 2,
  },
  {
    id: "lbl-dob",
    type: "text",
    content: "D.O.B     :  25-05-2006",
    fieldKey: "dob",
    x: 100,
    y: 150,
    width: 220,
    height: 16,
    fontSize: 10,
    fontWeight: "600",
    color: colors.idCard.text,
    zIndex: 2,
  },
  {
    id: "qr-code",
    type: "qr",
    content: "QR",
    x: 348,
    y: 68,
    width: 54,
    height: 54,
    borderColor: colors.idCard.secondary,
    borderWidth: 1,
    borderRadius: 6,
    zIndex: 2,
  },
  {
    id: "signature",
    type: "signature",
    content: "SIGN",
    x: 335,
    y: 135,
    width: 75,
    height: 32,
    zIndex: 2,
  },
  {
    id: "footer-bg",
    type: "shape",
    content: "",
    x: 0,
    y: 236,
    width: 420,
    height: 24,
    backgroundColor: colors.idCard.primary,
    zIndex: 1,
  },
  {
    id: "footer-text",
    type: "text",
    content: "Property of School. Please return if found.",
    fieldKey: "customFooter",
    x: 0,
    y: 240,
    width: 420,
    height: 16,
    fontSize: 8,
    color: colors.white,
    textAlign: "center",
    zIndex: 3,
  },
];

const defaultTemplateForm = {
  name: "Interactive Visual ID Card",
  targetType: "STUDENT",
  orientation: "landscape",
  isVisualDesignMode: true,
  canvasElements: defaultCanvasElements,
  layoutStyle: "classic",
  textAlignment: "key_value",
  fontFamily: "Inter",
  backgroundImageUrl: "",
  customCss: "",
  isActive: false,
  primaryColor: colors.idCard.primary,
  secondaryColor: colors.idCard.secondary,
  backgroundColor: colors.idCard.background,
  textColor: colors.idCard.text,
  headerTitle: "",
  headerSubtitle: "STUDENT IDENTITY CARD",
  customFooter: "Property of School. Please return if found.",
};

export default function AdminIdCardDesigner() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplateId, setSelectedTemplateId] = useState("NEW");
  const [formData, setFormData] = useState(defaultTemplateForm);
  const [saving, setSaving] = useState(false);
  const [selectedElemId, setSelectedElemId] = useState(null);
  const [isGridSnap, setIsGridSnap] = useState(true);

  // Dragging & Resizing State
  const [dragState, setDragState] = useState(null); // { type: 'move'|'resize', elemId, startX, startY, origX, origY, origW, origH, handle }
  const canvasRef = useRef(null);

  // Load Google Font in preview dynamically
  useEffect(() => {
    const fontName = formData.fontFamily || "Inter";
    const existingLink = document.getElementById("id-card-preview-font");
    if (existingLink) existingLink.remove();
    const link = document.createElement("link");
    link.id = "id-card-preview-font";
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@400;600;700;800&display=swap`;
    document.head.appendChild(link);
  }, [formData.fontFamily]);

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const data = await getTemplates();
      setTemplates(data || []);
      if (data && data.length > 0) {
        setSelectedTemplateId(data[0]._id);
        setFormData({
          ...defaultTemplateForm,
          ...data[0],
          canvasElements: data[0].canvasElements && data[0].canvasElements.length > 0
            ? data[0].canvasElements
            : defaultCanvasElements,
        });
      } else {
        setSelectedTemplateId("NEW");
        setFormData(defaultTemplateForm);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTemplates();
  }, []);

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplateId(templateId);
    if (templateId === "NEW") {
      setFormData(defaultTemplateForm);
      setSelectedElemId(null);
    } else {
      const found = templates.find((t) => t._id === templateId);
      if (found) {
        setFormData({
          ...defaultTemplateForm,
          ...found,
          canvasElements: found.canvasElements && found.canvasElements.length > 0
            ? found.canvasElements
            : defaultCanvasElements,
        });
        setSelectedElemId(null);
      }
    }
  };

  // Canvas Element Handlers
  const selectedElement = (formData.canvasElements || []).find((e) => e.id === selectedElemId);

  const updateElement = (elemId, updates) => {
    setFormData((prev) => ({
      ...prev,
      canvasElements: (prev.canvasElements || []).map((e) =>
        e.id === elemId ? { ...e, ...updates } : e
      ),
    }));
  };

  const handleAddElement = (type, defaultProps = {}) => {
    const newId = `${type}-${Date.now()}`;
    const isLandscape = formData.orientation === "landscape";
    const canvasWidth = isLandscape ? 420 : 265;
    const canvasHeight = isLandscape ? 265 : 420;

    const baseElem = {
      id: newId,
      type,
      content: defaultProps.content || "New Element",
      fieldKey: defaultProps.fieldKey || "",
      x: Math.round(canvasWidth / 2 - 50),
      y: Math.round(canvasHeight / 2 - 15),
      width: defaultProps.width || 120,
      height: defaultProps.height || 30,
      fontSize: defaultProps.fontSize || 12,
      fontWeight: defaultProps.fontWeight || "normal",
      fontStyle: "normal",
      color: defaultProps.color || formData.textColor || colors.idCard.text,
      backgroundColor: defaultProps.backgroundColor || "transparent",
      borderColor: defaultProps.borderColor || "transparent",
      borderWidth: defaultProps.borderWidth || 0,
      borderRadius: defaultProps.borderRadius || 0,
      textAlign: defaultProps.textAlign || "left",
      zIndex: (formData.canvasElements || []).length + 1,
    };

    setFormData((prev) => ({
      ...prev,
      canvasElements: [...(prev.canvasElements || []), baseElem],
    }));
    setSelectedElemId(newId);
    toast.success(`Added ${type} element to canvas`);
  };

  const handleDeleteElement = (elemId) => {
    setFormData((prev) => ({
      ...prev,
      canvasElements: (prev.canvasElements || []).filter((e) => e.id !== elemId),
    }));
    if (selectedElemId === elemId) setSelectedElemId(null);
    toast.success("Element deleted");
  };

  const handleDuplicateElement = (elem) => {
    const newId = `${elem.type}-${Date.now()}`;
    const duplicated = {
      ...elem,
      id: newId,
      x: elem.x + 10,
      y: elem.y + 10,
      zIndex: (formData.canvasElements || []).length + 1,
    };
    setFormData((prev) => ({
      ...prev,
      canvasElements: [...(prev.canvasElements || []), duplicated],
    }));
    setSelectedElemId(newId);
    toast.success("Element duplicated");
  };

  const handleMoveLayer = (elemId, direction) => {
    setFormData((prev) => {
      const elements = [...(prev.canvasElements || [])];
      const idx = elements.findIndex((e) => e.id === elemId);
      if (idx < 0) return prev;

      if (direction === "up" && idx < elements.length - 1) {
        const temp = elements[idx];
        elements[idx] = elements[idx + 1];
        elements[idx + 1] = temp;
      } else if (direction === "down" && idx > 0) {
        const temp = elements[idx];
        elements[idx] = elements[idx - 1];
        elements[idx - 1] = temp;
      }

      // Re-index zIndex
      const reindexed = elements.map((e, i) => ({ ...e, zIndex: i + 1 }));
      return { ...prev, canvasElements: reindexed };
    });
  };

  // Mouse Drag & Resize Handlers
  const handleMouseDown = (e, elemId, actionType = "move", handle = null) => {
    e.stopPropagation();
    setSelectedElemId(elemId);

    const elem = (formData.canvasElements || []).find((el) => el.id === elemId);
    if (!elem) return;

    setDragState({
      actionType,
      elemId,
      handle,
      startX: e.clientX,
      startY: e.clientY,
      origX: elem.x,
      origY: elem.y,
      origW: elem.width,
      origH: elem.height,
    });
  };

  const handleMouseMove = (e) => {
    if (!dragState) return;
    const { actionType, elemId, handle, startX, startY, origX, origY, origW, origH } = dragState;

    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;
    const snap = isGridSnap ? 5 : 1;

    if (actionType === "move") {
      let newX = Math.round((origX + deltaX) / snap) * snap;
      let newY = Math.round((origY + deltaY) / snap) * snap;
      updateElement(elemId, { x: newX, y: newY });
    } else if (actionType === "resize") {
      let newW = origW;
      let newH = origH;
      let newX = origX;
      let newY = origY;

      if (handle.includes("e")) newW = Math.max(10, Math.round((origW + deltaX) / snap) * snap);
      if (handle.includes("s")) newH = Math.max(10, Math.round((origH + deltaY) / snap) * snap);
      if (handle.includes("w")) {
        const possibleW = Math.max(10, Math.round((origW - deltaX) / snap) * snap);
        newX = origX + (origW - possibleW);
        newW = possibleW;
      }
      if (handle.includes("n")) {
        const possibleH = Math.max(10, Math.round((origH - deltaY) / snap) * snap);
        newY = origY + (origH - possibleH);
        newH = possibleH;
      }

      updateElement(elemId, { x: newX, y: newY, width: newW, height: newH });
    }
  };

  const handleMouseUp = () => {
    if (dragState) {
      setDragState(null);
    }
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragState]);

  const handleSave = async (andSetActive = false) => {
    if (!formData.name.trim()) {
      toast.error("Please enter a template name");
      return;
    }

    try {
      setSaving(true);
      const payload = {
        ...formData,
        isVisualDesignMode: true,
        ...(andSetActive && { isActive: true }),
      };

      if (selectedTemplateId === "NEW") {
        const created = await createTemplate(payload);
        if (created) fetchTemplates();
      } else {
        const updated = await updateTemplateById(selectedTemplateId, payload);
        if (updated) {
          if (andSetActive) await setActiveTemplateById(selectedTemplateId);
          fetchTemplates();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleSetActive = async () => {
    if (selectedTemplateId === "NEW") {
      await handleSave(true);
      return;
    }
    try {
      setSaving(true);
      const res = await setActiveTemplateById(selectedTemplateId);
      if (res) fetchTemplates();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (selectedTemplateId === "NEW") return;
    if (!confirm(`Are you sure you want to delete template "${formData.name}"?`)) return;
    try {
      setSaving(true);
      const success = await deleteTemplateById(selectedTemplateId);
      if (success) fetchTemplates();
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  const isLandscape = formData.orientation === "landscape";
  const canvasWidth = isLandscape ? 420 : 265;
  const canvasHeight = isLandscape ? 265 : 420;

  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <CommonHeader
          title="Visual ID Card Canvas Studio"
          description="Interactive drag & drop design tool. Add elements, position visually, customize fonts, shapes, and dynamic student/teacher placeholders."
        />

        {/* Top Control Bar */}
        <Card className="shadow-sm">
          <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <CreditCard className="h-5 w-5 text-red-700" />
              <Label className="text-sm font-bold whitespace-nowrap">Template:</Label>
              <Select value={selectedTemplateId} onValueChange={handleSelectTemplate}>
                <SelectTrigger className="w-64 h-9">
                  <SelectValue placeholder="Choose template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NEW">
                    <span className="font-semibold text-green-700">+ Create New Visual Template</span>
                  </SelectItem>
                  {templates.map((tmpl) => (
                    <SelectItem key={tmpl._id} value={tmpl._id}>
                      {tmpl.name} ({tmpl.targetType}){tmpl.isActive ? " ★ Active" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {formData.isActive ? (
                <Badge className="bg-green-100 text-green-800 border-green-300">
                  <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Active for {formData.targetType}
                </Badge>
              ) : (
                <Badge variant="outline" className="text-gray-500">
                  Inactive
                </Badge>
              )}
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <div className="flex items-center gap-2 mr-2 bg-gray-50 p-1.5 rounded-lg border">
                <Switch
                  checked={isGridSnap}
                  onCheckedChange={setIsGridSnap}
                  id="grid-snap-switch"
                />
                <Label htmlFor="grid-snap-switch" className="text-xs font-semibold flex items-center gap-1 cursor-pointer">
                  <Grid className="h-3.5 w-3.5 text-gray-600" /> Grid Snap (5px)
                </Label>
              </div>

              {selectedTemplateId !== "NEW" && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleDelete}
                  disabled={saving}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={handleSetActive}
                disabled={saving || formData.isActive}
                className="border-green-600 text-green-700 hover:bg-green-50"
              >
                <UserCheck className="h-4 w-4 mr-1.5" />
                {formData.isActive ? "Currently Active" : `Set Active for ${formData.targetType}s`}
              </Button>
              <Button
                size="sm"
                onClick={() => handleSave(false)}
                disabled={saving}
                className="bg-red-700 hover:bg-red-800 text-white shadow-sm"
              >
                <Save className="h-4 w-4 mr-1.5" />
                {saving ? "Saving..." : "Save Visual Design"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Visual Designer Layout: Left Elements Toolbox | Center Interactive Canvas | Right Properties Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: Elements Toolbox & Library */}
          <div className="lg:col-span-3 space-y-4">
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Plus className="h-4 w-4 text-red-700" /> Add Elements
                </CardTitle>
                <CardDescription className="text-xs">Click to add items to canvas</CardDescription>
              </CardHeader>
              <CardContent className="p-3">
                <Tabs defaultValue="placeholders" className="w-full">
                  <TabsList className="grid grid-cols-3 mb-3 h-8">
                    <TabsTrigger value="placeholders" className="text-[11px]">Fields</TabsTrigger>
                    <TabsTrigger value="media" className="text-[11px]">Media</TabsTrigger>
                    <TabsTrigger value="shapes" className="text-[11px]">Shapes</TabsTrigger>
                  </TabsList>

                  {/* Dynamic Fields Placeholders */}
                  <TabsContent value="placeholders" className="space-y-2 mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Student Name", fieldKey: "name", fontSize: 14, fontWeight: "bold", color: colors.idCard.primary })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <User className="h-3.5 w-3.5 mr-2 text-red-600" /> {`{Student/Teacher Name}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Adm No  :  2026-STU-042", fieldKey: "admissionNumber", fontSize: 10, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <CreditCard className="h-3.5 w-3.5 mr-2 text-blue-600" /> {`{Adm No / Emp ID}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Class     :  Grade 10-A", fieldKey: "className", fontSize: 10, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Building className="h-3.5 w-3.5 mr-2 text-green-600" /> {`{Class / Dept}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Father    :  Raju Kumar", fieldKey: "fatherName", fontSize: 10, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <User className="h-3.5 w-3.5 mr-2 text-amber-600" /> {`{Father Name}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "D.O.B     :  25-05-2006", fieldKey: "dob", fontSize: 10, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Calendar className="h-3.5 w-3.5 mr-2 text-purple-600" /> {`{Date of Birth}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Blood     :  B+", fieldKey: "bloodGroup", fontSize: 10, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Heart className="h-3.5 w-3.5 mr-2 text-rose-600" /> {`{Blood Group}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Contact :  +91 9876543210", fieldKey: "contact", fontSize: 10, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Phone className="h-3.5 w-3.5 mr-2 text-indigo-600" /> {`{Contact Phone}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("placeholder", { content: "Address :  New Delhi, India", fieldKey: "address", fontSize: 9, color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <MapPin className="h-3.5 w-3.5 mr-2 text-teal-600" /> {`{Address}`}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("text", { content: "Custom Text Label", fontSize: 11, fontWeight: "normal", color: colors.idCard.text })}
                      className="w-full justify-start text-xs h-8 border-gray-200 font-semibold"
                    >
                      <Type className="h-3.5 w-3.5 mr-2 text-gray-700" /> + Static Text Label
                    </Button>
                  </TabsContent>

                  {/* Media & Image Placeholders */}
                  <TabsContent value="media" className="space-y-2 mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("photo", { width: 72, height: 90, borderWidth: 2, borderColor: colors.idCard.primary, borderRadius: 8 })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <User className="h-3.5 w-3.5 mr-2 text-blue-600" /> Student/Teacher Photo
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("logo", { width: 36, height: 36, content: "LOGO" })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Building className="h-3.5 w-3.5 mr-2 text-amber-600" /> School Logo
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("qr", { width: 50, height: 50, content: "QR" })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <QrCode className="h-3.5 w-3.5 mr-2 text-slate-800" /> QR Verification Code
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("signature", { width: 80, height: 35, content: "SIGN" })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <FileSignature className="h-3.5 w-3.5 mr-2 text-red-700" /> Principal Signature
                    </Button>
                  </TabsContent>

                  {/* Shapes & Headers */}
                  <TabsContent value="shapes" className="space-y-2 mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("shape", { width: canvasWidth, height: 50, x: 0, y: 0, backgroundColor: colors.idCard.primary, borderRadius: 0 })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Square className="h-3.5 w-3.5 mr-2 text-red-600 fill-red-600" /> Banner Rect (Square)
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("shape", { width: 140, height: 40, backgroundColor: colors.idCard.secondary, borderRadius: 12 })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Square className="h-3.5 w-3.5 mr-2 text-amber-500 fill-amber-500 rounded-sm" /> Rounded Rect (Radius 12)
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("shape", { width: 100, height: 26, backgroundColor: colors.idCard.navy, borderRadius: 20 })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Square className="h-3.5 w-3.5 mr-2 text-blue-700 fill-blue-700 rounded-full" /> Pill Badge (Radius 20)
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("shape", { width: 60, height: 60, backgroundColor: colors.idCard.emerald, borderRadius: 9999 })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Square className="h-3.5 w-3.5 mr-2 text-emerald-600 fill-emerald-600 rounded-full" /> Circle Shape (Radius 999)
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAddElement("shape", { width: canvasWidth - 20, height: 2, x: 10, y: 60, backgroundColor: colors.idCard.divider, borderRadius: 1 })}
                      className="w-full justify-start text-xs h-8 border-gray-200"
                    >
                      <Sliders className="h-3.5 w-3.5 mr-2 text-gray-500" /> Horizontal Divider Line
                    </Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Global Card Setup */}
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-red-700" /> Card Setup
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 p-3">
                <div>
                  <Label className="text-xs font-semibold">Template Name *</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-8 text-xs mt-1"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs font-semibold">Target</Label>
                    <Select
                      value={formData.targetType}
                      onValueChange={(val) => setFormData({ ...formData, targetType: val })}
                    >
                      <SelectTrigger className="h-8 text-xs mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="STUDENT">Student</SelectItem>
                        <SelectItem value="TEACHER">Teacher</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-xs font-semibold">Orientation</Label>
                    <Select
                      value={formData.orientation}
                      onValueChange={(val) => setFormData({ ...formData, orientation: val })}
                    >
                      <SelectTrigger className="h-8 text-xs mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="landscape">Landscape</SelectItem>
                        <SelectItem value="portrait">Portrait</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-semibold">Font Family</Label>
                  <Select
                    value={formData.fontFamily || "Inter"}
                    onValueChange={(val) => setFormData({ ...formData, fontFamily: val })}
                  >
                    <SelectTrigger className="h-8 text-xs mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fontOptions.map((font) => (
                        <SelectItem key={font.value} value={font.value}>
                          {font.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label className="text-xs font-semibold">Card BG Color</Label>
                    <div className="flex items-center gap-1.5 mt-1">
                      <input
                        type="color"
                        value={formData.backgroundColor}
                        onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                        className="w-7 h-7 rounded border cursor-pointer shrink-0"
                      />
                      <Input
                        value={formData.backgroundColor}
                        onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                        className="h-7 text-[10px] font-mono p-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs font-semibold">Border Color</Label>
                    <div className="flex items-center gap-1.5 mt-1">
                      <input
                        type="color"
                        value={formData.secondaryColor}
                        onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                        className="w-7 h-7 rounded border cursor-pointer shrink-0"
                      />
                      <Input
                        value={formData.secondaryColor}
                        onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                        className="h-7 text-[10px] font-mono p-1"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-xs font-semibold">Background Watermark Image URL</Label>
                  <Input
                    value={formData.backgroundImageUrl || ""}
                    onChange={(e) => setFormData({ ...formData, backgroundImageUrl: e.target.value })}
                    placeholder="https://example.com/watermark.png"
                    className="h-8 text-[11px] font-mono mt-1"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* CENTER: Interactive Visual Drag & Drop Canvas */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-4">
            <Card className="shadow-md w-full bg-slate-900 text-white p-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Move className="h-4 w-4 text-amber-400" />
                <span>Drag element to move • Click corner handles to resize</span>
              </div>
              <Badge variant="outline" className="text-amber-400 border-amber-400 text-[10px]">
                Canvas {canvasWidth}px × {canvasHeight}px
              </Badge>
            </Card>

            {/* Interactive Canvas Board Container */}
            <div className="p-8 bg-slate-200/80 rounded-2xl shadow-inner border border-slate-300 flex items-center justify-center min-h-[480px] w-full overflow-auto">
              <div
                ref={canvasRef}
                id="canvas-bg-board"
                onClick={(e) => {
                  if (e.target === canvasRef.current || e.target.id === "canvas-bg-board") {
                    setSelectedElemId(null);
                  }
                }}
                className="relative transition-all shadow-2xl rounded-xl border-2 select-none overflow-hidden"
                style={{
                  width: `${canvasWidth}px`,
                  height: `${canvasHeight}px`,
                  backgroundColor: formData.backgroundColor,
                  ...(formData.backgroundImageUrl && {
                    backgroundImage: `url('${formData.backgroundImageUrl}')`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }),
                  borderColor: formData.secondaryColor,
                  fontFamily: `'${formData.fontFamily || "Inter"}', sans-serif`,
                }}
              >
                {/* Visual Grid Lines if Snap Active */}
                {isGridSnap && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(${colors.idCard.gridDot} 1px, transparent 1px)`,
                      backgroundSize: `10px 10px`,
                    }}
                  />
                )}

                {/* Render Canvas Elements */}
                {(formData.canvasElements || []).map((elem) => {
                  const isSelected = elem.id === selectedElemId;

                  return (
                    <div
                      key={elem.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedElemId(elem.id);
                      }}
                      onMouseDown={(e) => handleMouseDown(e, elem.id, "move")}
                      className={`absolute group cursor-move transition-shadow ${
                        isSelected ? "ring-2 ring-blue-600 ring-offset-1 z-50" : "hover:ring-1 hover:ring-blue-400"
                      }`}
                      style={{
                        left: `${elem.x}px`,
                        top: `${elem.y}px`,
                        width: `${elem.width}px`,
                        height: `${elem.height}px`,
                        zIndex: elem.zIndex || 1,
                        fontSize: `${elem.fontSize || 12}px`,
                        fontWeight: elem.fontWeight || "normal",
                        fontStyle: elem.fontStyle || "normal",
                        color: elem.color || formData.textColor || colors.idCard.text,
                        backgroundColor: elem.backgroundColor || "transparent",
                        border: elem.borderWidth ? `${elem.borderWidth}px solid ${elem.borderColor}` : "none",
                        borderRadius: `${elem.borderRadius || 0}px`,
                        textAlign: elem.textAlign || "left",
                        opacity: elem.opacity !== undefined ? elem.opacity : 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent:
                          elem.textAlign === "center"
                            ? "center"
                            : elem.textAlign === "right"
                            ? "flex-end"
                            : "flex-start",
                        overflow: "hidden",
                        boxSizing: "border-box",
                        padding: "0 2px",
                      }}
                    >
                      {/* Element Content Render */}
                      {elem.type === "photo" ? (
                        <div className="w-full h-full bg-slate-200 flex flex-col items-center justify-center text-slate-400 text-xs font-bold border border-slate-300">
                          <User className="h-8 w-8 text-slate-500" />
                          <span className="text-[9px]">PHOTO</span>
                        </div>
                      ) : elem.type === "logo" ? (
                        <div className="w-full h-full bg-white flex items-center justify-center text-red-700 font-extrabold text-[10px] border border-amber-400 p-1">
                          <Building className="h-4 w-4 mr-1 text-red-700" /> LOGO
                        </div>
                      ) : elem.type === "qr" ? (
                        <div className="w-full h-full bg-white flex items-center justify-center p-1 border border-slate-300">
                          <QrCode className="w-full h-full text-slate-800" />
                        </div>
                      ) : elem.type === "signature" ? (
                        <div className="w-full h-full flex flex-col items-center justify-center text-center">
                          <span className="font-serif italic font-bold text-xs text-red-800">Signature</span>
                          <span className="text-[7px] border-t border-slate-400 w-full pt-0.5 mt-0.5">Authorized</span>
                        </div>
                      ) : elem.type === "shape" ? (
                        <div className="w-full h-full" />
                      ) : (
                        <span className="truncate w-full">{elem.content}</span>
                      )}

                      {/* Selected Element Controls & Resize Handles */}
                      {isSelected && (
                        <>
                          <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white text-[8px] px-1 rounded font-mono shadow-xs pointer-events-none">
                            {elem.width}×{elem.height}
                          </div>

                          {/* 4 Corner Resize Handles */}
                          {["nw", "ne", "se", "sw"].map((handle) => (
                            <div
                              key={handle}
                              onMouseDown={(e) => handleMouseDown(e, elem.id, "resize", handle)}
                              className={`absolute w-2.5 h-2.5 bg-white border-2 border-blue-600 rounded-full cursor-${handle}-resize z-50 ${
                                handle.includes("n") ? "-top-1.5" : "-bottom-1.5"
                              } ${handle.includes("w") ? "-left-1.5" : "-right-1.5"}`}
                            />
                          ))}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT: Selected Element Inspector & Layer Manager */}
          <div className="lg:col-span-3 sticky top-6 self-start space-y-4">
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-blue-600" /> Element Inspector
                </CardTitle>
                <CardDescription className="text-xs">
                  {selectedElement ? `Editing: ${selectedElement.id}` : "Click an element on canvas to edit properties"}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-3 space-y-3">
                {selectedElement ? (
                  <>
                    {/* Content / Text */}
                    {selectedElement.type !== "photo" &&
                      selectedElement.type !== "qr" &&
                      selectedElement.type !== "logo" &&
                      selectedElement.type !== "signature" && (
                        <div>
                          <Label className="text-xs font-semibold">Content Text</Label>
                          <Input
                            value={selectedElement.content}
                            onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                            className="h-8 text-xs mt-1"
                          />
                        </div>
                      )}

                    {/* Coordinates X, Y, W, H */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-[11px] font-semibold">X Position</Label>
                        <Input
                          type="number"
                          value={selectedElement.x}
                          onChange={(e) => updateElement(selectedElement.id, { x: Number(e.target.value) })}
                          className="h-7 text-xs mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-[11px] font-semibold">Y Position</Label>
                        <Input
                          type="number"
                          value={selectedElement.y}
                          onChange={(e) => updateElement(selectedElement.id, { y: Number(e.target.value) })}
                          className="h-7 text-xs mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-[11px] font-semibold">Width (px)</Label>
                        <Input
                          type="number"
                          value={selectedElement.width}
                          onChange={(e) => updateElement(selectedElement.id, { width: Number(e.target.value) })}
                          className="h-7 text-xs mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-[11px] font-semibold">Height (px)</Label>
                        <Input
                          type="number"
                          value={selectedElement.height}
                          onChange={(e) => updateElement(selectedElement.id, { height: Number(e.target.value) })}
                          className="h-7 text-xs mt-1"
                        />
                      </div>
                    </div>

                    {/* Font Size & Color for Text */}
                    {selectedElement.type !== "shape" && (
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-[11px] font-semibold">Font Size</Label>
                          <Input
                            type="number"
                            value={selectedElement.fontSize || 12}
                            onChange={(e) => updateElement(selectedElement.id, { fontSize: Number(e.target.value) })}
                            className="h-7 text-xs mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-[11px] font-semibold">Text Color</Label>
                          <div className="flex items-center gap-1.5 mt-1">
                            <input
                              type="color"
                              value={selectedElement.color || colors.idCard.text}
                              onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                              className="w-6 h-6 rounded border cursor-pointer shrink-0"
                            />
                            <Input
                              value={selectedElement.color || colors.idCard.text}
                              onChange={(e) => updateElement(selectedElement.id, { color: e.target.value })}
                              className="h-7 text-[10px] font-mono p-1"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Alignment & Weight */}
                    {selectedElement.type !== "shape" && (
                      <div className="flex items-center justify-between gap-2 pt-1 border-t">
                        <Label className="text-[11px] font-semibold">Align:</Label>
                        <div className="flex border rounded p-0.5 bg-gray-50">
                          <button
                            type="button"
                            onClick={() => updateElement(selectedElement.id, { textAlign: "left" })}
                            className={`p-1 rounded ${selectedElement.textAlign === "left" ? "bg-white shadow-2xs font-bold" : ""}`}
                          >
                            <AlignLeft className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateElement(selectedElement.id, { textAlign: "center" })}
                            className={`p-1 rounded ${selectedElement.textAlign === "center" ? "bg-white shadow-2xs font-bold" : ""}`}
                          >
                            <AlignCenter className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateElement(selectedElement.id, { textAlign: "right" })}
                            className={`p-1 rounded ${selectedElement.textAlign === "right" ? "bg-white shadow-2xs font-bold" : ""}`}
                          >
                            <AlignRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Background & Border */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                      <div>
                        <Label className="text-[11px] font-semibold">BG Color</Label>
                        <div className="flex items-center gap-1 mt-1">
                          <input
                            type="color"
                            value={selectedElement.backgroundColor === "transparent" ? colors.white : selectedElement.backgroundColor}
                            onChange={(e) => updateElement(selectedElement.id, { backgroundColor: e.target.value })}
                            className="w-6 h-6 rounded border cursor-pointer shrink-0"
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateElement(selectedElement.id, { backgroundColor: "transparent" })}
                            className="h-6 text-[9px] px-1"
                          >
                            Clear
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label className="text-[11px] font-semibold">Border Color</Label>
                        <div className="flex items-center gap-1 mt-1">
                          <input
                            type="color"
                            value={selectedElement.borderColor === "transparent" ? colors.idCard.primary : selectedElement.borderColor}
                            onChange={(e) => updateElement(selectedElement.id, { borderColor: e.target.value })}
                            className="w-6 h-6 rounded border cursor-pointer shrink-0"
                          />
                          <Input
                            type="number"
                            placeholder="Width"
                            value={selectedElement.borderWidth || 0}
                            onChange={(e) => updateElement(selectedElement.id, { borderWidth: Number(e.target.value) })}
                            className="h-6 text-[10px] w-12 p-1"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Border Radius Control */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                      <div>
                        <Label className="text-[11px] font-semibold">Border Radius (px)</Label>
                        <Input
                          type="number"
                          min={0}
                          max={9999}
                          value={selectedElement.borderRadius || 0}
                          onChange={(e) => updateElement(selectedElement.id, { borderRadius: Number(e.target.value) })}
                          className="h-7 text-xs mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-[11px] font-semibold block mb-1">Quick Corner</Label>
                        <div className="flex gap-1">
                          <Button
                            size="sm"
                            type="button"
                            variant="outline"
                            onClick={() => updateElement(selectedElement.id, { borderRadius: 0 })}
                            className={`h-6 text-[9px] px-1.5 flex-1 ${selectedElement.borderRadius === 0 ? "bg-blue-50 border-blue-400 font-bold" : ""}`}
                          >
                            Square
                          </Button>
                          <Button
                            size="sm"
                            type="button"
                            variant="outline"
                            onClick={() => updateElement(selectedElement.id, { borderRadius: 8 })}
                            className={`h-6 text-[9px] px-1.5 flex-1 ${selectedElement.borderRadius === 8 ? "bg-blue-50 border-blue-400 font-bold" : ""}`}
                          >
                            Rounded
                          </Button>
                          <Button
                            size="sm"
                            type="button"
                            variant="outline"
                            onClick={() => updateElement(selectedElement.id, { borderRadius: 9999 })}
                            className={`h-6 text-[9px] px-1.5 flex-1 ${selectedElement.borderRadius === 9999 ? "bg-blue-50 border-blue-400 font-bold" : ""}`}
                          >
                            Circle
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Layer & Actions */}
                    <div className="pt-2 border-t flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMoveLayer(selectedElement.id, "up")}
                          className="h-7 text-[10px] px-2"
                        >
                          <ArrowUp className="h-3 w-3 mr-1" /> Forward
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMoveLayer(selectedElement.id, "down")}
                          className="h-7 text-[10px] px-2"
                        >
                          <ArrowDown className="h-3 w-3 mr-1" /> Backward
                        </Button>
                      </div>

                      <div className="flex items-center gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDuplicateElement(selectedElement)}
                          className="h-7 w-7 p-0"
                        >
                          <Copy className="h-3.5 w-3.5 text-blue-600" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteElement(selectedElement.id)}
                          className="h-7 w-7 p-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-gray-500 text-center py-6 border border-dashed rounded-lg">
                    Select an element on canvas to modify its properties, position, size, and style.
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Layer Hierarchy List */}
            <Card className="shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold flex items-center gap-2">
                  <Layers className="h-3.5 w-3.5 text-gray-700" /> Canvas Layers ({(formData.canvasElements || []).length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 max-h-48 overflow-y-auto space-y-1">
                {(formData.canvasElements || [])
                  .slice()
                  .reverse()
                  .map((elem) => (
                    <div
                      key={elem.id}
                      onClick={() => setSelectedElemId(elem.id)}
                      className={`flex items-center justify-between p-1.5 rounded text-xs cursor-pointer ${
                        elem.id === selectedElemId ? "bg-blue-50 text-blue-700 font-bold border border-blue-200" : "hover:bg-gray-100"
                      }`}
                    >
                      <span className="truncate max-w-[150px]">
                        {elem.type === "placeholder" || elem.type === "text" ? elem.content : elem.type.toUpperCase()}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-[9px] text-gray-400 font-mono">z:{elem.zIndex}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteElement(elem.id);
                          }}
                          className="h-5 w-5 p-0 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
