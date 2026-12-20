/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  CheckCircle2,
  CopyPlus,
  CreditCard,
  GraduationCap,
  Save,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  createTemplate,
  deleteTemplateById,
  getTemplates,
  setActiveTemplateById,
  updateTemplateById,
} from "@/services/idCardTemplate.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import CommonHeader from "@/components/common/CommonHeader";
import { useQueryParam } from "@/hooks/useSearchQueryState";
import { colors } from "@/theme";
import {
  ID_CARD_COLOR_THEMES,
  buildLayoutPreset,
  clampElementsToOrientation,
  getCanvasDimensions,
} from "@/components/admin/ids/designer/idCardPresets";
import DesignerToolboxPanel from "@/components/admin/ids/designer/DesignerToolboxPanel";
import DesignerCanvasStage from "@/components/admin/ids/designer/DesignerCanvasStage";
import DesignerInspectorPanel from "@/components/admin/ids/designer/DesignerInspectorPanel";

function createDefaultForm(targetType = "STUDENT", layoutId = "classic-landscape") {
  const preset = buildLayoutPreset(layoutId, targetType, ID_CARD_COLOR_THEMES[0]);
  return {
    name: targetType === "TEACHER" ? "Teacher ID Card" : "Interactive Visual ID Card",
    targetType,
    orientation: preset.orientation,
    isVisualDesignMode: true,
    canvasElements: preset.elements,
    layoutStyle: "classic",
    textAlignment: "key_value",
    fontFamily: "Inter",
    backgroundImageUrl: "",
    customCss: "",
    isActive: false,
    primaryColor: preset.primaryColor,
    secondaryColor: preset.secondaryColor,
    backgroundColor: preset.backgroundColor,
    textColor: preset.textColor,
    headerTitle: "",
    headerSubtitle:
      targetType === "TEACHER" ? "FACULTY IDENTITY CARD" : "STUDENT IDENTITY CARD",
    validityText: "Session 2026-27",
    signatureTitle: "Principal Signature",
    customFooter: "Property of School. Please return if found.",
  };
}

