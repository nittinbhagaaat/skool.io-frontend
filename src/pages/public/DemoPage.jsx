import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Phone,
  Mail,
  Video,
  Star,
  Loader2,
  LayoutDashboard,
  UserPlus,
  IndianRupee,
  BookOpen,
} from "lucide-react";
import { toast } from "sonner";
import PublicPageHero from "@/components/public/PublicPageHero";
import PublicCTASection from "@/components/public/PublicCTASection";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";

const WALKTHROUGH_TABS = [
  {
    id: "overview",
    label: "Admin Overview",
    icon: LayoutDashboard,
    headline: "Real-Time Institutional Health",
    summary:
      "Track daily student and faculty attendance, monthly fee receipts, pending inquiries, and upcoming academic datesheets from one screen.",
    highlights: [
      "Live attendance percentage & absentee alerts",
      "Monthly income vs. expense visual analytics",
      "Global Cmd+K command search across modules",
    ],
  },
  {
    id: "admissions",
    label: "Admissions & HR",
    icon: UserPlus,
    headline: "Structured Multi-Step Onboarding",
    summary:
      "Standardize student admissions and teacher recruitment with consistent step-by-step intake, document drag-and-drop uploads, and ID generation.",
    highlights: [
      "Step-validated student & guardian intake",
      "Automatic roll numbers & section assignment",
      "Bulk CSV import for fast session setup",
    ],
  },
  {
    id: "fees",
    label: "Fee & Discounts",
    icon: IndianRupee,
    headline: "Connected Fee Structures & Concessions",
    summary:
      "Create reusable fee heads and percentage discount tiers, attach them to classes, and compute net payable student ledgers automatically.",
    highlights: [
      "Class-linked multi-component fee structures",
      "Merit, sibling & scholarship discount templates",
      "Instant receipt calculation & overdue tracking",
    ],
  },
  {
    id: "academics",
    label: "Academics & Exams",
    icon: BookOpen,
    headline: "Timetables, Exams & Report Cards",
    summary:
      "Coordinate periods, exam datesheets, marks entry, and verified digital student performance reports across every class and section.",
    highlights: [
      "Conflict-free class period & schedule builder",
      "Streamlined teacher marks & grade entry",
      "Downloadable report cards & TC/Bonafide certificates",
    ],
  },
];

