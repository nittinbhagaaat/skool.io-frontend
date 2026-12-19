import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  Award,
  Zap,
  Clock,
  ArrowRight,
  BarChart3,
  Globe,
  Building2,
  GraduationCap,
  IndianRupee,
  Lock,
  Star,
} from "lucide-react";
import { getFewFeatures } from "./featuresData";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";
import PublicCTASection from "@/components/public/PublicCTASection";
import InteractiveGridOverlay from "@/components/public/InteractiveGridOverlay";

export function HomePage() {
  const features = getFewFeatures();

  const stats = [
    { number: PUBLIC_BRAND.metrics.schools, label: "Partner Schools", icon: Award },
    { number: PUBLIC_BRAND.metrics.students, label: "Active Students", icon: Users },
    { number: PUBLIC_BRAND.metrics.teachers, label: "Educators Onboarded", icon: BookOpen },
    { number: PUBLIC_BRAND.metrics.uptime, label: "Platform Availability", icon: TrendingUp },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Automated Workflows",
      text: "Eliminate manual spreadsheets across admissions, promotions, attendance, and report cards.",
    },
    {
      icon: IndianRupee,
      title: "Fee & Discount Precision",
      text: "Configure class fee structures and reusable discount tiers with automated ledger calculations.",
    },
    {
      icon: Users,
      title: "Unified Role Portals",
      text: "Dedicated experiences for School Admins, Operators, Teachers, and Students in real time.",
    },
    {
      icon: ShieldCheck,
      title: "Enterprise Security",
      text: "JWT authentication, role-scoped permissions, and reliable cloud backups protect every record.",
    },
    {
      icon: BarChart3,
      title: "Executive Reporting",
      text: "Instant visibility into collections, payroll, academic outcomes, and transport logistics.",
    },
    {
      icon: Globe,
      title: "Web & Mobile Ready",
      text: "Responsive web workspace paired with mobile apps for campus updates anywhere.",
    },
  ];

  const portals = [
    {
      role: "Faculty & Teachers",
      tag: "Academic Desk",
      icon: BookOpen,
      featured: false,
      summary:
        "Manage daily attendance, timetable schedules, exam marks, and classroom notices effortlessly.",
      highlights: [
        "Fast student & self attendance marking",
        "Structured grade entry & performance views",
        "Task tracking & leave requests",
      ],
    },
    {
      role: "School Administration",
      tag: "Command Center",
      icon: Building2,
      featured: true,
      summary:
        "Oversee admissions, HR recruitment, fee structures, payroll runs, certificates, and campus analytics.",
      highlights: [
        "Multi-step admission & staff onboarding",
        "Automated fee structures & discount billing",
        "Finance, payroll & compliance reporting",
      ],
    },
    {
      role: "Students & Parents",
      tag: "Family Portal",
      icon: GraduationCap,
      featured: false,
      summary:
        "Access fee receipts, attendance logs, datesheets, report cards, and announcements in one place.",
      highlights: [
        "Transparent fee ledger & payment status",
        "Instant exam results & performance insights",
        "Academic calendar & live campus notices",
      ],
    },
  ];

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      initials: "PS",
      role: "Principal, Delhi Public Academy",
      text: "KarVidya consolidated our admissions, attendance, and fee reconciliation into one system. Weekly reporting that took two days now takes minutes.",
    },
    {
      name: "Rajesh Kumar",
      initials: "RK",
      role: "Operations Director, Cambridge Senior Secondary",
      text: "The onboarding support and structured role permissions gave our staff immediate confidence. Fee transparency improved parent satisfaction noticeably.",
    },
    {
      name: "Anjali Patel",
      initials: "AP",
      role: "Academic Coordinator, Modern High School",
      text: "Teachers mark attendance and publish exam results without chasing paperwork. Everything stays audit-ready across academic sessions.",
    },
  ];

  const attendanceBars = [
    { day: "Mon", height: "62%" },
    { day: "Tue", height: "78%" },
    { day: "Wed", height: "91%" },
    { day: "Thu", height: "72%" },
    { day: "Fri", height: "96%" },
    { day: "Sat", height: "83%" },
  ];

  const partnerInitials = ["DP", "CS", "MH", "SV"];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Signature Project Crimson Hero */}
      <section className="relative overflow-hidden bg-[var(--color-primary-dark)] text-white pb-20 pt-14 md:pt-20 md:pb-28">
        <InteractiveGridOverlay cellSize={52} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 min-w-0 space-y-6">
              <div
                data-scroll
                className="scroll-reveal inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-sm bg-white/15 backdrop-blur-xs border border-white/25 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-white"
              >
                <span>Complete School Management ERP</span>
              </div>

              <h1
                data-scroll
                className="scroll-reveal reveal-delay-1 text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.12]"
              >
                Run Every Campus Workflow{" "}
                <span className="text-red-100 block sm:inline">
                  With Complete Clarity
                </span>
              </h1>

              <p
                data-scroll
                className="scroll-reveal reveal-delay-2 text-base sm:text-lg text-red-50/90 leading-relaxed max-w-xl"
              >
                {PUBLIC_BRAND.fullName} connects admissions, academics, fee
                structures, HR payroll, and parent communication into one
                dependable workspace built for modern schools.
              </p>

              {/* CTA Row */}
              <div
                data-scroll
                className="scroll-reveal reveal-delay-3 flex flex-col sm:flex-row gap-3.5 pt-2"
              >
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-6 bg-white text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] font-semibold rounded-xl shadow-lg"
                >
                  <Link to="/demo">
                    Schedule a Live Demo
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white font-semibold rounded-xl backdrop-blur-xs"
                >
                  <Link to="/features">Explore All Modules</Link>
                </Button>
              </div>

              {/* Trust Strip */}
              <div
                data-scroll
                className="scroll-reveal reveal-delay-4 pt-5 flex flex-wrap items-center gap-4 text-sm text-red-100 border-t border-white/15"
              >
                <div className="flex -space-x-2">
                  {partnerInitials.map((code) => (
                    <span
                      key={code}
                      className="w-8 h-8 rounded-full bg-white text-[var(--color-primary)] border-2 border-[var(--color-primary-hover)] flex items-center justify-center text-[11px] font-bold shadow-xs"
                    >
                      {code}
                    </span>
                  ))}
                </div>
                <p>
                  Trusted by{" "}
                  <span className="font-semibold text-white">
                    {PUBLIC_BRAND.metrics.schools} schools
                  </span>{" "}
                  & {PUBLIC_BRAND.metrics.students} learners
                </p>
              </div>
            </div>

            {/* Right Elevated Crisp Product Preview */}
            <div
              data-scroll
              data-scroll-speed="0.04"
              className="lg:col-span-6 min-w-0"
            >
              <div className="scroll-reveal-scale rounded-2xl border border-white/25 bg-white text-slate-900 shadow-2xl overflow-hidden" data-scroll>
                {/* Mock App Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 border-b border-slate-100 bg-slate-50/90">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-md bg-[var(--color-primary)] flex items-center justify-center shrink-0">
                      <GraduationCap className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-xs font-bold text-slate-800 truncate">
                      KarVidya Admin Command Center
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-700 font-semibold shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Session 2026–27
                  </span>
                </div>

                {/* App Body */}
                <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    <div className="min-w-0 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] p-2.5 sm:p-3.5">
                      <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium truncate">
                        Students
                      </p>
                      <p className="mt-1 text-base sm:text-xl font-bold text-[var(--color-primary)]">
                        1,482
                      </p>
                      <p className="mt-0.5 text-[10px] sm:text-[11px] text-slate-600 truncate">
                        +6.4% term
                      </p>
                    </div>
                    <div className="min-w-0 rounded-xl bg-slate-50 border border-slate-200 p-2.5 sm:p-3.5">
                      <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium truncate">
                        Attendance
                      </p>
                      <p className="mt-1 text-base sm:text-xl font-bold text-slate-900">
                        96.2%
                      </p>
                      <p className="mt-0.5 text-[10px] sm:text-[11px] text-emerald-600 font-medium truncate">
                        All synced
                      </p>
                    </div>
                    <div className="min-w-0 rounded-xl bg-slate-50 border border-slate-200 p-2.5 sm:p-3.5">
                      <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium truncate">
                        Collections
                      </p>
                      <p className="mt-1 text-base sm:text-xl font-bold text-slate-900">
                        ₹24.8L
                      </p>
                      <p className="mt-0.5 text-[10px] sm:text-[11px] text-emerald-600 font-medium truncate">
                        92% paid
                      </p>
                    </div>
                  </div>

                  {/* Mini Weekly Attendance Visual */}
                  <div className="rounded-xl border border-slate-200 p-3.5 sm:p-4 bg-white">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold text-slate-800 truncate">
                        Weekly Campus Attendance
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--color-primary)] shrink-0">
                        Avg 91.2%
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-2 sm:gap-2.5 h-20 pt-1">
                      {attendanceBars.map((bar) => (
                        <div
                          key={bar.day}
                          className="flex flex-col items-center gap-1.5 h-full"
                        >
                          <div className="flex-1 w-full max-w-[28px] bg-[var(--color-primary-light)] rounded-md flex items-end overflow-hidden">
                            <div
                              className="w-full bg-linear-to-t from-[var(--color-primary)] to-[var(--color-primary-muted)] rounded-md"
                              style={{ height: bar.height }}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-slate-500 leading-none">
                            {bar.day}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Operations */}
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 sm:p-3.5 space-y-2.5">
                    {[
                      {
                        label: "Class X-A Fee Structure & Merit Discount Applied",
                        status: "Synced",
                      },
                      {
                        label: "Monthly Teacher Payroll Batch Approved",
                        status: "Done",
                      },
                      {
                        label: "Term II Exam Datesheet & Admit Cards Published",
                        status: "Live",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="flex items-center gap-2 text-slate-700 min-w-0 flex-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-primary)] shrink-0" />
                          <span className="truncate font-medium">{row.label}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-semibold text-slate-600 shrink-0">
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elevated Overlapping Metrics Card */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div
          data-scroll
          className="scroll-reveal max-w-6xl mx-auto bg-white rounded-2xl border border-[var(--color-primary-border)] shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white p-4 sm:p-6 flex items-center gap-3 sm:gap-4 hover:bg-[var(--color-primary-light)]/40 transition-colors"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <stat.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-slate-900">
                    {stat.number}
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-slate-500">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Platform Modules */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-scroll
            className="scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
          >
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Platform Capabilities
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Everything your school runs on, engineered together
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Replace disconnected spreadsheets and paper ledgers with
                integrated modules built specifically for K–12 workflows.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="h-10 px-5 border-[var(--color-primary-border)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] rounded-lg font-semibold shrink-0"
            >
              <Link to="/features">
                Explore All 20+ Modules
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const delayClass = `reveal-delay-${(index % 3) + 1}`;
              return (
                <Card
                  key={feature.id}
                  data-scroll
                  className={`scroll-reveal ${delayClass} group relative bg-white border border-slate-200 hover:border-[var(--color-primary-border)] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 rounded-2xl p-0 overflow-hidden`}
                >
                  <div className="h-1 w-full bg-transparent group-hover:bg-[var(--color-primary)] transition-colors" />
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 bg-linear-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                        {feature.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[var(--color-primary)] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                      {feature.description}
                    </p>
                    <Link
                      to={`/features/${feature.slug}`}
                      className="mt-5 inline-flex items-center text-sm font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      Explore module
                      <ArrowRight className="h-4 w-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role-Based Architecture */}
      <section className="py-20 bg-linear-to-b from-[var(--color-primary-light)]/55 to-white border-y border-[var(--color-primary-border)]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-scroll
            className="scroll-reveal text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Role-Based Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Tailored portals for every stakeholder
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every user sees only the tools, schedules, and permissions their
              role requires.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {portals.map((portal, index) => (
              <Card
                key={portal.role}
                data-scroll
                className={`scroll-reveal reveal-delay-${index + 1} rounded-2xl p-0 transition-all duration-300 ${
                  portal.featured
                    ? "bg-white border-2 border-[var(--color-primary)] shadow-xl relative"
                    : "bg-white border border-slate-200 shadow-xs hover:border-[var(--color-primary-border)]"
                }`}
              >
                <CardContent className="p-7 flex flex-col h-full space-y-5">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                        portal.featured
                          ? "bg-[var(--color-primary)] text-white shadow-sm"
                          : "bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary-border)]"
                      }`}
                    >
                      <portal.icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        portal.featured
                          ? "bg-[var(--color-primary-light)] text-[var(--color-primary)] border border-[var(--color-primary-border)]"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {portal.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {portal.role}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {portal.summary}
                    </p>
                  </div>

                  <ul className="space-y-3 pt-4 border-t border-slate-100 flex-1">
                    {portal.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Schools Choose KarVidya + Crimson Security Showcase */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div data-scroll className="scroll-reveal lg:col-span-7 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Why Choose {PUBLIC_BRAND.fullName}
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-8">
                Operational clarity with institutional reliability
              </h2>

              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-[var(--color-primary-light)]/45 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 text-sm">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {benefit.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              data-scroll
              data-scroll-speed="0.03"
              className="lg:col-span-5 min-w-0"
            >
              <Card
                data-scroll
                className="scroll-reveal-scale bg-white border border-[var(--color-primary-border)] rounded-2xl p-0 shadow-lg overflow-hidden"
              >
                {/* Crimson Top Header */}
                <div className="bg-[var(--color-primary-dark)] text-white p-5 sm:p-6 flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      Institutional Governance & Trust
                    </h3>
                    <p className="text-xs text-red-100/85">
                      Audit-ready operations across every campus role
                    </p>
                  </div>
                </div>

                {/* Structured 2x2 Guarantees Grid */}
                <CardContent className="p-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-100">
                    {[
                      {
                        icon: Lock,
                        title: "Role-Scoped Access",
                        detail: "Isolated permissions for admins, teachers & students.",
                      },
                      {
                        icon: IndianRupee,
                        title: "Tamper-Safe Ledgers",
                        detail: "Consistent fee rules, discounts & payroll trails.",
                      },
                      {
                        icon: Clock,
                        title: "Daily Cloud Backups",
                        detail: "Automated snapshots protecting academic archives.",
                      },
                      {
                        icon: TrendingUp,
                        title: "99.9% Availability",
                        detail: "Monitored cloud uptime built for busy exam terms.",
                      },
                    ].map((pillar) => (
                      <div
                        key={pillar.title}
                        className="bg-white p-5 space-y-2 hover:bg-[var(--color-primary-light)]/35 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center">
                          <pillar.icon className="h-4 w-4" />
                        </div>
                        <h4 className="text-sm font-bold text-slate-900">
                          {pillar.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {pillar.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="px-5 sm:px-6 py-4 bg-[var(--color-primary-light)]/55 border-t border-[var(--color-primary-border)]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-700">
                      Guided onboarding & data migration included
                    </span>
                    <Link
                      to="/contact"
                      className="text-[var(--color-primary)] hover:underline font-semibold inline-flex items-center gap-1"
                    >
                      Ask our team
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[var(--color-primary-light)]/40 border-t border-[var(--color-primary-border)]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-scroll
            className="scroll-reveal text-center max-w-2xl mx-auto mb-12"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Customer Stories
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Trusted by school leaders across India
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <Card
                key={t.name}
                data-scroll
                className={`scroll-reveal reveal-delay-${index + 1} bg-white border border-slate-200 hover:border-[var(--color-primary-border)] rounded-2xl p-0 shadow-xs hover:shadow-md transition-all duration-300`}
              >
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      "{t.text}"
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {t.name}
                      </p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <PublicCTASection />
    </div>
  );
}
