import { useEffect, useState } from "react";
import { submitQuery } from "@/services/query.service";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  Clock,
  Send,
  HeadphonesIcon,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import PublicPageHero from "@/components/public/PublicPageHero";
import PublicCTASection from "@/components/public/PublicCTASection";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitQuery({
        ...formData,
        category: formData.school || "General Inquiry",
      });
      toast.success("Message sent successfully. Our team will respond shortly.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        school: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Error submitting contact form:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      question: "How quickly can our school go live?",
      answer:
        "Most institutions launch within 24–48 hours with guided onboarding for classes, fee structures, and staff accounts.",
    },
    {
      question: "Do you provide staff and faculty training?",
      answer:
        "Yes. Dedicated sessions are included for school admins, operators, and teachers.",
    },
    {
      question: "What ongoing support is included?",
      answer:
        "You receive priority email support, phone assistance during business hours, and a dedicated onboarding contact.",
    },
  ];

  const reasons = [
    "Request a tailored platform walkthrough",
    "Discuss institutional pricing and onboarding",
    "Migrate student & fee data cleanly",
    "Technical support & account assistance",
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicPageHero
        badge="Contact Us"
        title="Talk With Our"
        accentTitle="School Onboarding Team"
        description="Have questions about modules, implementation timelines, or pricing? Send us a note and we will respond within one business day."
      />

      {/* Overlapping Contact Channels Card */}
      <section className="relative z-10 -mt-10 px-4 sm:px-6 lg:px-8">
        <div
          data-scroll
          className="scroll-reveal max-w-6xl mx-auto bg-white rounded-2xl border border-[var(--color-primary-border)] shadow-xl overflow-hidden"
        >
          <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="p-6 flex items-start gap-4 hover:bg-[var(--color-primary-light)]/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Phone Support
                </h3>
                <a
                  href={PUBLIC_BRAND.phoneHref}
                  className="mt-1 block text-sm font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {PUBLIC_BRAND.phone}
                </a>
                <p className="text-xs text-slate-500 mt-1">
                  Direct sales & onboarding desk
                </p>
              </div>
            </div>

            <div className="p-6 flex items-start gap-4 hover:bg-[var(--color-primary-light)]/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Email Us
                </h3>
                <a
                  href={`mailto:${PUBLIC_BRAND.supportEmail}`}
                  className="mt-1 block text-sm font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {PUBLIC_BRAND.supportEmail}
                </a>
                <p className="text-xs text-slate-500 mt-1">
                  Typical reply under 24 hours
                </p>
              </div>
            </div>

            <div className="p-6 flex items-start gap-4 hover:bg-[var(--color-primary-light)]/35 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary-light)] border border-[var(--color-primary-border)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Business Hours
                </h3>
                <div className="mt-1 space-y-0.5 text-xs text-slate-600">
                  {PUBLIC_BRAND.hours.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form + Context Column */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Contact Form */}
            <div data-scroll className="scroll-reveal lg:col-span-7 min-w-0">
              <Card className="border border-slate-200 rounded-2xl p-0 shadow-sm">
                <CardContent className="p-6 sm:p-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Share your institution details and how our team can help.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name" className="text-xs font-semibold text-slate-700">
                          Full Name *
                        </Label>
                        <Input
                          id="contact-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Dr. Aarav Mehta"
                          className="h-10 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email" className="text-xs font-semibold text-slate-700">
                          Email Address *
                        </Label>
                        <Input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="principal@school.edu"
                          className="h-10 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone" className="text-xs font-semibold text-slate-700">
                          Phone Number *
                        </Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 98765 43210"
                          className="h-10 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-school" className="text-xs font-semibold text-slate-700">
                          School / Institution Name
                        </Label>
                        <Input
                          id="contact-school"
                          name="school"
                          value={formData.school}
                          onChange={handleChange}
                          placeholder="Your school name"
                          className="h-10 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-subject" className="text-xs font-semibold text-slate-700">
                        Subject *
                      </Label>
                      <Input
                        id="contact-subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        placeholder="How can we help your school?"
                        className="h-10 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message" className="text-xs font-semibold text-slate-700">
                        Message *
                      </Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your student strength, key modules needed, or questions..."
                        className="border-slate-300 focus-visible:ring-[var(--color-primary)] resize-none"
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
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar Info */}
            <div data-scroll className="scroll-reveal reveal-delay-2 lg:col-span-5 min-w-0 space-y-6">
              <Card className="border border-slate-200 rounded-2xl p-0 shadow-xs">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">
                    How We Can Help
                  </h3>
                  <ul className="space-y-3">
                    {reasons.map((reason) => (
                      <li
                        key={reason}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border border-slate-200 rounded-2xl p-0 shadow-xs">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <HeadphonesIcon className="h-5 w-5 text-[var(--color-primary)]" />
                    <h3 className="text-lg font-bold text-slate-900">
                      Frequently Asked Questions
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80"
                      >
                        <h4 className="text-sm font-semibold text-slate-900">
                          {faq.question}
                        </h4>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-[var(--color-primary-border)] bg-[var(--color-primary-light)] rounded-2xl p-0 shadow-xs">
                <CardContent className="p-6 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      Need immediate assistance?
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Speak directly with our support team.
                    </p>
                  </div>
                  <Button
                    asChild
                    size="sm"
                    className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shrink-0 rounded-lg"
                  >
                    <a href={PUBLIC_BRAND.phoneHref}>
                      <Phone className="h-3.5 w-3.5 mr-1.5" />
                      Call Now
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <PublicCTASection
        title="Prefer a live guided walkthrough?"
        description="Schedule a 30-minute session tailored to your school's academics and fee workflows."
        secondaryLabel="Explore Features"
        secondaryTo="/features"
      />
    </div>
  );
}