export function DemoPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    role: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      toast.success("Demo scheduled successfully. Calendar invite details will follow shortly.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        school: "",
        role: "",
        preferredDate: "",
        preferredTime: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 800);
  };

  const demoFeatures = [
    "30-minute tailored walkthrough for your school",
    "Live Q&A with a product specialist",
    "Fee structure, HR & academic flow review",
    "Guidance on data migration & onboarding timeline",
    "Zero obligation or credit card required",
  ];

  const demoStats = [
    { icon: Users, value: PUBLIC_BRAND.metrics.schools, label: "Schools Onboarded" },
    { icon: Star, value: "4.9/5", label: "Onboarding Rating" },
    { icon: Clock, value: "30 Min", label: "Session Length" },
    { icon: Video, value: "1-on-1", label: "Live Walkthrough" },
  ];

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const currentTab =
    WALKTHROUGH_TABS.find((t) => t.id === activeTab) || WALKTHROUGH_TABS[0];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicPageHero
        badge="Live Product Demo"
        title="See KarVidya"
        accentTitle="Configured For Your School"
        description="Explore our core workflows below or book a personalized 30-minute live session with an onboarding specialist."
      />

      {/* Overlapping Metrics Strip */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div
          data-scroll
          className="scroll-reveal max-w-6xl mx-auto bg-white rounded-2xl border border-[var(--color-primary-border)] shadow-xl overflow-hidden"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-100">
            {demoStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white p-4 sm:p-6 text-center hover:bg-[var(--color-primary-light)]/40 transition-colors"
              >
                <div className="w-10 h-10 bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-5 w-5" />
                </div>
                <div className="text-2xl font-bold text-slate-900">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Walkthrough Preview */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-scroll className="scroll-reveal text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
              Interactive Tour Preview
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Preview key portal workflows
            </h2>
          </div>

          <Card
            data-scroll
            className="scroll-reveal-scale border border-[var(--color-primary-border)] rounded-2xl overflow-hidden p-0 shadow-lg"
          >
            {/* Tab Bar */}
            <div className="flex flex-wrap gap-2 p-4 bg-[var(--color-primary-light)]/50 border-b border-[var(--color-primary-border)]/70">
              {WALKTHROUGH_TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <Button
                    key={tab.id}
                    type="button"
                    size="sm"
                    variant={selected ? "default" : "ghost"}
                    onClick={() => setActiveTab(tab.id)}
                    className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                      selected
                        ? "bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-xs"
                        : "text-slate-700 hover:text-[var(--color-primary)] hover:bg-white"
                    }`}
                  >
                    <tab.icon className="h-4 w-4 mr-1.5" />
                    {tab.label}
                  </Button>
                );
              })}
            </div>

            <CardContent className="p-6 sm:p-8 bg-linear-to-br from-[var(--color-primary)] via-[var(--color-primary-hover)] to-[var(--color-primary-dark)] text-white">
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold text-white">
                    <currentTab.icon className="h-3.5 w-3.5" />
                    {currentTab.label}
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    {currentTab.headline}
                  </h3>
                  <p className="text-sm text-red-50/90 leading-relaxed">
                    {currentTab.summary}
                  </p>
                </div>

                <div className="md:col-span-5 bg-white text-slate-900 rounded-xl p-5 space-y-3 shadow-md">
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                    Covered In Live Demo
                  </p>
                  {currentTab.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Schedule Form Section */}
      <section className="py-20 bg-linear-to-b from-[var(--color-primary-light)]/45 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-scroll className="scroll-reveal max-w-2xl mb-10">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Schedule Your Live Demo
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Choose a convenient date and time slot for your school team.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div data-scroll className="scroll-reveal lg:col-span-7 min-w-0">
              <Card className="bg-white border border-slate-200 rounded-2xl p-0 shadow-sm">
                <CardContent className="p-6 sm:p-8">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="demo-name" className="text-xs font-semibold text-slate-700">
                          Full Name *
                        </Label>
                        <Input
                          id="demo-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Dr. Aarav Mehta"
                          className="h-10 border-slate-300"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="demo-email" className="text-xs font-semibold text-slate-700">
                          Work Email *
                        </Label>
                        <Input
                          id="demo-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="admin@school.edu"
                          className="h-10 border-slate-300"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="demo-phone" className="text-xs font-semibold text-slate-700">
                          Phone Number *
                        </Label>
                        <Input
                          id="demo-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 98765 43210"
                          className="h-10 border-slate-300"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="demo-school" className="text-xs font-semibold text-slate-700">
                          School Name *
                        </Label>
                        <Input
                          id="demo-school"
                          name="school"
                          value={formData.school}
                          onChange={handleChange}
                          required
                          placeholder="Your school name"
                          className="h-10 border-slate-300"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="demo-role" className="text-xs font-semibold text-slate-700">
                        Your Role *
                      </Label>
                      <select
                        id="demo-role"
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                        className="w-full h-10 px-3 text-sm rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                      >
                        <option value="">Select your role</option>
                        <option value="principal">Principal</option>
                        <option value="admin">School Administrator</option>
                        <option value="director">Director / Trustee</option>
                        <option value="teacher">Faculty Coordinator</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="demo-date" className="text-xs font-semibold text-slate-700">
                          Preferred Date *
                        </Label>
                        <Input
                          id="demo-date"
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          required
                          className="h-10 border-slate-300"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="demo-time" className="text-xs font-semibold text-slate-700">
                          Preferred Time *
                        </Label>
                        <select
                          id="demo-time"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          required
                          className="w-full h-10 px-3 text-sm rounded-md border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        >
                          <option value="">Select time slot</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot} IST
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="demo-message" className="text-xs font-semibold text-slate-700">
                        Priority Topics (Optional)
                      </Label>
                      <Textarea
                        id="demo-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="e.g. Fee structures, HR payroll, student portal, or mobile app"
                        className="border-slate-300 resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-11 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-semibold rounded-xl shadow-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Scheduling Session...
                        </>
                      ) : (
                        <>
                          <Calendar className="h-4 w-4 mr-2" />
                          Confirm Demo Request
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div data-scroll className="scroll-reveal reveal-delay-2 lg:col-span-5 min-w-0 space-y-6">
              <Card className="bg-white border border-slate-200 rounded-2xl p-0 shadow-xs">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">
                    What To Expect
                  </h3>
                  <ul className="space-y-3">
                    {demoFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] rounded-2xl p-0 shadow-xs">
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-base font-bold text-slate-900">
                    Prefer to speak right away?
                  </h3>
                  <p className="text-xs text-slate-600">
                    Connect with our onboarding desk directly during business
                    hours.
                  </p>
                  <div className="space-y-2 pt-1 text-sm">
                    <a
                      href={PUBLIC_BRAND.phoneHref}
                      className="flex items-center gap-2.5 font-medium text-slate-800 hover:text-[var(--color-primary)]"
                    >
                      <Phone className="h-4 w-4 text-[var(--color-primary)]" />
                      <span>{PUBLIC_BRAND.phone}</span>
                    </a>
                    <a
                      href={`mailto:${PUBLIC_BRAND.supportEmail}`}
                      className="flex items-center gap-2.5 font-medium text-slate-800 hover:text-[var(--color-primary)]"
                    >
                      <Mail className="h-4 w-4 text-[var(--color-primary)]" />
                      <span>{PUBLIC_BRAND.supportEmail}</span>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <PublicCTASection
        title="Have specific questions before scheduling?"
        description="Send our team a quick message and we will share module documentation and onboarding details."
        primaryLabel="Contact Sales"
        primaryTo="/contact"
        secondaryLabel="Browse All Features"
        secondaryTo="/features"
      />
    </div>
  );
}
