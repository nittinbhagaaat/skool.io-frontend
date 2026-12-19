import { Button } from "@/components/ui/button";
import {
  getDashboardPath,
  getStoredUser,
  isPublicNavActive,
  PUBLIC_BRAND,
  publicMenuItems,
} from "@/utils/publicNavigation";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronRight, GraduationCap, Video } from "lucide-react";

const LargeHeader = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const user = getStoredUser();
  const isLoggedIn = !!user;

  return (
    <header className="hidden lg:block sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-colors">
      <div className="flex items-center justify-between h-18 px-6 xl:px-8 max-w-7xl mx-auto">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-lg py-1 pr-2"
        >
          <div className="w-10 h-10 bg-linear-to-br from-(--color-primary) to-[var(--color-primary-dark)] rounded-xl flex items-center justify-center shadow-sm">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <span className="block font-bold text-lg tracking-tight text-slate-900">
              {PUBLIC_BRAND.namePrefix}
              <span className="text-(--color-primary)">
                {PUBLIC_BRAND.nameAccent}
              </span>
            </span>
            <span className="block text-[11px] font-medium text-slate-500 -mt-0.5">
              {PUBLIC_BRAND.tagline}
            </span>
          </div>
        </Link>

        {/* Primary Navigation */}
        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {publicMenuItems.map((item) => {
            const active = isPublicNavActive(location.pathname, item.path);
            return (
              <Link
                key={item.title}
                to={item.path}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-1 ${
                  active
                    ? "bg-[var(--color-primary)] text-white hover:text-white focus:text-white shadow-xs"
                    : "text-slate-600 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] focus:text-slate-700"
                }`}
              >
                <item.icon
                  className={`h-4 w-4 shrink-0 ${
                    active ? "text-white" : "text-current"
                  }`}
                />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA Actions */}
        <div className="flex items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-9 px-4 border-slate-300 text-slate-700 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] font-medium rounded-lg"
          >
            <Link to="/demo">
              <Video className="h-3.5 w-3.5 mr-1.5 text-[var(--color-primary)]" />
              Book a Demo
            </Link>
          </Button>
          <Button
            size="sm"
            className="h-9 px-4 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium rounded-lg shadow-xs"
            onClick={() =>
              navigate(isLoggedIn ? getDashboardPath(user) : "/login")
            }
          >
            <span>{isLoggedIn ? "Dashboard" : "Login"}</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default LargeHeader;
