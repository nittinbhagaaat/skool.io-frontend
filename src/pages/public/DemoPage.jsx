// pages/public/DemoPage.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Play,
  Calendar,
  Clock,
  Users,
  CheckCircle,
  Phone,
  Mail,
  Video,
  Sparkles,
  Star,
  Download,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

export function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false);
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
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success("Demo scheduled successfully! We'll contact you shortly.");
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
    }, 1500);
  };

  const demoFeatures = [
    "Complete platform walkthrough",
    "Live Q&A session with experts",
    "Customized to your school needs",
    "No commitment required",
    "Free consultation included",
    "Recording provided after session",
  ];

  const demoStats = [
    { icon: Users, value: "500+", label: "Schools Trust Us" },
    { icon: Star, value: "4.9/5", label: "Average Rating" },
    { icon: Clock, value: "30 Min", label: "Demo Duration" },
    { icon: Video, value: "Live", label: "Interactive Session" },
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

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-red-700 via-red-800 to-red-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6 px-6 py-2">
              LIVE DEMO
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              See SchoolERP
              <span className="block bg-linear-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                In Action
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed mb-8">
              Watch our demo video or schedule a personalized live session with
              our experts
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

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {demoStats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-7 w-7 text-red-700" />
                </div>
                <div className="text-3xl font-bold text-red-700 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 font-semibold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Demo Section */}
      <section className="py-24 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Watch Our Demo Video
            </h2>
            <p className="text-lg text-gray-600">
              Get a quick overview of SchoolERP in just 5 minutes
            </p>
          </div>

          <Card className="border-2 p-0 border-gray-100 shadow-2xl overflow-hidden max-w-5xl mx-auto">
            <CardContent className="p-0">
              <div className="relative aspect-video bg-linear-to-br from-gray-900 to-gray-800">
                {!isPlaying ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="group relative"
                    >
                      <div className="absolute inset-0 bg-red-700 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                      <div className="relative w-24 h-24 bg-red-700 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="h-12 w-12 text-white ml-2" />
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    {/* Replace this with actual video embed */}
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                      title="SchoolERP Demo"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Video Features */}
          <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {demoFeatures.slice(0, 3).map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200"
              >
                <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                <span className="text-gray-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Demo Form */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div>
            {/* Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Schedule a Live Demo
                </h2>
                <p className="text-lg text-gray-600">
                  Book a personalized demo session with our experts
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 justify-between">
                <Card className="border-2 p-0 border-gray-100 shadow-xl">
                  <CardContent className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name *
                          </label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="John Doe"
                            className="h-12"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address *
                          </label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="john@school.com"
                            className="h-12"
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Phone Number *
                          </label>
                          <Input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            placeholder="+91 98765 43210"
                            className="h-12"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            School Name *
                          </label>
                          <Input
                            name="school"
                            value={formData.school}
                            onChange={handleChange}
                            required
                            placeholder="Your school name"
                            className="h-12"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Your Role *
                        </label>
                        <select
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          required
                          className="w-full h-12 px-3 rounded-md border border-gray-300 focus:border-red-700 focus:ring-red-700"
                        >
                          <option value="">Select your role</option>
                          <option value="principal">Principal</option>
                          <option value="admin">Administrator</option>
                          <option value="teacher">Teacher</option>
                          <option value="owner">School Owner</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Preferred Date *
                          </label>
                          <Input
                            type="date"
                            name="preferredDate"
                            value={formData.preferredDate}
                            onChange={handleChange}
                            required
                            className="h-12"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Preferred Time *
                          </label>
                          <select
                            name="preferredTime"
                            value={formData.preferredTime}
                            onChange={handleChange}
                            required
                            className="w-full h-12 px-3 rounded-md border border-gray-300 focus:border-red-700 focus:ring-red-700"
                          >
                            <option value="">Select time</option>
                            {timeSlots.map((slot) => (
                              <option key={slot} value={slot}>
                                {slot}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Additional Requirements
                        </label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows={4}
                          placeholder="Any specific features you'd like to see?"
                          className="resize-none"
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
                            Scheduling...
                          </>
                        ) : (
                          <>
                            <Calendar className="h-5 w-5 mr-2" />
                            Schedule Demo
                          </>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Right Side Info */}
                <div className="space-y-8">
                  {/* What to Expect */}
                  <Card className="border-2 p-0 border-gray-100 shadow-xl">
                    <CardContent className="p-8">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-linear-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center">
                          <Sparkles className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">
                          What to Expect
                        </h3>
                      </div>

                      <div className="space-y-3">
                        {demoFeatures.map((feature, index) => (
                          <div key={index} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                            <span className="text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Contact Info */}
                  <Card className="border-2 p-0 border-red-200 bg-linear-to-br from-red-50 to-pink-50 shadow-xl">
                    <CardContent className="p-8 text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Need Immediate Help?
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Our team is available to answer your questions
                      </p>
                      <div className="space-y-3">
                        <div className="flex items-center justify-center gap-3 text-gray-700">
                          <Phone className="h-5 w-5 text-red-700" />
                          <span className="font-semibold">+91 98765 43210</span>
                        </div>
                        <div className="flex items-center justify-center gap-3 text-gray-700">
                          <Mail className="h-5 w-5 text-red-700" />
                          <span className="font-semibold">
                            demo@schoolerp.com
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Join hundreds of schools that have already made the switch
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transform transition-all duration-300 font-bold text-lg px-12 py-7 rounded-2xl shadow-2xl"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Brochure
            </Button>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-3 border-white text-white hover:bg-white/10 backdrop-blur-sm font-bold text-lg px-12 py-7 rounded-2xl"
              >
                Contact Sales
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