export default function AdminIdCardDesigner() {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTemplateId, setSelectedTemplateId] = useQueryParam("template", "NEW");
  const [formData, setFormData] = useState(() => createDefaultForm("STUDENT"));
  const [saving, setSaving] = useState(false);
  const [selectedElemId, setSelectedElemId] = useState(null);
  const [isGridSnap, setIsGridSnap] = useState(true);
  const [showTagNames, setShowTagNames] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [activeColorThemeId, setActiveColorThemeId] = useState("crimson");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Atomic Undo / Redo history
  const [historyState, setHistoryState] = useState({ stack: [], index: -1 });
  const history = historyState.stack;
  const historyIndex = historyState.index;

  // Dragging & Resizing state
  const [dragState, setDragState] = useState(null);
  const [snapGuides, setSnapGuides] = useState({ x: false, y: false });
  const canvasRef = useRef(null);

  const pushSnapshot = (nextForm) => {
    setHistoryState((prev) => {
      const sliced = prev.stack.slice(0, prev.index + 1);
      const updated = [...sliced, nextForm].slice(-40);
      return { stack: updated, index: updated.length - 1 };
    });
  };

  const applyFormChange = (updater, recordHistory = true) => {
    setFormData((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      if (recordHistory) {
        pushSnapshot(next);
      }
      return next;
    });
  };

  const handleUndo = () => {
    if (historyState.index <= 0) return;
    const nextIdx = historyState.index - 1;
    const snapshot = historyState.stack[nextIdx];
    setHistoryState((prev) => ({ ...prev, index: nextIdx }));
    setFormData(snapshot);
  };

  const handleRedo = () => {
    if (historyState.index >= historyState.stack.length - 1) return;
    const nextIdx = historyState.index + 1;
    const snapshot = historyState.stack[nextIdx];
    setHistoryState((prev) => ({ ...prev, index: nextIdx }));
    setFormData(snapshot);
  };

  // Load Google Font dynamically for preview fidelity
  useEffect(() => {
    const fontName = formData.fontFamily || "Inter";
    const existingLink = document.getElementById("id-card-preview-font");
    if (existingLink) existingLink.remove();
    const link = document.createElement("link");
    link.id = "id-card-preview-font";
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      fontName
    )}:wght@400;600;700;800&display=swap`;
    document.head.appendChild(link);
  }, [formData.fontFamily]);

  const hydrateTemplate = (template) => {
    const defaultStarter = createDefaultForm(template?.targetType || "STUDENT");
    const resolved = template
      ? {
          ...defaultStarter,
          ...template,
          canvasElements:
            template.canvasElements && template.canvasElements.length > 0
              ? template.canvasElements
              : defaultStarter.canvasElements,
        }
      : defaultStarter;
    setFormData(resolved);
    setHistoryState({ stack: [resolved], index: 0 });
    setSelectedElemId(null);
  };

  const fetchTemplates = async (preferredId = null) => {
    try {
      setLoading(true);
      const data = await getTemplates();
      const safeTemplates = data || [];
      setTemplates(safeTemplates);

      const targetId =
        preferredId ||
        (selectedTemplateId &&
        selectedTemplateId !== "NEW" &&
        safeTemplates.some((t) => t._id === selectedTemplateId)
          ? selectedTemplateId
          : null);

      if (targetId) {
        const match = safeTemplates.find((t) => t._id === targetId);
        if (match) {
          setSelectedTemplateId(match._id);
          hydrateTemplate(match);
          return;
        }
      }

      if (safeTemplates.length > 0 && selectedTemplateId !== "NEW") {
        setSelectedTemplateId(safeTemplates[0]._id);
        hydrateTemplate(safeTemplates[0]);
      } else if (safeTemplates.length > 0 && !preferredId) {
        setSelectedTemplateId(safeTemplates[0]._id);
        hydrateTemplate(safeTemplates[0]);
      } else {
        setSelectedTemplateId("NEW");
        hydrateTemplate(null);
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
      hydrateTemplate(null);
    } else {
      const found = templates.find((t) => t._id === templateId);
      if (found) hydrateTemplate(found);
    }
  };

  const { width: canvasWidth, height: canvasHeight } = getCanvasDimensions(
    formData.orientation
  );

  const selectedElement = (formData.canvasElements || []).find(
    (e) => e.id === selectedElemId
  );

  const updateElement = (elemId, updates, recordHistory = true) => {
    applyFormChange(
      (prev) => ({
        ...prev,
        canvasElements: (prev.canvasElements || []).map((e) =>
          e.id === elemId ? { ...e, ...updates } : e
        ),
      }),
      recordHistory
    );
  };

  const handleAddElement = (type, defaultProps = {}) => {
    const newId = `${type}-${Date.now()}`;
    const existingCount = (formData.canvasElements || []).length;
    // Offset slightly on each insert so beginners immediately notice newly added items
    const offset = (existingCount % 5) * 12;

    const baseElem = {
      id: newId,
      type,
      content: defaultProps.content ?? "New Element",
      fieldKey: defaultProps.fieldKey || "",
      x:
        defaultProps.x !== undefined
          ? defaultProps.x
          : Math.max(10, Math.round(canvasWidth / 2 - 60 + offset / 2)),
      y:
        defaultProps.y !== undefined
          ? defaultProps.y
          : Math.max(10, Math.min(canvasHeight - 36, Math.round(canvasHeight / 2 - 15 + offset))),
      width: defaultProps.width || 140,
      height: defaultProps.height || 26,
      fontSize: defaultProps.fontSize || 12,
      fontWeight: defaultProps.fontWeight || "normal",
      fontStyle: "normal",
      color: defaultProps.color || formData.textColor || colors.idCard.text,
      backgroundColor: defaultProps.backgroundColor || "transparent",
      borderColor: defaultProps.borderColor || "transparent",
      borderWidth: defaultProps.borderWidth || 0,
      borderRadius: defaultProps.borderRadius || 0,
      textAlign: defaultProps.textAlign || "left",
      zIndex: existingCount + 1,
    };

    applyFormChange((prev) => ({
      ...prev,
      canvasElements: [...(prev.canvasElements || []), baseElem],
    }));
    setSelectedElemId(newId);
    toast.success(`Added ${defaultProps.fieldKey || type} to canvas`);
  };

  const handleDeleteElement = (elemId) => {
    applyFormChange((prev) => ({
      ...prev,
      canvasElements: (prev.canvasElements || []).filter((e) => e.id !== elemId),
    }));
    if (selectedElemId === elemId) setSelectedElemId(null);
  };

  const handleDuplicateElement = (elem) => {
    const newId = `${elem.type}-${Date.now()}`;
    const duplicated = {
      ...elem,
      id: newId,
      x: Math.min(canvasWidth - (elem.width || 40), (elem.x || 0) + 10),
      y: Math.min(canvasHeight - (elem.height || 20), (elem.y || 0) + 10),
      zIndex: (formData.canvasElements || []).length + 1,
    };
    applyFormChange((prev) => ({
      ...prev,
      canvasElements: [...(prev.canvasElements || []), duplicated],
    }));
    setSelectedElemId(newId);
  };

  const handleMoveLayer = (elemId, direction) => {
    applyFormChange((prev) => {
      const elements = [...(prev.canvasElements || [])];
      const idx = elements.findIndex((e) => e.id === elemId);
      if (idx < 0) return prev;

      if (direction === "up" && idx < elements.length - 1) {
        [elements[idx], elements[idx + 1]] = [elements[idx + 1], elements[idx]];
      } else if (direction === "down" && idx > 0) {
        [elements[idx], elements[idx - 1]] = [elements[idx - 1], elements[idx]];
      }

      return {
        ...prev,
        canvasElements: elements.map((e, i) => ({ ...e, zIndex: i + 1 })),
      };
    });
  };

  const handleApplyStarterLayout = (layoutId) => {
    const activePalette =
      ID_CARD_COLOR_THEMES.find((t) => t.id === activeColorThemeId) ||
      ID_CARD_COLOR_THEMES[0];
    const preset = buildLayoutPreset(layoutId, formData.targetType, activePalette);
    applyFormChange((prev) => ({
      ...prev,
      orientation: preset.orientation,
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      backgroundColor: preset.backgroundColor,
      textColor: preset.textColor,
      canvasElements: preset.elements,
    }));
    setSelectedElemId(null);
    toast.success("Starter layout applied! Click any element to customize.");
  };

  const handleApplyColorTheme = (palette) => {
    setActiveColorThemeId(palette.id);
    const oldPrimary = formData.primaryColor;
    const oldSecondary = formData.secondaryColor;

    applyFormChange((prev) => ({
      ...prev,
      primaryColor: palette.primary,
      secondaryColor: palette.secondary,
      backgroundColor: palette.surface,
      textColor: palette.text,
      canvasElements: (prev.canvasElements || []).map((elem) => {
        const next = { ...elem };
        if (elem.backgroundColor === oldPrimary) next.backgroundColor = palette.primary;
        if (elem.backgroundColor === oldSecondary) next.backgroundColor = palette.secondary;
        if (elem.borderColor === oldPrimary) next.borderColor = palette.primary;
        if (elem.borderColor === oldSecondary) next.borderColor = palette.secondary;
        if (elem.color === oldPrimary) next.color = palette.primary;
        if (elem.color === oldSecondary) next.color = palette.secondary;
        return next;
      }),
    }));
    toast.success(`Applied "${palette.name}" color palette`);
  };

  const handleOrientationChange = (nextOrientation) => {
    if (nextOrientation === formData.orientation) return;
    applyFormChange((prev) => ({
      ...prev,
      orientation: nextOrientation,
      canvasElements: clampElementsToOrientation(prev.canvasElements, nextOrientation),
    }));
    toast.info(
      `Switched to ${nextOrientation} mode. Tip: check "Layouts" on the left for ${nextOrientation} presets!`
    );
  };

  const handleTargetTypeChange = (nextTargetType) => {
    applyFormChange((prev) => ({
      ...prev,
      targetType: nextTargetType,
      headerSubtitle:
        !prev.headerSubtitle ||
        prev.headerSubtitle.includes("STUDENT IDENTITY") ||
        prev.headerSubtitle.includes("FACULTY IDENTITY")
          ? nextTargetType === "TEACHER"
            ? "FACULTY IDENTITY CARD"
            : "STUDENT IDENTITY CARD"
          : prev.headerSubtitle,
    }));
  };

  // Drag & Resize Interaction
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
    const { actionType, elemId, handle, startX, startY, origX, origY, origW, origH } =
      dragState;

    const deltaX = (e.clientX - startX) / zoom;
    const deltaY = (e.clientY - startY) / zoom;
    const snap = isGridSnap ? 5 : 1;

    if (actionType === "move") {
      let newX = Math.round((origX + deltaX) / snap) * snap;
      let newY = Math.round((origY + deltaY) / snap) * snap;

      const centerXDiff = Math.abs(newX + origW / 2 - canvasWidth / 2);
      const centerYDiff = Math.abs(newY + origH / 2 - canvasHeight / 2);

      let guideX = false;
      let guideY = false;

      if (centerXDiff <= 4) {
        newX = Math.round(canvasWidth / 2 - origW / 2);
        guideX = true;
      }
      if (centerYDiff <= 4) {
        newY = Math.round(canvasHeight / 2 - origH / 2);
        guideY = true;
      }

      setSnapGuides({ x: guideX, y: guideY });
      updateElement(elemId, { x: newX, y: newY }, false);
    } else if (actionType === "resize") {
      let newW = origW;
      let newH = origH;
      let newX = origX;
      let newY = origY;

      if (handle.includes("e"))
        newW = Math.max(10, Math.round((origW + deltaX) / snap) * snap);
      if (handle.includes("s"))
        newH = Math.max(10, Math.round((origH + deltaY) / snap) * snap);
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

      updateElement(elemId, { x: newX, y: newY, width: newW, height: newH }, false);
    }
  };

  const handleMouseUp = () => {
    if (dragState) {
      setDragState(null);
      setSnapGuides({ x: false, y: false });
      pushSnapshot(formData);
    }
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [dragState, zoom, isGridSnap, formData]);

  // Keyboard shortcuts (Undo, Redo, Arrow nudge, Delete, Escape)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }

      if (!selectedElement) return;

      if (e.key === "Escape") {
        setSelectedElemId(null);
      } else if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        handleDeleteElement(selectedElement.id);
      } else if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        const step = e.shiftKey ? 5 : 1;
        const patch = {};
        if (e.key === "ArrowLeft") patch.x = (selectedElement.x || 0) - step;
        if (e.key === "ArrowRight") patch.x = (selectedElement.x || 0) + step;
        if (e.key === "ArrowUp") patch.y = (selectedElement.y || 0) - step;
        if (e.key === "ArrowDown") patch.y = (selectedElement.y || 0) + step;
        updateElement(selectedElement.id, patch);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedElement, historyIndex, history]);

  const handleSave = async (andSetActive = false) => {
    if (!formData.name?.trim()) {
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
        if (created) await fetchTemplates(created._id);
      } else {
        const updated = await updateTemplateById(selectedTemplateId, payload);
        if (updated) {
          if (andSetActive) await setActiveTemplateById(selectedTemplateId);
          await fetchTemplates(selectedTemplateId);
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
      if (res) await fetchTemplates(selectedTemplateId);
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicateTemplate = () => {
    setSelectedTemplateId("NEW");
    applyFormChange((prev) => ({
      ...prev,
      _id: undefined,
      name: `${prev.name || "Template"} (Copy)`,
      isActive: false,
    }));
    toast.success("Cloned into a new draft template. Click Save Design to store it.");
  };

  const handleConfirmDelete = async () => {
    if (selectedTemplateId === "NEW") return;
    try {
      setSaving(true);
      const success = await deleteTemplateById(selectedTemplateId);
      if (success) {
        setIsDeleteDialogOpen(false);
        await fetchTemplates("NEW");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-[1440px] mx-auto space-y-5">
        <CommonHeader
          title="ID Card Design Studio"
          description="Pick a ready-made layout or drag, resize, and customize student & teacher ID cards visually."
          elements={[
            <Button
              key="student-ids"
              variant="outline"
              size="sm"
              onClick={() => navigate("/school/id-cards/students")}
              className="gap-1.5"
            >
              <GraduationCap className="h-4 w-4" />
              Student IDs
            </Button>,
            <Button
              key="teacher-ids"
              variant="outline"
              size="sm"
              onClick={() => navigate("/school/id-cards/teachers")}
              className="gap-1.5"
            >
              <Users className="h-4 w-4" />
              Teacher IDs
            </Button>,
          ]}
        />

        {/* Top Studio Toolbar */}
        <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0">
          <CardContent className="p-3.5 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <CreditCard className="h-5 w-5 text-[var(--color-primary)] shrink-0" />
              <Label className="text-xs font-bold uppercase tracking-wide text-gray-500">
                Template
              </Label>
              <Select
                value={selectedTemplateId || "NEW"}
                onValueChange={handleSelectTemplate}
              >
                <SelectTrigger className="w-60 sm:w-72 h-9 bg-white">
                  <SelectValue placeholder="Choose template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="NEW">
                    + Create New ID Card Template
                  </SelectItem>
                  {templates.map((tmpl) => (
                    <SelectItem key={tmpl._id} value={tmpl._id}>
                      {tmpl.name} ({tmpl.targetType})
                      {tmpl.isActive ? " ★ Active" : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {formData.isActive ? (
                <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Active for {formData.targetType}
                </Badge>
              ) : (
                <Badge variant="outline" className="text-gray-600 bg-gray-50">
                  Draft ({formData.targetType})
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 justify-end">
              {selectedTemplateId !== "NEW" && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setIsDeleteDialogOpen(true)}
                    disabled={saving}
                    className="text-red-600 border-red-200 hover:bg-red-50"
                    aria-label="Delete Template"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleDuplicateTemplate}
                    disabled={saving}
                    className="gap-1.5"
                  >
                    <CopyPlus className="h-4 w-4" />
                    Duplicate
                  </Button>
                </>
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleSetActive}
                disabled={saving || formData.isActive}
                className="gap-1.5 border-emerald-600 text-emerald-700 hover:bg-emerald-50"
              >
                <UserCheck className="h-4 w-4" />
                {formData.isActive
                  ? "Active Template"
                  : `Set Active for ${formData.targetType}s`}
              </Button>

              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => handleSave(false)}
                disabled={saving}
                className="gap-1.5"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving..." : "Save Design"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 3-Pane Studio Workspace: Left Toolbox | Center Interactive Canvas | Right Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-3">
            <DesignerToolboxPanel
              canvasWidth={canvasWidth}
              activeColorThemeId={activeColorThemeId}
              targetType={formData.targetType}
              onApplyStarterLayout={handleApplyStarterLayout}
              onApplyColorTheme={handleApplyColorTheme}
              onAddElement={handleAddElement}
            />
          </div>

          <div className="lg:col-span-6">
            <DesignerCanvasStage
              canvasRef={canvasRef}
              formData={formData}
              canvasWidth={canvasWidth}
              canvasHeight={canvasHeight}
              selectedElemId={selectedElemId}
              selectedElement={selectedElement}
              isGridSnap={isGridSnap}
              setIsGridSnap={setIsGridSnap}
              showTagNames={showTagNames}
              setShowTagNames={setShowTagNames}
              zoom={zoom}
              setZoom={setZoom}
              canUndo={historyIndex > 0}
              canRedo={historyIndex < history.length - 1}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onOrientationChange={handleOrientationChange}
              onSelectElement={setSelectedElemId}
              onMouseDown={handleMouseDown}
              onUpdateElement={updateElement}
              onMoveLayer={handleMoveLayer}
              onDuplicateElement={handleDuplicateElement}
              onDeleteElement={handleDeleteElement}
              snapGuides={snapGuides}
            />
          </div>

          <div className="lg:col-span-3">
            <DesignerInspectorPanel
              formData={formData}
              setFormData={setFormData}
              selectedElement={selectedElement}
              selectedElemId={selectedElemId}
              onSelectElement={setSelectedElemId}
              onUpdateElement={updateElement}
              onMoveLayer={handleMoveLayer}
              onDuplicateElement={handleDuplicateElement}
              onDeleteElement={handleDeleteElement}
              onOrientationChange={handleOrientationChange}
              onTargetTypeChange={handleTargetTypeChange}
            />
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete ID Card Template?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete{" "}
                <span className="font-semibold text-gray-900">
                  {formData.name}
                </span>
                ? Generated cards using this layout will revert to the remaining active template.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleConfirmDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
