// components/public/SmallHeader.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, GraduationCap } from "lucide-react";
import MobileMenu from "./MobileMenu";
import { Button } from "@/components/ui/button";

const SmallHeader = () => {
  const navigate = useNavigate();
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

  return (
    <header
      className={`
        bg-white w-full lg:hidden sticky top-0 z-50 
        transition-all duration-300 shadow-md
      `}
    >
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="relative w-10 h-10 bg-linear-to-br from-red-700 to-red-900 rounded-lg flex items-center justify-center shadow-md">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
          </div>
          <div className="group-hover:translate-x-1 duration-300">
            <span className="font-bold text-lg text-gray-900 group-hover:text-red-700 transition-colors">
              Kar<span className="text-red-700">Vidya</span>
            </span>
          </div>
        </Link>

        {/* Right Side Actions */}
        <nav className="flex items-center gap-2">
          <div className="hidden xs:block">
            <Button
              className={
                "flex items-center space-x bg-red-700 hover:bg-red-800"
              }
              onClick={() => navigate(isLoggedIn ? getDashboardPath() : "/login")}
            >
              <span className=" md:text-sm text-xs">{isLoggedIn ? "Dashboard" : "Login"}</span>
              <span>
                <ChevronRight />
              </span>
            </Button>
          </div>
          <MobileMenu />
        </nav>
      </div>
    </header>
  );
};

export default SmallHeader;
