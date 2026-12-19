import { useEffect, useRef } from "react";

const CURSOR_FOLLOW_EASE = 0.12;
const SETTLE_THRESHOLD_PX = 0.25;

/**
 * Architectural background grid with a soft, cursor-following radial spotlight
 * that illuminates only the grid pattern lines with smooth trailing inertia.
 */
export default function InteractiveGridOverlay({ cellSize = 48 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const overlay = containerRef.current;
    const parent = overlay?.parentElement;
    if (!overlay || !parent) return undefined;

    let frameId = null;
    let isDisposed = false;
    let hasEntered = false;
    const current = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const applyPosition = (x, y) => {
      overlay.style.setProperty("--grid-x", `${Math.round(x * 100) / 100}px`);
      overlay.style.setProperty("--grid-y", `${Math.round(y * 100) / 100}px`);
    };

    const tick = () => {
      frameId = null;
      if (isDisposed) return;

      const dx = target.x - current.x;
      const dy = target.y - current.y;

      if (
        Math.abs(dx) <= SETTLE_THRESHOLD_PX &&
        Math.abs(dy) <= SETTLE_THRESHOLD_PX
      ) {
        current.x = target.x;
        current.y = target.y;
        applyPosition(current.x, current.y);
        return;
      }

      current.x += dx * CURSOR_FOLLOW_EASE;
      current.y += dy * CURSOR_FOLLOW_EASE;
      applyPosition(current.x, current.y);

      frameId = requestAnimationFrame(tick);
    };

    const handleMouseMove = (event) => {
      const rect = parent.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;

      if (!hasEntered) {
        hasEntered = true;
        current.x = target.x;
        current.y = target.y;
        applyPosition(current.x, current.y);
      } else if (!frameId) {
        frameId = requestAnimationFrame(tick);
      }

      overlay.style.setProperty("--grid-glow-opacity", "1");
    };

    const handleMouseLeave = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
      hasEntered = false;
      overlay.style.setProperty("--grid-glow-opacity", "0");
    };

    parent.addEventListener("mousemove", handleMouseMove, { passive: true });
    parent.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      isDisposed = true;
      if (frameId) cancelAnimationFrame(frameId);
      parent.removeEventListener("mousemove", handleMouseMove);
      parent.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const gridSize = `${cellSize}px ${cellSize}px`;
  const spotlightMask =
    "radial-gradient(240px circle at var(--grid-x, 50%) var(--grid-y, 50%), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.45) 45%, transparent 78%)";

  return (
    <div
      ref={containerRef}
      data-testid="interactive-grid-overlay"
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{
        "--grid-x": "50%",
        "--grid-y": "50%",
        "--grid-glow-opacity": "0",
      }}
    >
      {/* Subtle always-visible architectural grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.14) 1px, transparent 1px)",
          backgroundSize: gridSize,
        }}
      />

      {/* Cursor-following spotlight illuminating ONLY the grid lines */}
      <div
        className="absolute inset-0 transition-opacity duration-300 ease-out"
        style={{
          opacity: "var(--grid-glow-opacity)",
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.55) 1px, transparent 1px)",
          backgroundSize: gridSize,
          maskImage: spotlightMask,
          WebkitMaskImage: spotlightMask,
        }}
      />

      {/* Soft diffused radial light shade centered on the cursor over the grid */}
      <div
        className="absolute inset-0 transition-opacity duration-300 ease-out"
        style={{
          opacity: "var(--grid-glow-opacity)",
          backgroundImage:
            "radial-gradient(220px circle at var(--grid-x, 50%) var(--grid-y, 50%), rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0.04) 45%, transparent 78%)",
        }}
      />
    </div>
  );
}
