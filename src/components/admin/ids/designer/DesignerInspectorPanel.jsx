import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowUp,
  Bold,
  Copy,
  FileSignature,
  Image as ImageIcon,
  Italic,
  Layers,
  QrCode,
  Sliders,
  Sparkles,
  Square,
  Trash2,
  Type,
  User,
} from "lucide-react";
import { colors } from "@/theme";
import {
  DYNAMIC_FIELD_CATALOG,
  FONT_OPTIONS,
  SWATCH_COLORS,
} from "./idCardPresets";

function LayerIcon({ type }) {
  if (type === "photo") return <User className="h-3.5 w-3.5 text-blue-600 shrink-0" />;
  if (type === "qr") return <QrCode className="h-3.5 w-3.5 text-slate-700 shrink-0" />;
  if (type === "logo") return <ImageIcon className="h-3.5 w-3.5 text-amber-600 shrink-0" />;
  if (type === "signature") return <FileSignature className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />;
  if (type === "shape" || type === "divider") return <Square className="h-3.5 w-3.5 text-emerald-600 shrink-0" />;
  return <Type className="h-3.5 w-3.5 text-gray-600 shrink-0" />;
}

export default function DesignerInspectorPanel({
  formData,
  setFormData,
  selectedElement,
  selectedElemId,
  onSelectElement,
  onUpdateElement,
  onMoveLayer,
  onDuplicateElement,
  onDeleteElement,
  onOrientationChange,
  onTargetTypeChange,
}) {
  const layers = (formData.canvasElements || []).slice().reverse();
  const isTextOrPlaceholder =
    selectedElement &&
    !["photo", "qr", "logo", "signature", "shape", "divider"].includes(
      selectedElement.type
    );

  return (
    <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0 overflow-hidden sticky top-4">
      <CardHeader className="px-4 py-3 border-b border-gray-100 bg-gray-50/70">
        <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900">
          <Sliders className="h-4 w-4 text-[var(--color-primary)]" />
          Inspector & Card Setup
        </CardTitle>
        <CardDescription className="text-xs">
          {selectedElement
            ? `Selected: ${selectedElement.fieldKey || selectedElement.type}`
            : "Configure active element, layers, or card settings"}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-3">
        <Tabs defaultValue="properties" className="w-full">
          <TabsList className="grid grid-cols-3 mb-3 h-9">
            <TabsTrigger value="properties" className="text-[11px] px-1">
              Style
            </TabsTrigger>
            <TabsTrigger value="layers" className="text-[11px] px-1">
              Layers ({(formData.canvasElements || []).length})
            </TabsTrigger>
            <TabsTrigger value="setup" className="text-[11px] px-1">
              Card Setup
            </TabsTrigger>
          </TabsList>

          {/* PROPERTIES / STYLE TAB */}
          <TabsContent value="properties" className="space-y-3 mt-0 max-h-[540px] overflow-y-auto pr-0.5">
            {selectedElement ? (
              <>
                {isTextOrPlaceholder && (
                  <div className="space-y-2.5">
                    <div>
                      <Label className="text-[11px] font-semibold text-gray-600">
                        Data Source (Dynamic Field)
                      </Label>
                      <Select
                        value={selectedElement.fieldKey || "__STATIC__"}
                        onValueChange={(val) =>
                          onUpdateElement(selectedElement.id, {
                            fieldKey: val === "__STATIC__" ? "" : val,
                            type: val === "__STATIC__" ? "text" : "placeholder",
                          })
                        }
                      >
                        <SelectTrigger className="h-8 text-xs mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="__STATIC__">
                            Static Custom Text
                          </SelectItem>
                          {DYNAMIC_FIELD_CATALOG.map((f) => (
                            <SelectItem key={f.key} value={f.key}>
                              {f.label} ({`{${f.key}}`})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {!selectedElement.fieldKey && (
                      <div>
                        <Label className="text-[11px] font-semibold text-gray-600">
                          Custom Label Text
                        </Label>
                        <Input
                          value={selectedElement.content || ""}
                          onChange={(e) =>
                            onUpdateElement(selectedElement.id, {
                              content: e.target.value,
                            })
                          }
                          className="h-8 text-xs mt-1"
                        />
                      </div>
                    )}

                    {/* Typography Row */}
                    <div className="space-y-2 pt-2 border-t border-gray-100">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-[11px] font-semibold text-gray-600">
                            Font Size
                          </Label>
                          <Input
                            type="number"
                            min={6}
                            max={48}
                            value={selectedElement.fontSize || 12}
                            onChange={(e) =>
                              onUpdateElement(selectedElement.id, {
                                fontSize: Number(e.target.value),
                              })
                            }
                            className="h-8 text-xs mt-1"
                          />
                        </div>
                        <div>
                          <Label className="text-[11px] font-semibold text-gray-600">
                            Text Color
                          </Label>
                          <div className="flex items-center gap-1.5 mt-1">
                            <input
                              type="color"
                              value={selectedElement.color || colors.idCard.text}
                              onChange={(e) =>
                                onUpdateElement(selectedElement.id, {
                                  color: e.target.value,
                                })
                              }
                              className="w-7 h-7 rounded border cursor-pointer shrink-0"
                            />
                            <Input
                              value={selectedElement.color || colors.idCard.text}
                              onChange={(e) =>
                                onUpdateElement(selectedElement.id, {
                                  color: e.target.value,
                                })
                              }
                              className="h-7 text-[10px] font-mono px-1.5"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex border rounded-lg p-0.5 bg-gray-50 gap-0.5">
                          <Button
                            type="button"
                            size="sm"
                            variant={selectedElement.fontWeight === "bold" ? "primary" : "ghost"}
                            onClick={() =>
                              onUpdateElement(selectedElement.id, {
                                fontWeight:
                                  selectedElement.fontWeight === "bold"
                                    ? "normal"
                                    : "bold",
                              })
                            }
                            className="h-6 w-6 p-0"
                            title="Bold"
                          >
                            <Bold className="h-3 w-3" />
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant={selectedElement.fontStyle === "italic" ? "primary" : "ghost"}
                            onClick={() =>
                              onUpdateElement(selectedElement.id, {
                                fontStyle:
                                  selectedElement.fontStyle === "italic"
                                    ? "normal"
                                    : "italic",
                              })
                            }
                            className="h-6 w-6 p-0"
                            title="Italic"
                          >
                            <Italic className="h-3 w-3" />
                          </Button>
                        </div>

                        <div className="flex border rounded-lg p-0.5 bg-gray-50 gap-0.5">
                          {[
                            { val: "left", Icon: AlignLeft },
                            { val: "center", Icon: AlignCenter },
                            { val: "right", Icon: AlignRight },
                          ].map(({ val, Icon }) => (
                            <Button
                              key={val}
                              type="button"
                              size="sm"
                              variant={
                                (selectedElement.textAlign || "left") === val
                                  ? "primary"
                                  : "ghost"
                              }
                              onClick={() =>
                                onUpdateElement(selectedElement.id, {
                                  textAlign: val,
                                })
                              }
                              className="h-6 w-6 p-0"
                            >
                              <Icon className="h-3 w-3" />
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {SWATCH_COLORS.map((swatch) => (
                          <button
                            key={swatch}
                            type="button"
                            onClick={() =>
                              onUpdateElement(selectedElement.id, { color: swatch })
                            }
                            className="w-4 h-4 rounded-full border border-gray-300 shadow-2xs"
                            style={{ backgroundColor: swatch }}
                            title={swatch}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Fill & Border */}
                <div className="space-y-2.5 pt-2 border-t border-gray-100">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-[11px] font-semibold text-gray-600">
                        Background Fill
                      </Label>
                      <div className="flex items-center gap-1 mt-1">
                        <input
                          type="color"
                          value={
                            selectedElement.backgroundColor === "transparent" ||
                            !selectedElement.backgroundColor
                              ? colors.white
                              : selectedElement.backgroundColor
                          }
                          onChange={(e) =>
                            onUpdateElement(selectedElement.id, {
                              backgroundColor: e.target.value,
                            })
                          }
                          className="w-7 h-7 rounded border cursor-pointer shrink-0"
                        />
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            onUpdateElement(selectedElement.id, {
                              backgroundColor: "transparent",
                            })
                          }
                          className="h-7 text-[10px] px-2 flex-1"
                        >
                          Clear
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-[11px] font-semibold text-gray-600">
                        Border & Width
                      </Label>
                      <div className="flex items-center gap-1 mt-1">
                        <input
                          type="color"
                          value={
                            selectedElement.borderColor === "transparent" ||
                            !selectedElement.borderColor
                              ? colors.idCard.primary
                              : selectedElement.borderColor
                          }
                          onChange={(e) =>
                            onUpdateElement(selectedElement.id, {
                              borderColor: e.target.value,
                              borderWidth: selectedElement.borderWidth || 1,
                            })
                          }
                          className="w-7 h-7 rounded border cursor-pointer shrink-0"
                        />
                        <Input
                          type="number"
                          min={0}
                          max={12}
                          value={selectedElement.borderWidth || 0}
                          onChange={(e) =>
                            onUpdateElement(selectedElement.id, {
                              borderWidth: Number(e.target.value),
                            })
                          }
                          className="h-7 text-xs px-1.5"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Quick Corner Radius */}
                  <div>
                    <Label className="text-[11px] font-semibold text-gray-600 block mb-1">
                      Corner Shape
                    </Label>
                    <div className="grid grid-cols-4 gap-1">
                      {[
                        { label: "Square", val: 0 },
                        { label: "Soft", val: 8 },
                        { label: "Pill", val: 20 },
                        { label: "Circle", val: 9999 },
                      ].map((corner) => (
                        <Button
                          key={corner.label}
                          type="button"
                          size="sm"
                          variant={
                            (selectedElement.borderRadius || 0) === corner.val
                              ? "primary"
                              : "outline"
                          }
                          onClick={() =>
                            onUpdateElement(selectedElement.id, {
                              borderRadius: corner.val,
                            })
                          }
                          className="h-7 text-[10px] px-1"
                        >
                          {corner.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Position & Size */}
                <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-gray-100">
                  {[
                    { label: "X", key: "x" },
                    { label: "Y", key: "y" },
                    { label: "W", key: "width" },
                    { label: "H", key: "height" },
                  ].map((dim) => (
                    <div key={dim.key}>
                      <Label className="text-[10px] font-semibold text-gray-500">
                        {dim.label}
                      </Label>
                      <Input
                        type="number"
                        value={selectedElement[dim.key] ?? 0}
                        onChange={(e) =>
                          onUpdateElement(selectedElement.id, {
                            [dim.key]: Number(e.target.value),
                          })
                        }
                        className="h-7 text-xs px-1.5 mt-0.5"
                      />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="p-4 rounded-xl border border-dashed border-gray-200 bg-gray-50/60 space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
                  <p className="text-xs font-bold text-gray-900">
                    Quick Beginner Guide
                  </p>
                </div>
                <ol className="text-[11px] text-gray-600 space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>
                    Pick a ready-made layout in the{" "}
                    <strong className="text-gray-900">Layouts</strong> tab on the
                    left.
                  </li>
                  <li>
                    Click any element on the card to drag, resize corners, or
                    customize styling here.
                  </li>
                  <li>
                    Click <strong className="text-gray-900">Save Design</strong>{" "}
                    and <strong className="text-gray-900">Set Active</strong> so
                    all ID cards use this template.
                  </li>
                </ol>
              </div>
            )}
          </TabsContent>

          {/* LAYERS TAB */}
          <TabsContent value="layers" className="space-y-1.5 mt-0 max-h-[460px] overflow-y-auto pr-0.5">
            {layers.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-8">
                No elements on canvas yet.
              </p>
            ) : (
              layers.map((elem) => {
                const isSelected = elem.id === selectedElemId;
                return (
                  <div
                    key={elem.id}
                    onClick={() => onSelectElement(elem.id)}
                    className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs cursor-pointer border transition-colors ${
                      isSelected
                        ? "bg-red-50/60 border-[var(--color-primary)] font-semibold text-gray-900"
                        : "bg-white border-gray-100 hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <LayerIcon type={elem.type} />
                      <span className="truncate">
                        {elem.fieldKey
                          ? `{${elem.fieldKey}}`
                          : elem.content || elem.type.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveLayer(elem.id, "up");
                        }}
                        className="h-6 w-6 p-0"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          onMoveLayer(elem.id, "down");
                        }}
                        className="h-6 w-6 p-0"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDuplicateElement(elem);
                        }}
                        className="h-6 w-6 p-0"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteElement(elem.id);
                        }}
                        className="h-6 w-6 p-0 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </TabsContent>

          {/* CARD SETUP TAB */}
          <TabsContent value="setup" className="space-y-3 mt-0 max-h-[540px] overflow-y-auto pr-0.5">
            <div>
              <Label className="text-xs font-semibold">Template Name *</Label>
              <Input
                value={formData.name || ""}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="h-8 text-xs mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs font-semibold">Target Role</Label>
                <Select
                  value={formData.targetType}
                  onValueChange={onTargetTypeChange}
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
                  onValueChange={onOrientationChange}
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
              <Label className="text-xs font-semibold">Card Font Family</Label>
              <Select
                value={formData.fontFamily || "Inter"}
                onValueChange={(val) =>
                  setFormData((prev) => ({ ...prev, fontFamily: val }))
                }
              >
                <SelectTrigger className="h-8 text-xs mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONT_OPTIONS.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      {font.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs font-semibold">Card Background</Label>
                <div className="flex items-center gap-1.5 mt-1">
                  <input
                    type="color"
                    value={formData.backgroundColor || colors.white}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        backgroundColor: e.target.value,
                      }))
                    }
                    className="w-7 h-7 rounded border cursor-pointer shrink-0"
                  />
                  <Input
                    value={formData.backgroundColor || colors.white}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        backgroundColor: e.target.value,
                      }))
                    }
                    className="h-7 text-[10px] font-mono p-1"
                  />
                </div>
              </div>
              <div>
                <Label className="text-xs font-semibold">Card Border</Label>
                <div className="flex items-center gap-1.5 mt-1">
                  <input
                    type="color"
                    value={formData.secondaryColor || colors.idCard.secondary}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        secondaryColor: e.target.value,
                      }))
                    }
                    className="w-7 h-7 rounded border cursor-pointer shrink-0"
                  />
                  <Input
                    value={formData.secondaryColor || colors.idCard.secondary}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        secondaryColor: e.target.value,
                      }))
                    }
                    className="h-7 text-[10px] font-mono p-1"
                  />
                </div>
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold">Header Title Override</Label>
              <Input
                value={formData.headerTitle || ""}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, headerTitle: e.target.value }))
                }
                placeholder="Defaults to school name"
                className="h-8 text-xs mt-1"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <Label className="text-xs font-semibold">Card Subtitle</Label>
                <Input
                  value={formData.headerSubtitle || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      headerSubtitle: e.target.value,
                    }))
                  }
                  placeholder="IDENTITY CARD"
                  className="h-8 text-xs mt-1"
                />
              </div>
              <div>
                <Label className="text-xs font-semibold">Validity Text</Label>
                <Input
                  value={formData.validityText || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      validityText: e.target.value,
                    }))
                  }
                  placeholder="Session 2026-27"
                  className="h-8 text-xs mt-1"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-semibold">Footer Notice</Label>
              <Input
                value={formData.customFooter || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    customFooter: e.target.value,
                  }))
                }
                className="h-8 text-xs mt-1"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold">Signature Label</Label>
              <Input
                value={formData.signatureTitle || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    signatureTitle: e.target.value,
                  }))
                }
                placeholder="Principal Signature"
                className="h-8 text-xs mt-1"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold">Watermark Image URL</Label>
              <Input
                value={formData.backgroundImageUrl || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    backgroundImageUrl: e.target.value,
                  }))
                }
                placeholder="https://example.com/watermark.png"
                className="h-8 text-[11px] font-mono mt-1"
              />
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
