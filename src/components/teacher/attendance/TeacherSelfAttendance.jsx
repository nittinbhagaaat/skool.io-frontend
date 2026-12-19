import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Clock,
  Calendar,
  UserCheck,
  Sparkles,
  Bell,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import CommonHeader from "@/components/common/CommonHeader";

export default function TeacherSelfAttendance() {
  const upcomingFeatures = [
    {
      icon: <Clock className="h-5 w-5 text-red-700" />,
      title: "Quick Check-in",
      description: "Mark your attendance with a single tap",
    },
    {
      icon: <Calendar className="h-5 w-5 text-red-700" />,
      title: "Monthly Overview",
      description: "View your attendance history and statistics",
    },
  ];
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[var(--color-background)] p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <CommonHeader title="Self Attendance" />
        {/* Main Card */}
        <Card className="shadow-lg border-2 border-gray-100 overflow-hidden p-0">
          <div className="bg-linear-to-br from-red-600 to-red-800 p-8 text-white text-center relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />

            {/* Content */}
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm mb-4">
                <UserCheck className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Self Attendance
              </h1>
              <p className="text-red-100 text-lg mb-6">
                Track your presence, anytime, anywhere
              </p>
              <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm px-4 py-2 text-sm">
                <Sparkles className="h-4 w-4 mr-2 inline" />
                Coming Soon
              </Badge>
            </div>
          </div>

          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                We're Working On Something Great!
              </h2>
              <p className="text-gray-600">
                The self-attendance feature is under development. Soon you'll be
                able to manage your own attendance seamlessly.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {upcomingFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 bg-gray-50 hover:bg-white hover:border-red-200 transition-all"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-blue-900 font-medium mb-1">
                  Stay Tuned!
                </p>
                <p className="text-sm text-blue-700">
                  We'll notify you as soon as this feature becomes available. In
                  the meantime, continue using the existing attendance system.
                </p>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-8 text-center">
              <Button
                variant="outline"
                className="border-gray-300"
                onClick={() => navigate(-1)}
              >
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Timeline Hint */}
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-red-700" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Expected Launch</p>
                  <p className="text-sm text-gray-600">Q1 2026</p>
                </div>
              </div>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                In Development
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
