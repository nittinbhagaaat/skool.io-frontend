import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, ArrowLeft, ChevronRight, Video, Star } from "lucide-react";
import { getFeatureBySlug } from "./featuresData";
import PublicCTASection from "@/components/public/PublicCTASection";
import InteractiveGridOverlay from "@/components/public/InteractiveGridOverlay";

export function FeatureDetailPage() {
  const { slug } = useParams();
  const feature = getFeatureBySlug(slug);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!feature) {
    return (
      <div className="min-h-[70vh] bg-white flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Module Not Found
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            The feature you are looking for does not exist or may have been
            moved.
          </p>
          <Button
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white"
            onClick={() => navigate("/features")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Modules
          </Button>
        </div>
      </div>
    );
  }

  const IconComponent = feature.icon;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Structured Crimson Hero */}
      <section className="relative overflow-hidden bg-[var(--color-primary-dark)] text-white">
        <InteractiveGridOverlay cellSize={48} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-red-100/80 mb-8"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/features" className="hover:text-white transition-colors">
              Features
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white font-semibold">{feature.title}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 min-w-0 space-y-5">
              <div
                data-scroll
                className="scroll-reveal inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold uppercase tracking-wider text-white"
              >
                {feature.category || "Module"}
              </div>
              <h1
                data-scroll
                className="scroll-reveal reveal-delay-1 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white"
              >
                {feature.title}
              </h1>
              {feature.subtitle && (
                <p
                  data-scroll
                  className="scroll-reveal reveal-delay-2 text-lg font-medium text-red-100"
                >
                  {feature.subtitle}
                </p>
              )}
              <p
                data-scroll
                className="scroll-reveal reveal-delay-2 text-base sm:text-lg text-red-50/90 leading-relaxed max-w-2xl"
              >
                {feature.description}
              </p>

              <div
                data-scroll
                className="scroll-reveal reveal-delay-3 flex flex-wrap gap-3 pt-2"
              >
                <Button
                  asChild
                  size="lg"
                  className="h-11 px-6 bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] font-semibold rounded-xl shadow-md"
                >
                  <Link to="/demo">
                    <Video className="h-4 w-4 mr-2" />
                    Request Module Demo
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-11 px-6 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold rounded-xl"
                >
                  <Link to="/features">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    All Modules
                  </Link>
                </Button>
              </div>
            </div>

            <div
              data-scroll
              data-scroll-speed="0.04"
              className="hidden lg:flex lg:col-span-4 justify-end"
            >
              <div
                data-scroll
                className="scroll-reveal-scale w-60 h-60 rounded-2xl border border-white/25 bg-white text-slate-900 flex flex-col items-center justify-center p-6 shadow-2xl"
              >
                <div
                  className={`w-20 h-20 rounded-2xl bg-linear-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}
                >
                  <IconComponent className="h-10 w-10 text-white" />
                </div>
                <p className="mt-4 text-sm font-bold text-slate-900 text-center">
                  {feature.title}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--color-primary)] text-center capitalize">
                  {feature.category} Suite
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      {feature.benefits && feature.benefits.length > 0 && (
        <section className="py-18 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-scroll className="scroll-reveal max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Key Benefits
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Why this module matters for your institution
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {feature.benefits.map((benefit, index) => (
                <Card
                  key={index}
                  data-scroll
                  className={`scroll-reveal reveal-delay-${(index % 2) + 1} border border-slate-200 hover:border-[var(--color-primary-border)] rounded-2xl p-0 shadow-xs hover:shadow-md transition-all duration-300`}
                >
                  <CardContent className="p-6 flex items-start gap-4">
                    <div
                      className={`w-11 h-11 bg-linear-to-br ${feature.gradient} rounded-xl flex items-center justify-center shrink-0 shadow-xs`}
                    >
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 mb-1">
                        {benefit.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Feature Checklist */}
      {feature.keyFeatures && feature.keyFeatures.length > 0 && (
        <section className="py-18 bg-linear-to-b from-[var(--color-primary-light)]/50 to-white border-y border-[var(--color-primary-border)]/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-scroll className="scroll-reveal max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Included Capabilities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Complete feature breakdown
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {feature.keyFeatures.map((item, index) => (
                <div
                  key={index}
                  data-scroll
                  className={`scroll-reveal reveal-delay-${(index % 3) + 1} flex items-center gap-3 p-4 bg-white rounded-xl border border-slate-200 hover:border-[var(--color-primary-border)] transition-colors`}
                >
                  <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                  <span className="text-sm font-medium text-slate-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Real-World Use Cases */}
      {feature.useCases && feature.useCases.length > 0 && (
        <section className="py-18 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-scroll className="scroll-reveal max-w-2xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                In Practice
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                How schools use {feature.title}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {feature.useCases.map((useCase, index) => (
                <Card
                  key={index}
                  data-scroll
                  className={`scroll-reveal reveal-delay-${index + 1} border border-slate-200 hover:border-[var(--color-primary-border)] rounded-2xl p-0 shadow-xs hover:shadow-md transition-all duration-300`}
                >
                  <CardContent className="p-6">
                    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] text-sm font-bold flex items-center justify-center mb-4">
                      {index + 1}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">
                      {useCase.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {useCase.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {feature.testimonial && (
        <section className="py-16 bg-[var(--color-primary-light)]/45 border-t border-[var(--color-primary-border)]/50">
          <div
            data-scroll
            className="scroll-reveal max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          >
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(feature.testimonial.rating || 5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <blockquote className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed">
              "{feature.testimonial.text}"
            </blockquote>
            {(feature.testimonial.author || feature.testimonial.role) && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                {[feature.testimonial.author, feature.testimonial.role]
                  .filter(Boolean)
                  .join(" • ")}
              </p>
            )}
          </div>
        </section>
      )}

      <PublicCTASection
        title={`See ${feature.title} in a live walkthrough`}
        description="Book a guided 30-minute session tailored to your school's structure and workflows."
      />
    </div>
  );
}
