import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Target,
  Eye,
  Award,
  Users,
  Globe,
  ShieldCheck,
  Heart,
  TrendingUp,
  CheckCircle2,
  Lightbulb,
  HeartHandshake,
} from "lucide-react";
import PublicPageHero from "@/components/public/PublicPageHero";
import PublicCTASection from "@/components/public/PublicCTASection";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";

export function AboutPage() {
  const values = [
    {
      num: "01",
      icon: Lightbulb,
      title: "Purposeful Innovation",
      description:
        "Every feature solves a real campus bottleneck—from multi-step admissions to structured fee schedules.",
    },
    {
      num: "02",
      icon: ShieldCheck,
      title: "Security & Trust",
      description:
        "School records, student data, and financial ledgers are protected with role isolation and strict access controls.",
    },
    {
      num: "03",
      icon: Heart,
      title: "Operational Excellence",
      description:
        "Clean, predictable interfaces that administrators and teachers can adopt rapidly without lengthy training.",
    },
    {
      num: "04",
      icon: HeartHandshake,
      title: "Long-Term Partnership",
      description:
        "Dedicated onboarding, responsive support, and ongoing improvements aligned with academic calendars.",
    },
  ];

  const stats = [
    { number: "10+", label: "Years in EdTech", icon: Award },
    { number: PUBLIC_BRAND.metrics.schools, label: "Schools Served", icon: Users },
    { number: PUBLIC_BRAND.metrics.students, label: "Active Users", icon: Globe },
    { number: PUBLIC_BRAND.metrics.uptime, label: "Platform Uptime", icon: TrendingUp },
  ];

  const team = [
    {
      name: "Nittin Bhagat",
      initials: "NB",
      role: "Co-Founder",
      bio: "Focused on building resilient cloud infrastructure and practical EdTech workflows that empower school teams.",
    },
    {
      name: "Prashant Kumar",
      initials: "PK",
      role: "Co-Founder",
      bio: "Dedicated to simplifying academic operations and helping educational institutions scale with clarity.",
    },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicPageHero
        badge="About KarVidya"
        title="Empowering Schools Through"
        accentTitle="Dependable Digital Infrastructure"
        description="We build practical, modern software that simplifies campus operations, keeps parents informed, and gives educators more time for students."
      />

      {/* Overlapping Brand Metrics Strip */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div
          data-scroll
          className="scroll-reveal max-w-6xl mx-auto bg-white rounded-2xl border border-[var(--color-primary-border)] shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white p-4 sm:p-6 text-center hover:bg-[var(--color-primary-light)]/40 transition-colors"
              >
                <div className="w-11 h-11 bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {stat.number}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card
              data-scroll
              className="scroll-reveal reveal-delay-1 border border-[var(--color-primary-border)] rounded-2xl p-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-8 space-y-5">
                <div className="w-12 h-12 bg-[var(--color-primary)] rounded-xl flex items-center justify-center shadow-xs">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-1">
                    Purpose
                  </p>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Our Mission
                  </h2>
                  <p className="mt-2.5 text-slate-600 leading-relaxed">
                    To equip educational institutions with intuitive, cohesive,
                    and dependable management software so teams spend less time on
                    paperwork and more time mentoring students.
                  </p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {[
                    "Standardize admissions, attendance & fee collection",
                    "Keep teachers, students & parents aligned in real time",
                    "Provide instant operational visibility for leadership",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card
              data-scroll
              className="scroll-reveal reveal-delay-2 border border-slate-200 rounded-2xl p-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <CardContent className="p-8 space-y-5">
                <div className="w-12 h-12 bg-[var(--color-primary-dark)] rounded-xl flex items-center justify-center shadow-xs">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-1">
                    Direction
                  </p>
                  <h2 className="text-2xl font-bold text-slate-900">
                    Our Vision
                  </h2>
                  <p className="mt-2.5 text-slate-600 leading-relaxed">
                    To become the trusted digital backbone for K–12 schools
                    everywhere—uniting academic excellence, transparent finance,
                    and seamless daily communication.
                  </p>
                </div>
                <ul className="space-y-2.5 pt-4 border-t border-slate-100">
                  {[
                    "Reliable cloud accessibility across web & mobile",
                    "Audit-ready academic and financial records",
                    "Continuous refinement driven by educator feedback",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-linear-to-b from-[var(--color-primary-light)]/50 to-white border-y border-[var(--color-primary-border)]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-scroll className="scroll-reveal max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Our Principles
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              What guides every feature we ship
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <Card
                key={value.title}
                data-scroll
                className={`scroll-reveal reveal-delay-${idx + 1} bg-white border border-slate-200 hover:border-[var(--color-primary-border)] rounded-2xl p-0 shadow-xs hover:shadow-md transition-all duration-300`}
              >
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] rounded-xl flex items-center justify-center">
                      <value.icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold text-[var(--color-primary-border)]">
                      {value.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-scroll className="scroll-reveal text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Leadership
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Meet the team behind {PUBLIC_BRAND.fullName}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {team.map((member, idx) => (
              <Card
                key={member.name}
                data-scroll
                className={`scroll-reveal reveal-delay-${idx + 1} border border-slate-200 hover:border-[var(--color-primary-border)] rounded-2xl p-0 shadow-xs hover:shadow-md transition-all duration-300`}
              >
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white font-bold text-lg flex items-center justify-center shrink-0 shadow-sm">
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] mt-0.5">
                      {member.role}
                    </p>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <PublicCTASection
        title="Partner with KarVidya for your school"
        description={`Join ${PUBLIC_BRAND.metrics.schools} schools running smoother academic and administrative workflows.`}
      />
    </div>
  );
}
