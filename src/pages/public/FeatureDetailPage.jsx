// pages/public/FeatureDetailPage.jsx
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  ArrowLeft,
  Star,
  Sparkles,
  Video,
  Download,
} from "lucide-react";
import { getFeatureBySlug } from "./featuresData";

export function FeatureDetailPage() {
  const { slug } = useParams();
  const feature = getFeatureBySlug(slug);

  // Fallback if no feature is found
  if (!feature) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Feature Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The feature you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/features">
            <Button className="bg-red-700 hover:bg-red-800">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Features
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const IconComponent = feature.icon;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-red-700 via-red-800 to-red-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          {/* Back Button */}
          <div className="mb-8">
            <Link to="/features">
              <Button
                variant="ghost"
                className="text-white hover:bg-white/10 backdrop-blur-sm"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Features
              </Button>
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <Badge className="bg-white/20 text-white border-white/30 mb-6 px-6 py-2">
                {feature.category?.toUpperCase() || "FEATURE"}
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                {feature.title}
              </h1>
              {feature.subtitle && (
                <p className="text-2xl text-yellow-200 font-semibold mb-6">
                  {feature.subtitle}
                </p>
              )}
              <p className="text-xl text-gray-100 leading-relaxed mb-8">
                {feature.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/demo">
                  <Button
                    size="lg"
                    className="bg-white text-red-700 hover:bg-gray-100 font-bold"
                  >
                    <Video className="h-5 w-5 mr-2" />
                    Watch Demo
                  </Button>
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm"
                >
                  <Download className="h-5 w-5 mr-2" />
                  Download Brochure
                </Button>
              </div>
            </div>

            {/* Right Icon */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-white/10 rounded-3xl transform rotate-6"></div>
                <div
                  className={`relative bg-gradient-to-br ${feature.gradient} rounded-3xl p-16 shadow-2xl`}
                >
                  <IconComponent className="h-48 w-48 text-white mx-auto" />
                </div>
              </div>
            </div>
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

      {/* Key Benefits */}
      {feature.benefits && feature.benefits.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Key Benefits
              </h2>
              <p className="text-lg text-gray-600">
                Why this feature matters for your school
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {feature.benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="border-2 border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center flex-shrink-0`}
                      >
                        <CheckCircle className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {benefit.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Key Features List */}
      {feature.keyFeatures && feature.keyFeatures.length > 0 && (
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Complete Feature Set
              </h2>
              <p className="text-lg text-gray-600">
                Everything you need in one comprehensive solution
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {feature.keyFeatures.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-red-200 hover:shadow-md transition-all duration-200"
                >
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Use Cases */}
      {feature.useCases && feature.useCases.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Real-World Use Cases
              </h2>
              <p className="text-lg text-gray-600">
                How schools are using this feature effectively
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {feature.useCases.map((useCase, index) => (
                <Card
                  key={index}
                  className="border-2 border-gray-100 hover:border-red-200 hover:shadow-xl transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                      <span className="text-2xl font-bold text-red-700">
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {useCase.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {useCase.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {feature.testimonial && (
        <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="border-2 border-gray-100 shadow-2xl">
              <CardContent className="p-12">
                <div className="flex justify-center mb-6">
                  {[...Array(feature.testimonial.rating || 5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-8 w-8 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <blockquote className="text-2xl text-gray-700 text-center mb-8 italic">
                  "{feature.testimonial.text}"
                </blockquote>
                <div className="text-center">
                  <div className="font-bold text-xl text-gray-900">
                    {feature.testimonial.author}
                  </div>
                  <div className="text-red-700 font-semibold">
                    {feature.testimonial.role}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-700 via-red-800 to-red-900">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-16 w-16 text-yellow-300 mx-auto mb-8 animate-bounce" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Experience the power of {feature.title} with a free demo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/demo">
              <Button
                size="lg"
                className="bg-white text-red-700 hover:bg-gray-100 hover:scale-105 transform transition-all duration-300 font-bold text-lg px-12 py-7 rounded-2xl shadow-2xl"
              >
                Schedule a Demo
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
        </div>
      </section>
    </div>
  );
}
