import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  FileText,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  PieChart,
  FileSpreadsheet,
  Bell,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminReports() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Student Reports",
      description: "Comprehensive student performance and attendance analytics",
      color: "bg-blue-100 text-blue-700",
      status: "coming-soon",
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Fee Collection Reports",
      description: "Detailed financial reports and payment tracking",
      color: "bg-green-100 text-green-700",
      status: "coming-soon",
    },
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Exam Performance Analytics",
      description: "Subject-wise performance trends and comparative analysis",
      color: "bg-purple-100 text-purple-700",
      status: "coming-soon",
    },
    {
      icon: <ClipboardCheck className="w-6 h-6" />,
      title: "Attendance Reports",
      description: "Class-wise and student-wise attendance summaries",
      color: "bg-orange-100 text-orange-700",
      status: "coming-soon",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Academic Reports",
      description: "Session-wise academic performance and progress reports",
      color: "bg-pink-100 text-pink-700",
      status: "coming-soon",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Statistical Analysis",
      description: "Advanced analytics with charts and graphs",
      color: "bg-indigo-100 text-indigo-700",
      status: "coming-soon",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Teacher Performance",
      description: "Faculty evaluation and performance metrics",
      color: "bg-cyan-100 text-cyan-700",
      status: "coming-soon",
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Session Reports",
      description: "Year-wise comprehensive school performance reports",
      color: "bg-yellow-100 text-yellow-700",
      status: "coming-soon",
    },
    {
      icon: <PieChart className="w-6 h-6" />,
      title: "Custom Reports",
      description: "Generate custom reports based on your requirements",
      color: "bg-red-100 text-red-700",
      status: "coming-soon",
    },
    {
      icon: <FileSpreadsheet className="w-6 h-6" />,
      title: "Export Options",
      description: "Export reports in PDF, Excel, and CSV formats",
      color: "bg-teal-100 text-teal-700",
      status: "coming-soon",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Trend Analysis",
      description: "Historical data analysis and trend predictions",
      color: "bg-violet-100 text-violet-700",
      status: "coming-soon",
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: "Automated Reports",
      description: "Schedule automatic report generation and delivery",
      color: "bg-amber-100 text-amber-700",
      status: "coming-soon",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <Card className="shadow-md border-0 bg-white/80 backdrop-blur">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="bg-red-700 rounded-md hover:bg-red-800 text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold text-gray-900">
                      Reports & Analytics
                    </h1>
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 animate-pulse">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Coming Soon
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    Advanced reporting module with comprehensive analytics
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Coming Soon Banner */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-red-700 via-red-600 to-red-700 overflow-hidden relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-30"></div>
          <CardContent className="p-12 relative z-10">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur rounded-full mb-4">
                <FileText className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Exciting Reports Coming Your Way!
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                We're building powerful reporting tools to help you make
                data-driven decisions. Get ready for comprehensive analytics,
                beautiful visualizations, and actionable insights.
              </p>
              <div className="flex items-center justify-center gap-2 pt-4">
                <Clock className="w-5 h-5 text-white/80" />
                <p className="text-white/80 font-medium">
                  Expected Launch: Q1 2026
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">
              Upcoming Features
            </h3>
            <Badge variant="outline" className="text-gray-600">
              {features.length} Features
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur hover:scale-105 cursor-pointer overflow-hidden relative"
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-700/0 to-purple-600/0 group-hover:from-red-700/5 group-hover:to-purple-600/5 transition-all duration-300"></div>

                <CardContent className="p-6 relative z-10">
                  <div className="space-y-3">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.color} group-hover:scale-110 transition-transform duration-300`}
                    >
                      {feature.icon}
                    </div>

                    {/* Title */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-lg font-semibold text-gray-900 group-hover:text-red-700 transition-colors">
                          {feature.title}
                        </h4>
                        <Badge
                          variant="outline"
                          className="text-xs bg-yellow-100 text-yellow-700 border-yellow-300"
                        >
                          Soon
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>

                    {/* Status indicator */}
                    <div className="flex items-center gap-2 text-xs text-gray-500 pt-2 border-t border-gray-100">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span>In Development</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">Stay Tuned for Updates!</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              We'll notify you as soon as the Reports module is ready.
              Meanwhile, continue using other features of the school management
              system.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button
                onClick={() => navigate("/school")}
                className="bg-red-700 hover:bg-red-800 text-white"
              >
                Go to Dashboard
              </Button>
              {/* <Button
                variant="outline"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30"
              >
                <Bell className="w-4 h-4 mr-2" />
                Notify Me
              </Button> */}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
