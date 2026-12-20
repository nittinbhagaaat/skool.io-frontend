import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  ArrowDown,
  ArrowUp,
  Building,
  Copy,
  Eye,
  Grid,
  Move,
  QrCode,
  Redo2,
  RectangleHorizontal,
  RectangleVertical,
  Trash2,
  Undo2,
  User,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { colors } from "@/theme";
import { resolveCanvasElementText } from "./idCardPresets";

export default function DesignerCanvasStage({
  canvasRef,
  formData,
  canvasWidth,
  canvasHeight,
  selectedElemId,
  selectedElement,
  isGridSnap,
  setIsGridSnap,
  showTagNames,
  setShowTagNames,
  zoom,
  setZoom,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onOrientationChange,
  onSelectElement,
  onMouseDown,
  onUpdateElement,
  onMoveLayer,
  onDuplicateElement,
  onDeleteElement,
  snapGuides,
}) {
  const artboardRef = useRef(null);
  const [fitScale, setFitScale] = useState(1);

  useEffect(() => {
    const el = artboardRef.current;
    if (!el) return;

    const updateFit = () => {
      if (el.clientWidth > 0) {
        const availableW = Math.max(200, el.clientWidth - 40);
        setFitScale(Math.min(1, availableW / canvasWidth));
      }
    };

    updateFit();
    if (typeof ResizeObserver !== "undefined") {
      const obs = new ResizeObserver(updateFit);
      obs.observe(el);
      return () => obs.disconnect();
    }
    window.addEventListener("resize", updateFit);
    return () => window.removeEventListener("resize", updateFit);
  }, [canvasWidth]);

  const effectiveZoom = zoom * fitScale;

  const handleCenterHorizontal = () => {
    if (!selectedElement) return;
    onUpdateElement(selectedElement.id, {
      x: Math.round((canvasWidth - (selectedElement.width || 0)) / 2),
    });
  };

  const handleCenterVertical = () => {
    if (!selectedElement) return;
    onUpdateElement(selectedElement.id, {
      y: Math.round((canvasHeight - (selectedElement.height || 0)) / 2),
    });
  };

  const isLandscape = formData.orientation !== "portrait";

  return (
    <div className="flex flex-col space-y-3">
      {/* Studio Controls Strip */}
      <div className="rounded-xl border border-[var(--color-border)] bg-white px-3 py-2 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onUndo}
            disabled={!canUndo}
            className="h-8 px-2 text-xs"
            title="Undo (Ctrl/Cmd + Z)"
            aria-label="Undo"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRedo}
            disabled={!canRedo}
            className="h-8 px-2 text-xs"
            title="Redo (Ctrl/Cmd + Shift + Z)"
            aria-label="Redo"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </Button>

          <div className="h-5 w-px bg-gray-200 mx-1" />

          <div className="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-0.5">
            <Button
              type="button"
              size="sm"
              variant={isLandscape ? "primary" : "ghost"}
              onClick={() => onOrientationChange("landscape")}
              className="h-7 px-2 text-[11px] gap-1"
              title="Landscape (420×265)"
            >
              <RectangleHorizontal className="h-3.5 w-3.5" />
              Wide
            </Button>
            <Button
              type="button"
              size="sm"
              variant={!isLandscape ? "primary" : "ghost"}
              onClick={() => onOrientationChange("portrait")}
              className="h-7 px-2 text-[11px] gap-1"
              title="Portrait (265×420)"
            >
              <RectangleVertical className="h-3.5 w-3.5" />
              Tall
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded-lg border border-gray-200">
            <Switch
              checked={isGridSnap}
              onCheckedChange={setIsGridSnap}
              id="grid-snap-switch"
            />
            <Label
              htmlFor="grid-snap-switch"
              className="text-[11px] font-medium flex items-center gap-1 cursor-pointer text-gray-700"
            >
              <Grid className="h-3 w-3" /> Snap
            </Label>
          </div>

          <Button
            type="button"
            variant={showTagNames ? "primary" : "outline"}
            size="sm"
            onClick={() => setShowTagNames((prev) => !prev)}
            className="h-8 px-2.5 text-[11px] gap-1"
            title="Switch between sample student/teacher values and dynamic field tags"
          >
            <Eye className="h-3.5 w-3.5" />
            {showTagNames ? "Field Tags" : "Live Sample"}
          </Button>

          <Badge variant="outline" className="text-[10px] font-mono hidden sm:inline-flex">
            {canvasWidth}×{canvasHeight}px
          </Badge>

          <div className="flex items-center rounded-lg border border-gray-200 bg-gray-50 px-1 py-0.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.15).toFixed(2))))}
              className="h-6 w-6 p-0"
              aria-label="Zoom out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </Button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="px-1.5 text-[11px] font-semibold text-gray-700 min-w-[42px] text-center"
              title="Reset zoom to 100%"
            >
              {Math.round(zoom * 100)}%
            </button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
              className="h-6 w-6 p-0"
              aria-label="Zoom in"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Selected Element Toolbar OR Beginner Hint Bar */}
      <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 flex flex-wrap items-center justify-between gap-2 min-h-[44px]">
        {selectedElement ? (
          <>
            <div className="flex items-center gap-2 text-xs text-gray-700">
              <Badge variant="outline" className="text-[10px] uppercase bg-gray-50">
                {selectedElement.type}
              </Badge>
              <span className="font-mono text-[11px] text-gray-500">
                {selectedElement.x}, {selectedElement.y} • {selectedElement.width}×{selectedElement.height}
              </span>
            </div>
            <div className="flex items-center gap-1 flex-wrap">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCenterHorizontal}
                className="h-7 px-2 text-[11px] gap-1"
                title="Center Horizontally on Card"
              >
                <AlignCenterHorizontal className="h-3.5 w-3.5" />
                Center X
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCenterVertical}
                className="h-7 px-2 text-[11px] gap-1"
                title="Center Vertically on Card"
              >
                <AlignCenterVertical className="h-3.5 w-3.5" />
                Center Y
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onMoveLayer(selectedElement.id, "up")}
                className="h-7 px-2 text-[11px]"
                title="Bring Forward"
                aria-label="Bring Forward"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onMoveLayer(selectedElement.id, "down")}
                className="h-7 px-2 text-[11px]"
                title="Send Backward"
                aria-label="Send Backward"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onDuplicateElement(selectedElement)}
                className="h-7 px-2 text-[11px]"
                title="Duplicate Element"
                aria-label="Duplicate Element"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onDeleteElement(selectedElement.id)}
                className="h-7 px-2 text-[11px] border-red-200 text-red-600 hover:bg-red-50"
                title="Delete Element"
                aria-label="Delete Selected Element"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between w-full gap-2 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <Move className="h-3.5 w-3.5 text-[var(--color-primary)]" />
              Click any item on the card to drag, resize, or customize with arrow keys.
            </span>
          </div>
        )}
      </div>

      {/* Interactive Artboard Workspace */}
      <div
        ref={artboardRef}
        className="rounded-2xl border border-gray-300 bg-slate-200/80 shadow-inner p-4 sm:p-6 flex items-center justify-center min-h-[480px] overflow-auto"
        style={{
          backgroundImage: `radial-gradient(${colors.borderMedium} 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
        onClick={() => onSelectElement(null)}
      >
        <div
          className="relative flex items-center justify-center shrink-0 transition-all"
          style={{
            width: `${Math.round(canvasWidth * effectiveZoom)}px`,
            height: `${Math.round(canvasHeight * effectiveZoom)}px`,
          }}
        >
          <div
            ref={canvasRef}
            id="canvas-bg-board"
            onClick={(e) => {
              e.stopPropagation();
              if (e.target === canvasRef.current || e.target.id === "canvas-bg-board") {
                onSelectElement(null);
              }
            }}
            className="relative shadow-2xl rounded-xl border-2 select-none overflow-hidden"
            style={{
              width: `${canvasWidth}px`,
              height: `${canvasHeight}px`,
              transform: `scale(${effectiveZoom})`,
              transformOrigin: "center center",
              backgroundColor: formData.backgroundColor || colors.white,
              ...(formData.backgroundImageUrl && {
                backgroundImage: `url('${formData.backgroundImageUrl}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }),
              borderColor: formData.secondaryColor || colors.idCard.secondary,
              fontFamily: `'${formData.fontFamily || "Inter"}', sans-serif`,
            }}
          >
            {/* Subtle Snap Grid inside Card */}
            {isGridSnap && (
              <div
                className="absolute inset-0 pointer-events-none opacity-10"
                style={{
                  backgroundImage: `radial-gradient(${colors.idCard.gridDot} 1px, transparent 1px)`,
                  backgroundSize: "10px 10px",
                }}
              />
            )}

            {/* Center Alignment Smart Guides */}
            {snapGuides?.x && (
              <div className="absolute top-0 bottom-0 left-1/2 -translate-x-px w-0 border-l border-dashed border-rose-500 z-50 pointer-events-none" />
            )}
            {snapGuides?.y && (
              <div className="absolute left-0 right-0 top-1/2 -translate-y-px h-0 border-t border-dashed border-rose-500 z-50 pointer-events-none" />
            )}

            {/* Render Canvas Elements */}
            {(formData.canvasElements || []).map((elem) => {
              const isSelected = elem.id === selectedElemId;
              const displayText = resolveCanvasElementText(
                elem,
                formData,
                showTagNames
              );

              return (
                <div
                  key={elem.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectElement(elem.id);
                  }}
                  onMouseDown={(e) => onMouseDown(e, elem.id, "move")}
                  className={`absolute group cursor-move transition-shadow ${
                    isSelected
                      ? "ring-2 ring-blue-600 ring-offset-1 z-50"
                      : "hover:ring-1 hover:ring-blue-400"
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
                    border: elem.borderWidth
                      ? `${elem.borderWidth}px solid ${elem.borderColor}`
                      : "none",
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
                    padding: elem.type === "shape" || elem.type === "divider" ? "0" : "0 2px",
                  }}
                >
                  {elem.type === "photo" ? (
                    <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center text-slate-400 font-bold">
                      <User className="h-7 w-7 text-slate-400" />
                      <span className="text-[9px] tracking-wider">PHOTO</span>
                    </div>
                  ) : elem.type === "logo" ? (
                    <div className="w-full h-full bg-white flex items-center justify-center text-[var(--color-primary)] font-extrabold text-[10px] p-1">
                      <Building className="h-3.5 w-3.5 mr-0.5 shrink-0" />
                      <span>LOGO</span>
                    </div>
                  ) : elem.type === "qr" ? (
                    <div className="w-full h-full bg-white flex items-center justify-center p-1">
                      <QrCode className="w-full h-full text-slate-800" />
                    </div>
                  ) : elem.type === "signature" ? (
                    <div className="w-full h-full flex flex-col items-center justify-center text-center">
                      <span className="font-serif italic font-bold text-[11px] text-[var(--color-primary)]">
                        Signature
                      </span>
                      <span className="text-[7px] border-t border-slate-400 w-full pt-0.5 mt-0.5 truncate">
                        {formData.signatureTitle || "Principal Signature"}
                      </span>
                    </div>
                  ) : elem.type === "shape" || elem.type === "divider" ? (
                    <div className="w-full h-full" />
                  ) : (
                    <span className="truncate w-full">{displayText}</span>
                  )}

                  {isSelected &&
                    ["nw", "ne", "se", "sw"].map((handle) => (
                      <div
                        key={handle}
                        onMouseDown={(e) => onMouseDown(e, elem.id, "resize", handle)}
                        className={`absolute w-2.5 h-2.5 bg-white border-2 border-blue-600 rounded-full cursor-${handle}-resize z-50 ${
                          handle.includes("n") ? "-top-1.5" : "-bottom-1.5"
                        } ${handle.includes("w") ? "-left-1.5" : "-right-1.5"}`}
                      />
                    ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
