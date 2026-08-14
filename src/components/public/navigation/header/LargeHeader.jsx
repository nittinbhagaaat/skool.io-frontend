// components/public/LargeHeader.jsx
import {
  NavigationMenu,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { publicMenuItems } from "@/utils/publicNavigation";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ChevronRight, GraduationCap, Sparkles } from "lucide-react";

const LargeHeader = () => {
  const location = useLocation();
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

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`
        bg-white w-full lg:block hidden sticky top-0 z-50 
        transition-all duration-300 shadow-md
      `}
    >
      <div className="flex items-center justify-between py-4 px-8 max-w-7xl mx-auto">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="relative w-12 h-12 bg-linear-to-br from-red-700 to-red-900 rounded-xl flex items-center justify-center shadow-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
          </div>
          <div className="group-hover:translate-x-1 duration-300">
            <h1 className="font-bold text-xl text-gray-900 group-hover:text-red-700 transition-colors">
              Kar<span className="text-red-700">Vidya</span>
            </h1>
            <p className="text-xs text-gray-500">School Management System</p>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className="flex items-center space-x-2">
          <NavigationMenu className="flex space-x-1">
            {publicMenuItems.map((item) => (
              <NavigationMenuLink key={item.title} asChild>
                <Link
                  to={item.path}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium 
                    transition-all duration-200
                    ${
                      isActive(item.path)
                        ? "bg-red-700 text-white shadow-md"
                        : "text-gray-700 hover:text-red-700 hover:bg-red-50"
                    }
                  `}
                >
                  <span className="flex gap-1 items-center">
                    <item.icon
                      className={`${
                        isActive(item.path) ? "text-white" : "text-gray-600"
                      }`}
                    />
                    {item.title}
                  </span>
                </Link>
              </NavigationMenuLink>
            ))}
          </NavigationMenu>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
            <Link to="/demo">
              <Button
                variant="outline"
                size="sm"
                className="border-red-700 text-red-700 hover:bg-red-50 font-semibold"
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Get Demo
              </Button>
            </Link>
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
        </nav>
      </div>
    </header>
  );
};

export default LargeHeader;
