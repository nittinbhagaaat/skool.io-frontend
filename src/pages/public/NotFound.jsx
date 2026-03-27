import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <div className="w-9 h-9 bg-red-700 rounded-lg flex items-center justify-center">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold text-gray-900">KarVidya</span>
      </div>

      {/* 404 Block */}
      <div className="text-center max-w-md">
        {/* Big 404 */}
        <div className="relative mb-6">
          <h1 className="text-[120px] font-black leading-none text-gray-200 select-none">
            4 &nbsp;&nbsp; 4
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-red-700 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-white text-3xl font-bold">!</span>
            </div>
          </div>
        </div>

        {/* Message */}
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Page Not Found
        </h2>
        <p className="text-gray-500 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Please
          check the URL or go back.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex items-center gap-2 border-2 border-gray-300 hover:border-gray-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>

      {/* Bottom hint */}
      <p className="mt-16 text-xs text-gray-400">
        If you believe this is a mistake, please contact{" "}
        <Link to={"/contact"} className="text-red-600 underline">
          support.
        </Link>
      </p>
    </div>
  );
}
