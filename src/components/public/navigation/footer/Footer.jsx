import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  GraduationCap,
  ArrowUpRight,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", path: "/" },
    { label: "Features", path: "/features" },
    { label: "About Us", path: "/about" },
    { label: "Request a Demo", path: "/demo" },
    { label: "Contact Sales", path: "/contact" },
    { label: "Portal Login", path: "/login" },
  ];

  const moduleLinks = [
    { name: "Smart Dashboards", slug: "dashboards" },
    { name: "Student Management", slug: "student-management" },
    { name: "Teacher & HR Suite", slug: "teacher-management" },
    { name: "Fee & Discount Billing", slug: "fee-management" },
    { name: "Timetable & Scheduling", slug: "timetable-management" },
    { name: "Transport Tracking", slug: "transport-management" },
  ];

  return (
    <footer className="bg-[var(--color-background)] text-slate-700 border-t border-[var(--color-primary-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center shadow-sm">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-slate-900 tracking-tight">
                  {PUBLIC_BRAND.namePrefix}
                  <span className="text-[var(--color-primary)]">
                    {PUBLIC_BRAND.nameAccent}
                  </span>
                </span>
                <p className="text-xs font-medium text-slate-500">
                  {PUBLIC_BRAND.tagline}
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Built for modern K–12 institutions to unify admissions, academics,
              fee structures, payroll, and parent communication in one secure
              cloud platform.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[var(--color-primary-border)] text-xs font-medium text-slate-700 shadow-2xs">
              <ShieldCheck className="h-4 w-4 text-[var(--color-primary)] shrink-0" />
              <span>Role-based access • Encrypted cloud backups</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
              Platform
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-600 hover:text-[var(--color-primary)] font-medium transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Modules */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
              Core Modules
            </h4>
            <ul className="space-y-2.5">
              {moduleLinks.map((mod) => (
                <li key={mod.slug}>
                  <Link
                    to={`/features/${mod.slug}`}
                    className="text-sm text-slate-600 hover:text-[var(--color-primary)] font-medium transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{mod.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 text-[var(--color-primary)] transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href={PUBLIC_BRAND.phoneHref}
                  className="flex items-center gap-3 hover:text-[var(--color-primary)] font-medium transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>{PUBLIC_BRAND.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${PUBLIC_BRAND.supportEmail}`}
                  className="flex items-center gap-3 hover:text-[var(--color-primary)] font-medium transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>{PUBLIC_BRAND.supportEmail}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-lg bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="h-3.5 w-3.5" />
                </span>
                <div className="space-y-0.5 text-xs text-slate-600 pt-1">
                  {PUBLIC_BRAND.hours.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="border-t border-[var(--color-primary-border)]/70 bg-[var(--color-primary-light)]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p>
            © {currentYear} {PUBLIC_BRAND.fullName} by{" "}
            <span className="text-[var(--color-primary)] font-semibold">
              The TechNous
            </span>
            . All rights reserved.
          </p>
          <p>Designed for Schools, Administrators, Teachers & Families</p>
        </div>
      </div>
    </footer>
  );
}
