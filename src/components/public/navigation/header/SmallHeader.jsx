// components/public/SmallHeader.jsx
import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import { AuthForm } from "../../auth/AuthForm";
import MobileMenu from "./MobileMenu";

const SmallHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const calculateScrollProgress = useCallback(() => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    setScrolled(scrollTop > 50);
    setScrollProgress(Math.min(Math.max(progress, 0), 100));
  }, []);

  useEffect(() => {
    const throttle = (func, delay) => {
      let lastCall = 0;
      return (...args) => {
        const now = new Date().getTime();
        if (now - lastCall < delay) return;
        lastCall = now;
        return func(...args);
      };
    };

    const throttledScroll = throttle(calculateScrollProgress, 50);

    window.addEventListener("scroll", throttledScroll, { passive: true });
    calculateScrollProgress();

    return () => window.removeEventListener("scroll", throttledScroll);
  }, [calculateScrollProgress]);

  return (
    <header
      className={`
        bg-white w-full md:hidden sticky top-0 z-50 
        transition-all duration-300
        ${scrolled ? "shadow-lg border-b border-gray-100" : "shadow-md"}
      `}
    >
      <div className="flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-red-700 rounded-lg blur-md opacity-50 group-hover:opacity-75 transition-opacity"></div>
            <div className="relative w-10 h-10 bg-gradient-to-br from-red-700 to-red-900 rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
          </div>
          <div>
            <span className="font-bold text-lg text-gray-900 group-hover:text-red-700 transition-colors">
              School<span className="text-red-700">ERP</span>
            </span>
          </div>
        </Link>

        {/* Right Side Actions */}
        <nav className="flex items-center gap-2">
          <div className="hidden xs:block">
            <AuthForm />
          </div>
          <MobileMenu />
        </nav>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-red-700 via-red-600 to-red-900 transform origin-left transition-transform duration-100"
          style={{
            transform: `scaleX(${scrollProgress / 100})`,
            transformOrigin: "left",
          }}
        ></div>
      </div>
    </header>
  );
};

export default SmallHeader;
