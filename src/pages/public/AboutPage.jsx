// pages/public/AboutPage.jsx
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Target,
  Eye,
  Award,
  Users,
  Globe,
  Shield,
  Zap,
  Heart,
  TrendingUp,
  CheckCircle,
  Star,
  Lightbulb,
  Rocket,
  HeartHandshake,
} from "lucide-react";
import { useEffect } from "react";

export function AboutPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "We constantly evolve our platform with cutting-edge technology to meet modern educational needs.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: Shield,
      title: "Security",
      description:
        "Your data security is our priority. We implement bank-level encryption and security measures.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, ensuring the highest quality service for schools.",
      color: "from-red-500 to-pink-500",
    },
    {
      icon: HeartHandshake,
      title: "Partnership",
      description:
        "We build lasting partnerships with schools, supporting them every step of their digital journey.",
      color: "from-purple-500 to-indigo-500",
    },
  ];

  const stats = [
    { number: "10+", label: "Years Experience", icon: Award },
    { number: "500+", label: "Schools Served", icon: Users },
    { number: "50K+", label: "Active Users", icon: Globe },
    { number: "99.9%", label: "Uptime", icon: TrendingUp },
  ];

  const milestones = [
    {
      year: "2015",
      title: "Company Founded",
      description: "Started with a vision to transform school management",
    },
    {
      year: "2017",
      title: "First 100 Schools",
      description: "Reached our first major milestone of 100+ schools",
    },
    {
      year: "2020",
      title: "Cloud Migration",
      description:
        "Fully migrated to cloud infrastructure for better scalability",
    },
    {
      year: "2023",
      title: "AI Integration",
      description: "Integrated AI-powered analytics and insights",
    },
    {
      year: "2025",
      title: "500+ Schools",
      description: "Serving over 500 schools with 50,000+ active users",
    },
  ];

  const team = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Founder & CEO",
      image:
        "https://ui-avatars.com/api/?name=Rajesh+Kumar&background=ef4444&color=fff&size=200",
      bio: "15+ years in EdTech",
    },
    {
      name: "Priya Sharma",
      role: "Chief Technology Officer",
      image:
        "https://ui-avatars.com/api/?name=Priya+Sharma&background=ef4444&color=fff&size=200",
      bio: "Expert in Cloud Architecture",
    },
    {
      name: "Amit Patel",
      role: "Head of Product",
      image:
        "https://ui-avatars.com/api/?name=Amit+Patel&background=ef4444&color=fff&size=200",
      bio: "Product Innovation Leader",
    },
    {
      name: "Sneha Reddy",
      role: "Customer Success Lead",
      image:
        "https://ui-avatars.com/api/?name=Sneha+Reddy&background=ef4444&color=fff&size=200",
      bio: "Customer-First Approach",
    },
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
              ABOUT US
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Empowering Schools Through
              <span className="block bg-linear-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">
                Digital Innovation
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to transform education management with
              cutting-edge technology that makes schools more efficient, parents
              more informed, and students more successful.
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group text-center p-6 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="h-8 w-8 text-red-700" />
                </div>
                <div className="text-4xl font-bold bg-linear-to-r from-red-700 to-red-900 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Mission */}
            <Card className="group border-2 border-gray-100 hover:border-red-200 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-linear-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  To revolutionize school management by providing intuitive,
                  powerful, and affordable software solutions that enable
                  educational institutions to focus on what matters most -
                  educating students.
                </p>
                <ul className="space-y-3">
                  {[
                    "Simplify administrative tasks",
                    "Enhance communication",
                    "Improve decision-making",
                    "Foster digital transformation",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="group border-2 border-gray-100 hover:border-red-200 hover:shadow-2xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Eye className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Our Vision
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  To become the most trusted and widely-used school management
                  platform globally, empowering every educational institution
                  with technology that transforms lives.
                </p>
                <ul className="space-y-3">
                  {[
                    "Global education impact",
                    "AI-powered insights",
                    "Seamless user experience",
                    "Continuous innovation",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <Star className="h-5 w-5 text-yellow-500 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
              OUR VALUES
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What Drives Us Forward
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our core values guide everything we do, from product development
              to customer support
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <CardContent className="p-6 relative">
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity`}
                  ></div>
                  <div className="relative">
                    <div
                      className={`w-14 h-14 bg-linear-to-br ${value.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}
                    >
                      <value.icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-linear-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
              OUR JOURNEY
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Growth Story
            </h2>
            <p className="text-xl text-gray-600">
              From humble beginnings to serving hundreds of schools
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-linear-to-b from-red-200 via-red-400 to-red-700 hidden md:block"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="flex-1 md:pr-8 md:text-right">
                    <Card className="border-2 border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="text-4xl font-bold text-red-700 mb-2">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Center Dot */}
                  <div className="hidden md:flex w-8 h-8 bg-red-700 rounded-full border-4 border-white shadow-lg z-10 shrink-0"></div>

                  <div className="flex-1 md:pl-8"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
              OUR TEAM
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet the People Behind SchoolERP
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A passionate team dedicated to transforming education management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="group border-2 border-gray-100 hover:border-red-200 hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">
                      {member.name}
                    </h3>
                    <p className="text-red-700 font-semibold mb-2">
                      {member.role}
                    </p>
                    <p className="text-sm text-gray-600">{member.bio}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Rocket className="h-16 w-16 text-yellow-300 mx-auto mb-8 animate-bounce" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your School?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Join hundreds of schools that trust SchoolERP for their management
            needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/demo">
              <Button
                size="lg"
                className="bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transform transition-all duration-300 font-bold text-lg px-12 py-7 rounded-2xl shadow-2xl"
              >
                Get Started Today
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-3 border-white text-white hover:bg-white/10 backdrop-blur-sm font-bold text-lg px-12 py-7 rounded-2xl"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
