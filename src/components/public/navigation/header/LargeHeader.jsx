// components/public/LargeHeader.jsx
import {
  NavigationMenu,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { publicMenuItems } from "@/utils/publicNavigation";
import { Link, useLocation } from "react-router-dom";
import { AuthForm } from "../../auth/AuthForm";
import { useEffect, useState, useCallback } from "react";
import { GraduationCap, Sparkles } from "lucide-react";

const LargeHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  // Throttle function to improve performance
  const throttle = (func, delay) => {
    let lastCall = 0;
    return (...args) => {
      const now = new Date().getTime();
      if (now - lastCall < delay) return;
      lastCall = now;
      return func(...args);
    };
  };

  const calculateScrollProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    setScrolled(scrollTop > 50);
    setScrollProgress(Math.min(Math.max(progress, 0), 100));
  }, []);

  useEffect(() => {
    const throttledScroll = throttle(calculateScrollProgress, 50);

    window.addEventListener("scroll", throttledScroll, { passive: true });
    calculateScrollProgress(); // Initial calculation

    return () => window.removeEventListener("scroll", throttledScroll);
  }, [calculateScrollProgress]);

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`
        bg-white w-full md:block hidden sticky top-0 z-50 
        transition-all duration-300
        ${scrolled ? "shadow-lg border-b border-gray-100" : "shadow-none"}
      `}
    >
      <div className="flex items-center justify-between py-4 px-8 max-w-7xl mx-auto">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-red-700 rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative w-12 h-12 bg-linear-to-br from-red-700 to-red-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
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
                    ${isActive(item.path)
                      ? "bg-red-700 text-white shadow-md"
                      : "text-gray-700 hover:text-red-700 hover:bg-red-50"
                    }
                  `}
                >
                  <span className="flex gap-1 items-center">
                    <item.icon className={`${isActive(item.path) ? "text-white" : "text-gray-600"}`}/>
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
            <AuthForm />
          </div>
        </nav>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-red-700 via-red-600 to-red-900 transform origin-left transition-transform duration-100"
          style={{
            transform: `scaleX(${scrollProgress / 100})`,
            transformOrigin: 'left'
          }}
        ></div>
      </div>
    </header>
  );
};

export default LargeHeader;
