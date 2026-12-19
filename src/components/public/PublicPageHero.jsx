import InteractiveGridOverlay from "@/components/public/InteractiveGridOverlay";

/**
 * Shared crimson executive hero banner aligned to the project's theme palette.
 * Pairs the primary red gradient with subtle geometric grid depth and Locomotive reveal hooks.
 */
export default function PublicPageHero({
  badge,
  title,
  accentTitle,
  description,
  children,
}) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-primary-dark)] text-white">
      <InteractiveGridOverlay cellSize={48} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
        {badge && (
          <div
            data-scroll
            className="scroll-reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-xs font-semibold uppercase tracking-wider text-white mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-200" />
            {badge}
          </div>
        )}

        <h1
          data-scroll
          className="scroll-reveal reveal-delay-1 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-[1.14]"
        >
          {title}
          {accentTitle && (
            <span className="block text-red-100 mt-1.5">{accentTitle}</span>
          )}
        </h1>

        {description && (
          <p
            data-scroll
            className="scroll-reveal reveal-delay-2 mt-5 text-base sm:text-lg text-red-50/90 max-w-2xl mx-auto leading-relaxed"
          >
            {description}
          </p>
        )}

        {children && (
          <div data-scroll className="scroll-reveal reveal-delay-3 mt-8">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
