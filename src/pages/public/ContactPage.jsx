// pages/public/ContactPage.jsx
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  HeadphonesIcon,
  Globe,
  CheckCircle,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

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
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        school: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 98765 43210", "+91 98765 43211"],
      color: "from-green-500 to-green-700",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@schoolerp.com", "support@schoolerp.com"],
      color: "from-blue-500 to-blue-700",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["123 Education Street", "Mumbai, Maharashtra 400001"],
      color: "from-red-500 to-red-700",
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
      color: "from-purple-500 to-purple-700",
    },
  ];

  const faqs = [
    {
      question: "How quickly can we get started?",
      answer:
        "You can get started within 24 hours. We'll set up your account and provide comprehensive onboarding.",
    },
    {
      question: "Do you provide training?",
      answer:
        "Yes! We provide comprehensive training for all users including administrators, teachers, and staff.",
    },
    {
      question: "What kind of support do you offer?",
      answer:
        "We offer 24/7 email support, phone support during business hours, and dedicated account managers.",
    },
  ];

  const reasons = [
    "Get personalized demo",
    "Discuss pricing options",
    "Technical support",
    "Partnership opportunities",
    "Feature requests",
    "General inquiries",
  ];

    useEffect(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-red-700 via-red-800 to-red-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6 px-6 py-2">
              GET IN TOUCH
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              We'd Love to
              <span className="block bg-linear-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                Hear From You
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
              Have questions about SchoolERP? Our team is here to help you
              transform your school management experience.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="group border-2 border-gray-100 hover:border-red-200 hover:shadow-2xl transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-14 h-14 bg-linear-to-br ${info.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <info.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900 mb-3">
                    {info.title}
                  </h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-gray-600 text-sm mb-1">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-24 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 space-y-10 sm:px-6 lg:px-8">
          <div className="gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Send Us a Message
                </h2>
                <p className="text-lg text-gray-600">
                  Fill out the form below and we'll get back to you within 24
                  hours
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <Card className="border-2 border-gray-100 shadow-xl">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name *
                          </Label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                            className="h-12 border-gray-300 focus:border-red-700 focus:ring-red-700"
                          />
                        </div>

                        <div>
                          <Label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address *
                          </Label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="john@example.com"
                            className="h-12 border-gray-300 focus:border-red-700 focus:ring-red-700"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <Label className="block text-sm font-semibold text-gray-700 mb-2">
                            Phone Number *
                          </Label>
                          <Input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="+91 98765 43210"
                            className="h-12 border-gray-300 focus:border-red-700 focus:ring-red-700"
                          />
                        </div>

                        <div>
                          <Label className="block text-sm font-semibold text-gray-700 mb-2">
                            School Name
                          </Label>
                          <Input
                            name="school"
                            value={formData.school}
                            onChange={handleChange}
                            placeholder="Your school name"
                            className="h-12 border-gray-300 focus:border-red-700 focus:ring-red-700"
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="block text-sm font-semibold text-gray-700 mb-2">
                          Subject *
                        </Label>
                        <Input
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          placeholder="How can we help you?"
                          className="h-12 border-gray-300 focus:border-red-700 focus:ring-red-700"
                        />
                      </div>

                      <div>
                        <Label className="block text-sm font-semibold text-gray-700 mb-2">
                          Message *
                        </Label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          placeholder="Tell us more about your requirements..."
                          className="border-gray-300 focus:border-red-700 focus:ring-red-700 resize-none"
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-red-700 hover:bg-red-800 text-white h-14 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="animate-spin mr-2">⏳</span>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="h-5 w-5 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
                {/* Right Side Info */}
                {/* Why Contact Us */}
                <Card className="border-2 border-gray-100 shadow-xl">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 bg-linear-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center">
                        <MessageSquare className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">
                        Why Contact Us?
                      </h3>
                    </div>

                    <div className="space-y-3">
                      {reasons.map((reason, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                          <span className="text-gray-700">{reason}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

          </div>
          {/* FAQs */}
          <Card className="border-2 border-gray-100 shadow-xl">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                  <HeadphonesIcon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Quick Questions
                </h3>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {faq.question}
                    </h4>
                    <p className="text-sm text-gray-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Support Banner */}
          <Card className="border-2 border-red-200 bg-linear-to-br from-red-50 to-pink-50 shadow-xl">
            <CardContent className="p-8 text-center">
              <Sparkles className="h-12 w-12 text-red-700 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Need Immediate Help?
              </h3>
              <p className="text-gray-600 mb-6">
                Our support team is available 24/7 to assist you
              </p>
              <Button className="bg-red-700 hover:bg-red-800 text-white w-full">
                <Phone className="h-4 w-4 mr-2" />
                Call Us Now
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Map Section (Optional) */}
      {/* <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-2 border-gray-100 shadow-xl overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-red-700 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Visit Our Office
                  </h3>
                  <p className="text-gray-600">
                    123 Education Street, Mumbai, Maharashtra 400001
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 border-red-700 text-red-700 hover:bg-red-50"
                  >
                    <Globe className="h-4 w-4 mr-2" />
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prefer a Live Demo?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Schedule a personalized demo with our team and see SchoolERP in
            action
          </p>
          <Button
            size="lg"
            className="bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transform transition-all duration-300 font-bold text-lg px-12 py-7 rounded-2xl shadow-2xl"
          >
            Schedule a Demo
          </Button>
        </div>
      </section>
    </div>
  );
}
