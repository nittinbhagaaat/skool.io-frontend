import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Building,
  FileSignature,
  LayoutTemplate,
  Palette,
  Plus,
  QrCode,
  Sliders,
  Sparkles,
  Square,
  Type,
  User,
} from "lucide-react";
import { colors } from "@/theme";
import {
  DYNAMIC_FIELD_CATALOG,
  ID_CARD_COLOR_THEMES,
  STARTER_LAYOUTS,
} from "./idCardPresets";

function PresetMiniPreview({ preset, primaryColor }) {
  const isPortrait = preset.orientation === "portrait";
  return (
    <div
      className={`rounded-md border border-gray-200 bg-white overflow-hidden relative shrink-0 shadow-2xs ${
        isPortrait ? "w-9 h-14" : "w-14 h-9"
      }`}
    >
      {preset.id === "modern-split-landscape" ? (
        <div className="flex h-full w-full">
          <div className="w-4 h-full" style={{ backgroundColor: primaryColor }} />
          <div className="flex-1 p-1 space-y-1">
            <div className="h-1.5 w-6 rounded-xs bg-gray-300" />
            <div className="h-1 w-7 rounded-xs bg-gray-200" />
          </div>
        </div>
      ) : preset.id === "minimal-landscape" ? (
        <div className="h-full w-full flex flex-col">
          <div className="h-1 w-full" style={{ backgroundColor: primaryColor }} />
          <div className="flex gap-1 p-1 items-center flex-1">
            <div className="w-3 h-4 rounded-xs bg-gray-200" />
            <div className="space-y-0.5 flex-1">
              <div className="h-1 w-5 rounded-xs bg-gray-400" />
              <div className="h-1 w-4 rounded-xs bg-gray-200" />
            </div>
          </div>
        </div>
      ) : preset.id === "executive-portrait" ? (
        <div className="flex h-full w-full">
          <div className="w-1.5 h-full" style={{ backgroundColor: primaryColor }} />
          <div className="flex-1 flex flex-col items-center pt-1.5 gap-1">
            <div className="w-3.5 h-3.5 rounded-full bg-gray-200 border border-gray-300" />
            <div className="h-1 w-5 rounded-xs bg-gray-400" />
            <div className="h-1 w-4 rounded-xs bg-gray-200" />
          </div>
        </div>
      ) : isPortrait ? (
        <div className="h-full w-full flex flex-col items-center">
          <div className="h-3.5 w-full" style={{ backgroundColor: primaryColor }} />
          <div className="w-4 h-4 -mt-1.5 rounded-xs bg-gray-200 border border-white" />
          <div className="h-1 w-5 mt-1 rounded-xs bg-gray-300" />
        </div>
      ) : (
        <div className="h-full w-full flex flex-col">
          <div className="h-2.5 w-full" style={{ backgroundColor: primaryColor }} />
          <div className="flex gap-1 p-1 items-center flex-1">
            <div className="w-3 h-4 rounded-xs bg-gray-200" />
            <div className="space-y-0.5 flex-1">
              <div className="h-1 w-6 rounded-xs bg-gray-300" />
              <div className="h-1 w-5 rounded-xs bg-gray-200" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DesignerToolboxPanel({
  canvasWidth,
  activeColorThemeId,
  targetType,
  onApplyStarterLayout,
  onApplyColorTheme,
  onAddElement,
}) {
  const activePalette =
    ID_CARD_COLOR_THEMES.find((t) => t.id === activeColorThemeId) ||
    ID_CARD_COLOR_THEMES[0];

  return (
    <Card className="shadow-sm border border-[var(--color-border)] bg-white p-0 overflow-hidden">
      <CardHeader className="px-4 py-3 border-b border-gray-100 bg-gray-50/70">
        <CardTitle className="text-sm font-bold flex items-center gap-2 text-gray-900">
          <Sparkles className="h-4 w-4 text-[var(--color-primary)]" />
          Design Studio Tools
        </CardTitle>
        <CardDescription className="text-xs">
          Pick a starter layout or click items to add onto your card
        </CardDescription>
      </CardHeader>

      <CardContent className="p-3">
        <Tabs defaultValue="layouts" className="w-full">
          <TabsList className="grid grid-cols-4 mb-3 h-9">
            <TabsTrigger value="layouts" className="text-[11px] px-1">
              Layouts
            </TabsTrigger>
            <TabsTrigger value="fields" className="text-[11px] px-1">
              Fields
            </TabsTrigger>
            <TabsTrigger value="media" className="text-[11px] px-1">
              Media
            </TabsTrigger>
            <TabsTrigger value="shapes" className="text-[11px] px-1">
              Shapes
            </TabsTrigger>
          </TabsList>

          {/* Beginner-Friendly 1-Click Starter Layouts + Theme Palettes */}
          <TabsContent value="layouts" className="space-y-4 mt-0">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 flex items-center gap-1">
                  <LayoutTemplate className="h-3.5 w-3.5" /> Starter Presets
                </span>
                <Badge variant="outline" className="text-[10px]">
                  1-Click Apply
                </Badge>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-0.5">
                {STARTER_LAYOUTS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyStarterLayout(preset.id)}
                    className="w-full text-left p-2.5 rounded-xl border border-gray-200 hover:border-[var(--color-primary)] hover:bg-gray-50 transition-all flex items-center gap-3 group"
                  >
                    <PresetMiniPreview
                      preset={preset}
                      primaryColor={activePalette.primary}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-semibold text-gray-900 group-hover:text-[var(--color-primary)] truncate">
                          {preset.name}
                        </p>
                        <span className="text-[10px] uppercase font-medium text-gray-400">
                          {preset.orientation === "portrait" ? "Portrait" : "Wide"}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 line-clamp-2 mt-0.5">
                        {preset.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-gray-500 flex items-center gap-1">
                <Palette className="h-3.5 w-3.5" /> Quick Color Themes
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {ID_CARD_COLOR_THEMES.map((palette) => (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => onApplyColorTheme(palette)}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-xs transition-colors ${
                      activeColorThemeId === palette.id
                        ? "border-[var(--color-primary)] bg-gray-50 font-semibold"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-gray-800">{palette.name}</span>
                    <span className="flex items-center gap-1">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                        style={{ backgroundColor: palette.primary }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                        style={{ backgroundColor: palette.secondary }}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Dynamic Data Fields */}
          <TabsContent value="fields" className="space-y-1.5 mt-0 max-h-96 overflow-y-auto pr-0.5">
            {DYNAMIC_FIELD_CATALOG.map((field) => {
              const effectiveKey =
                targetType === "TEACHER" && field.key === "admissionNumber"
                  ? "employeeId"
                  : targetType === "TEACHER" && field.key === "className"
                  ? "department"
                  : field.key;
              return (
                <Button
                  key={field.key}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onAddElement("placeholder", {
                      content: field.label,
                      fieldKey: effectiveKey,
                      fontSize: field.fontSize,
                      fontWeight: field.fontWeight,
                      color:
                        field.colorToken === "primary"
                          ? activePalette.primary
                          : field.colorToken === "secondary"
                          ? activePalette.secondary
                          : colors.idCard.text,
                    })
                  }
                  className="w-full justify-between text-xs h-8 border-gray-200"
                >
                  <span className="truncate">{field.label}</span>
                  <Plus className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                </Button>
              );
            })}
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() =>
                onAddElement("text", {
                  content: "Custom Label",
                  fontSize: 11,
                  fontWeight: "600",
                  color: colors.idCard.text,
                })
              }
              className="w-full justify-center text-xs h-8 mt-2 gap-1.5"
            >
              <Type className="h-3.5 w-3.5" /> Add Custom Text Box
            </Button>
          </TabsContent>

          {/* Media Items */}
          <TabsContent value="media" className="space-y-2 mt-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("photo", {
                  width: 72,
                  height: 90,
                  borderWidth: 2,
                  borderColor: activePalette.primary,
                  borderRadius: 8,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <User className="h-3.5 w-3.5 mr-2 text-[var(--color-primary)]" />
              Profile Photo Frame
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("logo", {
                  width: 36,
                  height: 36,
                  content: "LOGO",
                  borderRadius: 6,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <Building className="h-3.5 w-3.5 mr-2 text-amber-600" />
              School Logo
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("qr", {
                  width: 52,
                  height: 52,
                  content: "QR",
                  borderColor: activePalette.secondary,
                  borderWidth: 1,
                  borderRadius: 6,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <QrCode className="h-3.5 w-3.5 mr-2 text-gray-800" />
              Verification QR Code
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("signature", {
                  width: 82,
                  height: 34,
                  content: "SIGN",
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <FileSignature className="h-3.5 w-3.5 mr-2 text-[var(--color-primary)]" />
              Principal Signature
            </Button>
          </TabsContent>

          {/* Shapes & Dividers */}
          <TabsContent value="shapes" className="space-y-2 mt-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("shape", {
                  width: canvasWidth,
                  height: 52,
                  x: 0,
                  y: 0,
                  backgroundColor: activePalette.primary,
                  borderRadius: 0,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <Square className="h-3.5 w-3.5 mr-2 text-[var(--color-primary)]" />
              Top Header Banner
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("shape", {
                  width: 140,
                  height: 40,
                  backgroundColor: activePalette.secondary,
                  borderRadius: 12,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <Square className="h-3.5 w-3.5 mr-2 text-amber-500" />
              Rounded Card Box
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("shape", {
                  width: 100,
                  height: 24,
                  backgroundColor: activePalette.primary,
                  borderRadius: 20,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <Square className="h-3.5 w-3.5 mr-2 text-blue-600" />
              Pill Badge
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("shape", {
                  width: 60,
                  height: 60,
                  backgroundColor: activePalette.secondary,
                  borderRadius: 9999,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <Square className="h-3.5 w-3.5 mr-2 text-emerald-600" />
              Circle Accent
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                onAddElement("divider", {
                  width: Math.max(80, canvasWidth - 30),
                  height: 2,
                  x: 15,
                  y: 65,
                  backgroundColor: colors.idCard.divider,
                  borderRadius: 1,
                })
              }
              className="w-full justify-start text-xs h-9 border-gray-200"
            >
              <Sliders className="h-3.5 w-3.5 mr-2 text-gray-500" />
              Horizontal Divider Line
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
