// pages/public/FeaturesPage.jsx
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
  CheckCircle,
  ArrowRight,
  Zap,
  Target,
  TrendingUp,
  Heart,
  GraduationCap,
  LayoutDashboard,
  Briefcase,
} from "lucide-react";
import { featuresData } from "@/pages/public/featuresData";

export function FeaturesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const categories = [
    { id: "all", label: "All Features", icon: Sparkles },
    { id: "core", label: "Core", icon: LayoutDashboard },
    { id: "academic", label: "Academic", icon: BookOpen },
    { id: "administrative", label: "Administrative", icon: Settings },
    { id: "finance", label: "Finance", icon: IndianRupee },
    { id: "communication", label: "Communication", icon: MessageSquare },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Save Time",
      description: "Automate 80% of administrative tasks",
    },
    {
      icon: Target,
      title: "Improve Accuracy",
      description: "Eliminate manual errors and inconsistencies",
    },
    {
      icon: TrendingUp,
      title: "Increase Efficiency",
      description: "Streamline operations and workflows",
    },
    {
      icon: Heart,
      title: "Better Engagement",
      description: "Enhanced parent-teacher communication",
    },
  ];

  // Filter features by category
  const filteredFeatures =
    activeCategory === "all"
      ? featuresData
      : featuresData.filter((feature) => feature.category === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-red-700 via-red-800 to-red-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <Badge className="bg-white/20 text-white border-white/30 mb-6 px-6 py-2">
              FEATURES
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Everything Your School Needs
              <span className="block bg-linear-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent mt-2">
                In One Platform
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto leading-relaxed">
              Comprehensive school management features designed to simplify
              operations and enhance educational excellence.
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

      {/* Benefits Bar */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-linear-to-br from-gray-50 to-white border border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-7 w-7 text-red-700" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-16 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore Features by Category
            </h2>
            <p className="text-lg text-gray-600">
              Filter by category to find the features you need
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                variant={activeCategory === category.id ? "default" : "outline"}
                className={`
                  ${
                    activeCategory === category.id
                      ? "bg-red-700 hover:bg-red-800 text-white shadow-lg"
                      : "border-gray-300 text-gray-700 hover:border-red-700 hover:text-red-700"
                  }
                  transition-all duration-200
                `}
              >
                <category.icon className="h-4 w-4" />
                {category.label}
              </Button>
            ))}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFeatures.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <Card
                  key={feature.id}
                  className="group p-0 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-300 overflow-hidden relative"
                >
                  {/* Coming Soon Badge */}
                  {feature.comingSoon && (
                    <Badge className="absolute top-4 right-4 z-10 bg-amber-500 text-white">
                      Coming Soon
                    </Badge>
                  )}

                  <CardContent className="p-0">
                    {/* Card Header with linear */}
                    <div
                      className={`p-6 bg-linear-to-br ${feature.gradient} relative overflow-hidden`}
                    >
                      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
                      <div className="relative">
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
                          <IconComponent className="h-7 w-7 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-white/90 text-sm">
                          {feature.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                        {feature.description}
                      </p>

                      {/* Key Features Preview */}
                      {feature.keyFeatures && (
                        <ul className="space-y-2 mb-6">
                          {feature.keyFeatures.slice(0, 3).map((feat, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-600 shrink-0" />
                              <span className="text-sm text-gray-700">
                                {feat}
                              </span>
                            </li>
                          ))}
                          {feature.keyFeatures.length > 3 && (
                            <li className="text-sm text-gray-500 italic">
                              + {feature.keyFeatures.length - 3} more features
                            </li>
                          )}
                        </ul>
                      )}

                      {/* Learn More Link */}
                      <Link
                        to={`/features/${feature.slug}`}
                        className="inline-flex items-center text-red-700 font-semibold hover:gap-3 transition-all"
                      >
                        Learn More
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-2 transition-transform" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* No Results Message */}
          {filteredFeatures.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="h-20 w-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No features found
              </h3>
              <p className="text-gray-600">
                Try selecting a different category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="bg-red-100 text-red-700 px-4 py-2 mb-6">
              COMPARISON
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose SchoolStream?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how we compare with traditional school management methods
            </p>
          </div>

          <Card className="border-2 border-gray-100 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-linear-to-r from-red-700 to-red-900 text-white">
                      <th className="px-6 py-4 text-left font-semibold">
                        Feature
                      </th>
                      <th className="px-6 py-4 text-center font-semibold">
                        Traditional Method
                      </th>
                      <th className="px-6 py-4 text-center font-semibold bg-red-600">
                        SchoolStream
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        feature: "Student Records",
                        traditional: "Paper-based",
                        schoolerp: "Digital & Centralized",
                      },
                      {
                        feature: "Attendance Tracking",
                        traditional: "Manual registers",
                        schoolerp: "Automated with alerts",
                      },
                      {
                        feature: "Fee Collection",
                        traditional: "Cash/Cheque",
                        schoolerp: "Online payments",
                      },
                      {
                        feature: "Report Generation",
                        traditional: "Hours of work",
                        schoolerp: "One-click generation",
                      },
                      {
                        feature: "Parent Communication",
                        traditional: "Diaries & Meetings",
                        schoolerp: "Real-time updates",
                      },
                      {
                        feature: "Data Security",
                        traditional: "Physical storage",
                        schoolerp: "Bank-level encryption",
                      },
                    ].map((row, index) => (
                      <tr
                        key={index}
                        className={`border-b ${
                          index % 2 === 0 ? "bg-gray-50" : "bg-white"
                        }`}
                      >
                        <td className="px-6 py-4 font-semibold text-gray-900">
                          {row.feature}
                        </td>
                        <td className="px-6 py-4 text-center text-gray-600">
                          {row.traditional}
                        </td>
                        <td className="px-6 py-4 text-center font-semibold text-green-700 bg-green-50">
                          {row.schoolerp}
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

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <GraduationCap className="h-16 w-16 text-yellow-300 mx-auto mb-8 animate-bounce" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience All Features?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Get a personalized demo and see how SchoolStream can transform your
            school management
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/demo">
              <Button
                size="lg"
                className="bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transform transition-all duration-300 font-bold text-lg px-12 py-7 rounded-2xl shadow-2xl"
              >
                Get Free Demo
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className=" border-white text-white bg-white/10 backdrop-blur-sm font-bold text-lg px-12 py-7 rounded-2xl"
              >
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
