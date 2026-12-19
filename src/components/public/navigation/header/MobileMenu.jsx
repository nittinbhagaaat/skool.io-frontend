import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap, ArrowRight, ChevronRight, Sparkles } from "lucide-react";
import { useState } from "react";
import {
  getDashboardPath,
  getStoredUser,
  isPublicNavActive,
  PUBLIC_BRAND,
  publicMenuItems,
} from "@/utils/publicNavigation";
import { Link, useLocation } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const user = getStoredUser();
  const isLoggedIn = !!user;

  return (
    <div className="lg:hidden block">
      <Button
        onClick={() => setOpen(true)}
        size="icon"
        variant="outline"
        className="h-9 w-9 border-slate-200 text-slate-700 hover:bg-slate-100"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-full sm:w-[380px] p-0 bg-white [&>button.absolute]:hidden overflow-y-auto"
        >
          {/* Sheet Header */}
          <div className="px-6 py-5 border-b border-[var(--color-primary-dark)] bg-linear-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/15 border border-white/20 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <SheetTitle className="text-lg font-bold text-white">
                  {PUBLIC_BRAND.fullName}
                </SheetTitle>
                <SheetDescription className="text-red-100 text-xs">
                  {PUBLIC_BRAND.tagline}
                </SheetDescription>
              </div>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-white hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Navigation Links */}
          <div className="p-6">
            <nav aria-label="Mobile navigation" className="space-y-1.5 mb-6">
              {publicMenuItems.map((item) => {
                const active = isPublicNavActive(location.pathname, item.path);
                return (
                  <Link
                    key={item.title}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-colors duration-150 ${
                      active
                        ? "bg-[var(--color-primary)] text-white"
                        : "text-slate-700 hover:bg-slate-100 hover:text-[var(--color-primary)]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon
                        className={`h-4 w-4 ${
                          active ? "text-white" : "text-slate-500"
                        }`}
                      />
                      <span className="font-medium text-sm">{item.title}</span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 ${
                        active ? "text-white" : "text-slate-400"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-200 my-6" />

            {/* CTA Actions */}
            <div className="flex flex-col gap-3">
              <Link to="/demo" onClick={() => setOpen(false)}>
                <Button
                  variant="outline"
                  className="w-full h-11 border-slate-300 text-slate-800 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] font-medium rounded-xl"
                >
                  <Sparkles className="h-4 w-4 mr-2 text-[var(--color-primary)]" />
                  Book a Free Demo
                </Button>
              </Link>

              <Link
                to={isLoggedIn ? getDashboardPath(user) : "/login"}
                onClick={() => setOpen(false)}
              >
                <Button className="w-full h-11 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium rounded-xl">
                  <span>{isLoggedIn ? "Go to Dashboard" : "Portal Login"}</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
            </div>

            {/* Support Box */}
            <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <p className="text-xs text-slate-500">
                Questions? Reach our onboarding team
              </p>
              <a
                href={`mailto:${PUBLIC_BRAND.supportEmail}`}
                className="mt-1 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
              >
                {PUBLIC_BRAND.supportEmail}
              </a>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
