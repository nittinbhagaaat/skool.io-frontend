import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  IndianRupee,
  Settings,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  Heart,
  LayoutDashboard,
} from "lucide-react";
import { featuresData } from "@/pages/public/featuresData";
import PublicPageHero from "@/components/public/PublicPageHero";
import PublicCTASection from "@/components/public/PublicCTASection";

export function FeaturesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const categories = [
    { id: "all", label: "All Modules", icon: Sparkles },
    { id: "core", label: "Core", icon: LayoutDashboard },
    { id: "academic", label: "Academic", icon: BookOpen },
    { id: "administrative", label: "Administrative", icon: Settings },
    { id: "finance", label: "Finance", icon: IndianRupee },
    { id: "communication", label: "Communication", icon: MessageSquare },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Save Admin Hours",
      description: "Automate admissions, attendance, and receipt workflows.",
    },
    {
      icon: Target,
      title: "Error-Free Ledgers",
      description: "Accurate calculations in fees, discounts, and payroll.",
    },
    {
      icon: TrendingUp,
      title: "Real-Time Visibility",
      description: "Track collections, attendance, and academic outcomes live.",
    },
    {
      icon: Heart,
      title: "Parent Transparency",
      description: "Instant notices, exam schedules, and report cards.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Student Admissions & Records",
      traditional: "Paper files & spreadsheets",
      karvidya: "Centralized digital profiles",
    },
    {
      feature: "Attendance Tracking",
      traditional: "Manual registers",
      karvidya: "Instant marking & live analytics",
    },
    {
      feature: "Fee & Discount Management",
      traditional: "Manual ledgers & receipts",
      karvidya: "Structured tiers & online billing",
    },
    {
      feature: "Exam Results & Report Cards",
      traditional: "Days of manual tabulation",
      karvidya: "Automated grading & publish",
    },
    {
      feature: "Parent Communication",
      traditional: "Printed circulars & diaries",
      karvidya: "Instant portal & app notices",
    },
    {
      feature: "Data Backup & Access",
      traditional: "Local office storage",
      karvidya: "Role-scoped encrypted cloud",
    },
  ];

  const filteredFeatures =
    activeCategory === "all"
      ? featuresData
      : featuresData.filter((feature) => feature.category === activeCategory);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicPageHero
        badge="Platform Modules"
        title="Everything Your School Needs"
        accentTitle="Built Into One System"
        description="Explore purpose-built academic, financial, HR, and administrative modules designed to work seamlessly together."
      />

      {/* Overlapping Benefits Strip */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div
          data-scroll
          className="scroll-reveal max-w-6xl mx-auto bg-white rounded-2xl border border-[var(--color-primary-border)] shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white p-5 sm:p-6 hover:bg-[var(--color-primary-light)]/40 transition-colors"
              >
                <div className="w-10 h-10 bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] rounded-xl flex items-center justify-center mb-3">
                  <benefit.icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Module Directory */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-scroll
            className="scroll-reveal text-center max-w-2xl mx-auto mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Module Directory
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Explore Features by Department
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Filter by department to discover workflows tailored to your team
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => {
              const selected = activeCategory === category.id;
              return (
                <Button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  variant={selected ? "default" : "outline"}
                  size="sm"
                  className={`h-9 px-4 rounded-lg font-medium transition-colors ${
                    selected
                      ? "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-xs"
                      : "border-slate-300 text-slate-700 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
                  }`}
                >
                  <category.icon className="h-3.5 w-3.5 mr-1.5" />
                  {category.label}
                </Button>
              );
            })}
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFeatures.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <Card
                  key={feature.id}
                  className="group p-0 border border-slate-200 hover:border-[var(--color-primary-border)] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="h-1 w-full bg-transparent group-hover:bg-[var(--color-primary)] transition-colors" />
                  <CardContent className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 bg-linear-to-br ${feature.gradient} rounded-xl flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
                      >
                        <IconComponent className="h-5 w-5 text-white" />
                      </div>
                      {feature.comingSoon ? (
                        <Badge
                          variant="outline"
                          className="border-amber-300 bg-amber-50 text-amber-800 text-[11px]"
                        >
                          Coming Soon
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="border-[var(--color-primary-border)] bg-[var(--color-primary-light)] text-[var(--color-primary)] capitalize text-[11px] font-semibold"
                        >
                          {feature.category}
                        </Badge>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[var(--color-primary)] transition-colors">
                      {feature.title}
                    </h3>
                    {feature.subtitle && (
                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {feature.subtitle}
                      </p>
                    )}

                    <p className="mt-3 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {feature.description}
                    </p>

                    {feature.keyFeatures && (
                      <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 flex-1">
                        {feature.keyFeatures.slice(0, 3).map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2 text-xs text-slate-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                        {feature.keyFeatures.length > 3 && (
                          <li className="text-xs text-slate-400">
                            +{feature.keyFeatures.length - 3} additional capabilities
                          </li>
                        )}
                      </ul>
                    )}

                    <div className="mt-5 pt-3 border-t border-slate-100">
                      <Link
                        to={`/features/${feature.slug}`}
                        className="inline-flex items-center text-sm font-semibold text-[var(--color-primary)] hover:underline"
                      >
                        View details
                        <ArrowRight className="h-4 w-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredFeatures.length === 0 && (
            <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl">
              <BookOpen className="h-10 w-10 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-semibold text-slate-900">
                No modules in this category
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Try selecting another department tab above.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-20 bg-linear-to-b from-[var(--color-primary-light)]/50 to-white border-t border-[var(--color-primary-border)]/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-scroll className="scroll-reveal text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Comparison
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Manual Operations vs. KarVidya
            </h2>
          </div>

          <Card
            data-scroll
            className="scroll-reveal-scale border border-[var(--color-primary-border)] rounded-2xl overflow-hidden p-0 shadow-lg bg-white"
          >
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-linear-to-r from-[var(--color-primary-dark)] to-[var(--color-primary)] text-white">
                      <th className="px-6 py-4 text-left font-semibold">
                        Capability
                      </th>
                      <th className="px-6 py-4 text-left font-semibold text-red-100">
                        Traditional Process
                      </th>
                      <th className="px-6 py-4 text-left font-semibold bg-white/10 text-white">
                        With KarVidya
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {comparisonRows.map((row) => (
                      <tr key={row.feature} className="hover:bg-[var(--color-primary-light)]/25">
                        <td className="px-6 py-4 font-semibold text-slate-900">
                          {row.feature}
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          {row.traditional}
                        </td>
                        <td className="px-6 py-4 font-semibold text-[var(--color-primary)] bg-[var(--color-primary-light)]/55">
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                            {row.karvidya}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <PublicCTASection
        title="Ready to see these modules in action?"
        description="Schedule a tailored walkthrough for your school leadership and administrative staff."
      />
    </div>
  );
}
