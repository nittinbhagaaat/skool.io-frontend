// components/public/MobileMenu.jsx
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap, ArrowRight, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { publicMenuItems } from "@/utils/publicNavigation";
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

  const user = JSON.parse(localStorage.getItem("user"));
  const isLoggedIn = !!user;

  const getDashboardPath = () => {
    if (!user) return "/login";
    switch (user.role) {
      case "SUPER_ADMIN":
        return "/admin";
      case "SCHOOL":
      case "OPERATOR":
        return "/school";
      case "TEACHER":
        return "/teacher";
      case "STUDENT":
        return "/student";
      default:
        return "/school";
    }
  };

  const toggleMenu = () => {
    setOpen(!open);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="lg:hidden block">
      <Button
        onClick={toggleMenu}
        size="sm"
        className="bg-red-700 hover:bg-red-800 text-white"
      >
        <Menu size={24} />
        <span className="sr-only">Open menu</span>
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-full sm:w-[400px] p-0 bg-white [&>button.absolute]:hidden overflow-y-auto"
        >
          {/* Animated Header */}
          <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-red-700 via-red-800 to-red-900">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
            </div>

            <div className="relative p-8 text-white">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <SheetTitle className="text-2xl font-bold text-white">
                      Kar<span className="text-yellow-200">Vidya</span>
                    </SheetTitle>
                    <SheetDescription className="text-white/80 text-sm">
                      Navigate to your destination
                    </SheetDescription>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setOpen(false)}
                  className="text-white hover:bg-white/10"
                >
                  <X className="h-6 w-6" />
                </Button>
              </div>
            </div>

            {/* Wave Separator */}
            <div className="absolute bottom-0 left-0 right-0">
              <svg
                viewBox="0 0 1440 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 60L60 52.5C120 45 240 30 360 22.5C480 15 600 15 720 18.75C840 22.5 960 30 1080 33.75C1200 37.5 1320 37.5 1380 37.5L1440 37.5V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-6 pt-2">
            <nav className="space-y-2 mb-6">
              {publicMenuItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={() => setOpen(false)}
                  className={`
                    flex items-center justify-between p-4 rounded-xl 
                    transition-all duration-200 group
                    ${
                      isActive(item.path)
                        ? "bg-red-700 text-white shadow-lg"
                        : "bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-700"
                    }
                  `}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`
                      w-10 h-10 rounded-lg flex items-center justify-center
                      ${
                        isActive(item.path)
                          ? "bg-white/20"
                          : "bg-white shadow-sm"
                      }
                    `}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          isActive(item.path) ? "bg-white" : "bg-red-700"
                        }`}
                      ></div>
                    </div>
                    <div>
                      <p className="font-semibold">{item.title}</p>
                      <p
                        className={`text-xs ${
                          isActive(item.path)
                            ? "text-white/80"
                            : "text-gray-500"
                        }`}
                      >
                        Go to {item.title.toLowerCase()}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${
                      isActive(item.path) ? "text-white" : "text-gray-400"
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Divider */}
            <div className="border-t border-gray-200 my-6"></div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-2">
              <Link to="/demo" onClick={() => setOpen(false)}>
                <Button variant="outline" className="w-full font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  <GraduationCap className="h-5 w-5" />
                  Get Free Demo
                </Button>
              </Link>

              <Link to={isLoggedIn ? getDashboardPath() : "/login"} onClick={() => setOpen(false)}>
                <Button
                  className={
                    "w-full bg-red-700 hover:bg-red-800 text-white font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  }
                >
                  <span className=" md:text-base text-sm">{isLoggedIn ? "Dashboard" : "Login"}</span>
                  <span>
                    <ChevronRight />
                  </span>
                </Button>
              </Link>
            </div>

            {/* Footer Info */}
            <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <p className="text-xs text-gray-600 text-center">
                Need help? Contact us at
                <br />
                <span className="font-semibold text-red-700">
                  support@karvidya.in
                </span>
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;
