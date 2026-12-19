import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, GraduationCap } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { Button } from "@/components/ui/button";
import {
  getDashboardPath,
  getStoredUser,
  PUBLIC_BRAND,
} from "@/utils/publicNavigation";

const SmallHeader = () => {
  const navigate = useNavigate();
  const user = getStoredUser();
  const isLoggedIn = !!user;

  return (
    <header className="lg:hidden sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-linear-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] rounded-lg flex items-center justify-center shadow-xs">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight text-slate-900">
            {PUBLIC_BRAND.namePrefix}
            <span className="text-[var(--color-primary)]">
              {PUBLIC_BRAND.nameAccent}
            </span>
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="hidden sm:inline-flex h-9 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium rounded-lg"
            onClick={() =>
              navigate(isLoggedIn ? getDashboardPath(user) : "/login")
            }
          >
            <span>{isLoggedIn ? "Dashboard" : "Login"}</span>
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default SmallHeader;
