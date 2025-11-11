// pages/public/HomePage.jsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  BookOpen,
  Calendar,
  DollarSign,
  FileText,
  Bus,
  Shield,
  TrendingUp,
  CheckCircle,
  Star,
  Award,
  Zap,
  Clock,
  ArrowRight,
  Sparkles,
  BarChart,
  Globe,
} from "lucide-react";

export function HomePage() {
  const features = [
    {
      icon: Users,
      title: "Student Management",
      description:
        "Comprehensive student profiles with academic, behavioral, and personal data tracking.",
      gradient: "from-blue-500 to-blue-700",
    },
    {
      icon: BookOpen,
      title: "Academic Management",
      description:
        "Streamline courses, grading, timetables, and examination processes efficiently.",
      gradient: "from-purple-500 to-purple-700",
    },
    {
      icon: DollarSign,
      title: "Fee Management",
      description:
        "Automated fee collection, payment tracking, and online payment integration.",
      gradient: "from-green-500 to-green-700",
    },
    {
      icon: Calendar,
      title: "Attendance Tracking",
      description:
        "Real-time attendance management with automated alerts for parents and staff.",
      gradient: "from-orange-500 to-orange-700",
    },
    {
      icon: Bus,
      title: "Transport Management",
      description:
        "Track routes, vehicles, drivers, and student transport allocation seamlessly.",
      gradient: "from-cyan-500 to-cyan-700",
    },
    {
      icon: FileText,
      title: "Report Generation",
      description:
        "Generate comprehensive reports, certificates, and documents automatically.",
      gradient: "from-pink-500 to-pink-700",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      text: "Save time with automated administrative tasks",
      color: "text-yellow-600",
    },
    {
      icon: Users,
      text: "Enhance parent-teacher communication",
      color: "text-blue-600",
    },
    {
      icon: BarChart,
      text: "Real-time access to student performance",
      color: "text-purple-600",
    },
    {
      icon: Shield,
      text: "Cloud-based secure data management",
      color: "text-green-600",
    },
    {
      icon: Globe,
      text: "Mobile-friendly responsive design",
      color: "text-cyan-600",
    },
    {
      icon: Clock,
      text: "24/7 customer support",
      color: "text-orange-600",
    },
  ];

  const stats = [
    { number: "500+", label: "Schools Trust Us", icon: Award },
    { number: "50K+", label: "Active Students", icon: Users },
    { number: "5K+", label: "Teachers", icon: BookOpen },
    { number: "99.9%", label: "Uptime", icon: TrendingUp },
  ];

  const testimonials = [
    {
      name: "Dr. Priya Sharma",
      role: "Principal, Delhi Public School",
      image: "https://ui-avatars.com/api/?name=Priya+Sharma&background=ef4444&color=fff",
      rating: 5,
      text: "SchoolERP has transformed how we manage our institution. The automation saves us countless hours every week!",
    },
    {
      name: "Rajesh Kumar",
      role: "Administrator, Cambridge School",
      image: "https://ui-avatars.com/api/?name=Rajesh+Kumar&background=ef4444&color=fff",
      rating: 5,
      text: "Outstanding platform with excellent support. Parent engagement has improved dramatically since implementation.",
    },
    {
      name: "Anjali Patel",
      role: "IT Head, Modern High School",
      image: "https://ui-avatars.com/api/?name=Anjali+Patel&background=ef4444&color=fff",
      rating: 5,
      text: "The most comprehensive school management system we've used. Highly recommended for any educational institution!",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Hero Section */}
      <section className="relative">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full border border-white/30">
                <Sparkles className="h-5 w-5" />
                <span className="font-semibold">
                  Most Innovative School Management ERP
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
                Transform Your
                <span className="block bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                  School Management
                </span>
              </h1>

              {/* Description */}
              <p className="text-base md:text-lg text-gray-100 leading-relaxed">
                Amplify your school with cutting-edge cloud software to
                digitalize, automate, and elevate academic excellence.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3">
                {["Cloud-Based", "AI-Powered", "Secure", "24/7 Support"].map(
                  (tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-2 text-sm font-medium"
                    >
                      {tag}
                    </Badge>
                  )
                )}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/demo" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transform transition-all duration-200 font-bold text-lg shadow-2xl group"
                  >
                    Get Free Demo
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/features" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm font-semibold text-lg"
                  >
                    Explore Features
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white bg-gray-300"
                    ></div>
                  ))}
                </div>
                <div className="text-white">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-200">
                    Trusted by 500+ schools
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Image/Mockup */}
            <div className="hidden md:block relative animate-fade-in-right">
              <div className="relative">
                {/* Floating Card 1 */}
                <div className="absolute -top-10 -left-10 bg-white rounded-2xl shadow-2xl p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        98% Uptime
                      </div>
                      <div className="text-xs text-gray-500">
                        Rock-solid reliability
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Card 2 */}
                <div className="absolute -bottom-10 -right-10 bg-white rounded-2xl shadow-2xl p-4 animate-float animation-delay-2000">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        50K+ Students
                      </div>
                      <div className="text-xs text-gray-500">
                        And growing daily
                      </div>
                    </div>
                  </div>
                </div>

                {/* Main Dashboard Mockup */}
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-red-700 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                        <BarChart className="h-10 w-10 text-white" />
                      </div>
                      <div className="text-gray-600 font-semibold">
                        Dashboard Preview
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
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

      {/* Stats Section with Animation */}
      <section className="py-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-red-200 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                <div className="relative">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <stat.icon className="h-6 w-6 text-red-700" />
                  </div>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-red-700 to-red-900 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-semibold">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section with Enhanced Design */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-20 animate-fade-in-up">
            <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
              POWERFUL FEATURES
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Everything Your School Needs
              <span className="block text-red-700">In One Platform</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Comprehensive tools designed to streamline operations and enhance
              educational excellence
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity rounded-3xl`}
                ></div>

                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                  >
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-red-700 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  {/* Learn More Link */}
                  <Link
                    to="/features"
                    className="inline-flex items-center text-red-700 font-semibold group-hover:gap-3 transition-all"
                  >
                    Learn More
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-16">
            <Link to="/features">
              <Button
                size="lg"
                className="bg-red-700 hover:bg-red-800 text-white font-bold text-lg px-12 py-6 rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Explore All 50+ Features
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section with Modern Design */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
                  WHY CHOOSE US
                </Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                  Built For Modern
                  <span className="block text-red-700">Educational Excellence</span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Save time, enhance communication, and focus on what truly
                  matters - educating the next generation.
                </p>
              </div>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all duration-300"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${benefit.color} bg-opacity-10 group-hover:scale-110 transition-transform`}
                    >
                      <benefit.icon
                        className={`h-6 w-6 ${benefit.color}`}
                      />
                    </div>
                    <div>
                      <span className="text-lg font-semibold text-gray-900 group-hover:text-red-700 transition-colors">
                        {benefit.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="relative">
              {/* Background Decoration */}
              <div className="absolute -inset-4 bg-gradient-to-br from-red-100 to-pink-100 rounded-3xl transform rotate-3 opacity-50"></div>

              {/* Main Card */}
              <Card className="relative p-0 bg-white border-2 border-red-100 shadow-2xl rounded-3xl overflow-hidden">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className="bg-gradient-to-br from-red-700 to-red-900 p-8 text-white">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <Shield className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">
                          Enterprise Security
                        </h3>
                        <p className="text-white/80">
                          Bank-level protection
                        </p>
                      </div>
                    </div>

                    {/* Progress Bars */}
                    <div className="space-y-4">
                      {[
                        { label: "Data Encryption", value: 100 },
                        { label: "Uptime Guarantee", value: 99.9 },
                        { label: "Customer Satisfaction", value: 98 },
                      ].map((item, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-2">
                            <span>{item.label}</span>
                            <span className="font-bold">{item.value}%</span>
                          </div>
                          <div className="w-full bg-white/20 rounded-full h-2">
                            <div
                              className="bg-white h-2 rounded-full transition-all duration-1000"
                              style={{ width: `${item.value}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Section */}
                  <div className="p-8 bg-gradient-to-br from-gray-50 to-white">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      {[
                        { icon: Award, label: "ISO Certified" },
                        { icon: Shield, label: "GDPR Compliant" },
                        { icon: Lock, label: "SSL Secure" },
                      ].map((item, i) => (
                        <div key={i} className="space-y-2">
                          {/* <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mx-auto">
                            <item.icon className="h-6 w-6 text-red-700" />
                          </div> */}
                          <div className="text-xs font-semibold text-gray-700">
                            {item.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
              TESTIMONIALS
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Loved by Schools Worldwide
            </h2>
            <p className="text-xl text-gray-600">
              See what our customers have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="group bg-white hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-red-200 rounded-2xl overflow-hidden hover:-translate-y-2"
              >
                <CardContent className="p-8">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border-2 border-red-200"
                    />
                    <div>
                      <div className="font-bold text-gray-900">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Enhanced Design */}
      <section className="relative py-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 bg-yellow-200/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-16 w-16 text-yellow-300 mx-auto mb-8 animate-bounce" />

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            Join 500+ schools already using SchoolERP to streamline operations
            and improve student outcomes
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/demo">
              <Button
                size="lg"
                className="bg-white text-red-700 hover:bg-gray-100 hover:scale-110 transform transition-all duration-300 font-bold text-lg px-12 py-7 rounded-2xl shadow-2xl group"
              >
                Schedule a Demo
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-3 border-white text-white hover:bg-white/10 backdrop-blur-sm font-bold text-lg px-12 py-7 rounded-2xl"
              >
                Contact Sales
              </Button>
            </Link>
          </div>

          {/* Trust Badge */}
          <div className="mt-12 inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <CheckCircle className="h-5 w-5 text-green-400" />
            <span className="text-white font-semibold">
              No credit card required • Free 30-day trial • Cancel anytime
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
