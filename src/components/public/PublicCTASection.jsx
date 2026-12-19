import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import InteractiveGridOverlay from "@/components/public/InteractiveGridOverlay";

/**
 * Shared crimson CTA showcase card for public pages.
 * Uses clean white whitespace separation from sections above and the footer below.
 */
export default function PublicCTASection({
  eyebrow = "Get Started With KarVidya",
  title = "Ready to modernize your school operations?",
  description = "See how KarVidya brings admissions, academics, fees, HR, and parent communication into one unified platform.",
  primaryLabel = "Book a Live Demo",
  primaryTo = "/demo",
  secondaryLabel = "Contact Sales",
  secondaryTo = "/contact",
  footnote = "Guided onboarding • Role-based training • Dedicated support",
}) {
  const highlights = footnote.split("•").map((item) => item.trim()).filter(Boolean);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-scroll
          className="scroll-reveal-scale relative overflow-hidden rounded-3xl bg-[var(--color-primary-dark)] text-white shadow-2xl border border-[var(--color-primary-border)]/25 p-8 sm:p-12 lg:p-14"
        >
          <InteractiveGridOverlay cellSize={44} />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 text-center lg:text-left">
            <div className="max-w-2xl space-y-4">
              {eyebrow && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold uppercase tracking-wider text-white">
                  <span>{eyebrow}</span>
                </div>
              )}

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                {title}
              </h2>

              <p className="text-sm sm:text-base text-red-50/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {description}
              </p>

              {highlights.length > 0 && (
                <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-red-50">
                  {highlights.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-red-200 shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-3 shrink-0">
              {primaryLabel && primaryTo && (
                <Button
                  asChild
                  size="lg"
                  className="w-full sm:w-auto h-12 px-7 bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] font-semibold rounded-xl shadow-lg"
                >
                  <Link to={primaryTo}>
                    {primaryLabel}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              )}
              {secondaryLabel && secondaryTo && (
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-7 border-white/45 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold rounded-xl backdrop-blur-xs"
                >
                  <Link to={secondaryTo}>{secondaryLabel}</Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
