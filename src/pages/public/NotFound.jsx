import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, GraduationCap, Home } from "lucide-react";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[var(--color-primary-light)]/40 flex flex-col items-center justify-center px-6 py-16">
      <Link to="/" className="flex items-center gap-2.5 mb-10">
        <div className="w-10 h-10 bg-linear-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center shadow-xs">
          <GraduationCap className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold text-slate-900">
          {PUBLIC_BRAND.namePrefix}
          <span className="text-[var(--color-primary)]">
            {PUBLIC_BRAND.nameAccent}
          </span>
        </span>
      </Link>

      <div className="bg-white border border-[var(--color-primary-border)] rounded-2xl p-8 sm:p-10 text-center max-w-md w-full shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-2">
          Error 404
        </p>
        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600 mb-7 leading-relaxed">
          The page you requested does not exist or may have been moved. Use the
          navigation options below to continue.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="border-slate-300 text-slate-700 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </Button>
          <Button
            asChild
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white"
          >
            <Link to="/">
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>

      <p className="mt-8 text-xs text-slate-500">
        Need help finding a portal route?{" "}
        <Link
          to="/contact"
          className="text-[var(--color-primary)] font-semibold hover:underline"
        >
          Contact support
        </Link>
        .
      </p>
    </div>
  );
}
