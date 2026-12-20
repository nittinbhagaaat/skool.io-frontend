import { useEffect, useMemo, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Modal from "@/components/common/Modal";
import {
  CheckCircle2,
  Download,
  Eye,
  Loader2,
  Printer,
  Search,
} from "lucide-react";

/**
 * Scales a fixed-pixel ID card HTML document (420x265 landscape or 265x420 portrait)
 * proportionally to fit any container width without clipping or empty gutters.
 */
function ScaledIdCardFrame({
  html,
  orientation = "landscape",
  title = "ID Card",
  interactive = false,
  maxWidth,
  maxScale = 1,
}) {
  const containerRef = useRef(null);
  const isPortrait = orientation === "portrait";
  const baseWidth = isPortrait ? 265 : 420;
  const baseHeight = isPortrait ? 420 : 265;
  const [measuredWidth, setMeasuredWidth] = useState(maxWidth || baseWidth);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      if (el.clientWidth > 0) {
        setMeasuredWidth(el.clientWidth);
      }
    };

    updateSize();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [orientation, maxWidth]);

  const effectiveMaxW = maxWidth || baseWidth;
  const targetWidth = Math.min(measuredWidth || effectiveMaxW, effectiveMaxW);
  const scale = Math.min(targetWidth / baseWidth, maxScale);
  const scaledW = Math.max(1, Math.round(baseWidth * scale));
  const scaledH = Math.max(1, Math.round(baseHeight * scale));

  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center"
      style={{ maxWidth: `${effectiveMaxW}px`, margin: "0 auto" }}
    >
      <div
        className="relative overflow-hidden rounded-xl shadow-md bg-white"
        style={{
          width: `${scaledW}px`,
          height: `${scaledH}px`,
        }}
      >
        <iframe
          srcDoc={html}
          title={title}
          scrolling="no"
          className={`border-0 block ${
            interactive ? "" : "select-none pointer-events-none"
          }`}
          style={{
            width: `${baseWidth}px`,
            height: `${baseHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        />
      </div>
    </div>
  );
}

/**
 * Shared generated ID card preview grid with live search filter,
 * full-resolution modal preview, print-all support, and ZIP download.
 */
export default function GeneratedIdCardsGrid({
  cards = [],
  entityLabel = "ID Card",
  onDownloadZip,
  isDownloading = false,
}) {
  const [filterQuery, setFilterQuery] = useState("");
  const [previewCard, setPreviewCard] = useState(null);

  const filteredCards = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return cards;
    return cards.filter((card) =>
      String(card.name || "").toLowerCase().includes(q)
    );
  }, [cards, filterQuery]);

  const handlePrintAll = () => {
    if (filteredCards.length === 0) return;
    const printWin = window.open("", "_blank", "width=960,height=720");
    if (!printWin) return;
    const cardsMarkup = filteredCards
      .map(
        (c) =>
          `<div style="page-break-inside: avoid; display: inline-block; margin: 12px;">${
            c.html || ""
          }</div>`
      )
      .join("");
    printWin.document.write(
      `<!doctype html><html><head><title>Print ${entityLabel}s</title><style>body{font-family:sans-serif;padding:16px;text-align:center;}@media print{body{padding:0;}}</style></head><body>${cardsMarkup}</body></html>`
    );
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      printWin.print();
    }, 300);
  };

  if (!cards || cards.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <Badge
            variant="outline"
            className="bg-emerald-50 text-emerald-700 border-emerald-200 px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5"
          >
            <CheckCircle2 className="h-4 w-4" />
            {cards.length} {entityLabel}
            {cards.length === 1 ? "" : "s"} Generated
          </Badge>

          <div className="relative w-full sm:w-72">
            <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Search by ${entityLabel.toLowerCase()} holder...`}
              className="pl-9 h-9 text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handlePrintAll}
            disabled={filteredCards.length === 0}
          >
            <Printer className="h-4 w-4" />
            Print ({filteredCards.length})
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onDownloadZip}
            disabled={isDownloading}
          >
            {isDownloading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Downloading ZIP...
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download All (ZIP)
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <Card className="border border-dashed border-gray-300 bg-white">
          <CardContent className="py-10 text-center text-sm text-gray-500">
            No generated cards match &ldquo;{filterQuery}&rdquo;.
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCards.map((idCard, index) => {
            const isPortrait = idCard.orientation === "portrait";
            return (
              <Card
                key={`${idCard.name || "card"}-${index}`}
                className="border border-gray-200 shadow-xs hover:shadow-md transition-all overflow-hidden bg-white rounded-xl flex flex-col p-0"
              >
                <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100 flex items-center justify-between gap-2">
                  <span className="font-semibold text-xs text-gray-800 truncate">
                    {idCard.name || `${entityLabel} #${index + 1}`}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase font-mono bg-white text-gray-600"
                    >
                      {idCard.orientation || "Landscape"}
                    </Badge>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-7 px-2 text-xs text-gray-600 hover:text-[var(--color-primary)]"
                      onClick={() => setPreviewCard(idCard)}
                      aria-label={`Preview ${idCard.name || entityLabel}`}
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
                <CardContent
                  onClick={() => setPreviewCard(idCard)}
                  className="p-4 flex-1 flex items-center justify-center bg-slate-50/70 cursor-pointer"
                >
                  <ScaledIdCardFrame
                    html={idCard.html}
                    orientation={idCard.orientation}
                    title={`${entityLabel} ${index + 1}`}
                    maxWidth={isPortrait ? 235 : 420}
                    maxScale={1}
                  />
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Full Preview Modal */}
      <Modal
        isOpen={Boolean(previewCard)}
        onClose={() => setPreviewCard(null)}
        title={previewCard?.name || `${entityLabel} Preview`}
        subtitle={`${previewCard?.orientation || "Landscape"} format preview`}
        maxWidth="max-w-lg"
        footer={
          <Button
            type="button"
            variant="outline"
            onClick={() => setPreviewCard(null)}
            className="w-full sm:w-auto"
          >
            Close Preview
          </Button>
        }
      >
        {previewCard && (
          <div className="flex items-center justify-center py-2">
            <ScaledIdCardFrame
              html={previewCard.html}
              orientation={previewCard.orientation}
              title={previewCard.name || "ID Preview"}
              interactive={true}
              maxWidth={previewCard.orientation === "portrait" ? 310 : 480}
              maxScale={1.15}
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
