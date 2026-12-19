import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  loginSchool,
  loginStudent,
  loginTeacher,
  loginOperator,
} from "@/services/auth.service";
import {
  Building2,
  GraduationCap,
  Users,
  ArrowRight,
  Loader2,
  LogIn,
  UserCog,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { PUBLIC_BRAND } from "@/utils/publicNavigation";
import InteractiveGridOverlay from "@/components/public/InteractiveGridOverlay";

export function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState({
    username: "",
    password: "",
    userType: "school",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setUser((prev) => ({ ...prev, [id]: value }));
  };

  const handleUserTypeChange = (value) => {
    setUser((prev) => ({ ...prev, userType: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.username.trim() || !user.password.trim()) {
      toast.error("Please enter username and password");
      return;
    }

    try {
      setLoading(true);
      const credentials = {
        username: user.username,
        password: user.password,
      };

      let response;
      let redirectPath;

      switch (user.userType) {
        case "student":
          response = await loginStudent(credentials);
          redirectPath = "/student";
          break;
        case "teacher":
          response = await loginTeacher(credentials);
          redirectPath = "/teacher";
          break;
        case "operator":
          response = await loginOperator(credentials);
          redirectPath = "/school";
          break;
        case "school":
        default:
          response = await loginSchool(credentials);
          redirectPath = "/school";
          break;
      }

      if (response?.success) {
        navigate(redirectPath);
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Invalid credentials or server error");
    } finally {
      setLoading(false);
    }
  };

  const roleOptions = [
    { value: "student", label: "Student", icon: GraduationCap },
    { value: "teacher", label: "Teacher", icon: Users },
    { value: "school", label: "School", icon: Building2 },
    { value: "operator", label: "Operator", icon: UserCog },
  ];

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2 bg-white">
      {/* Left Column: Login Form */}
      <div className="flex flex-col justify-between py-10 px-6 sm:px-10 lg:px-16 xl:px-24 animate-fade-in-up">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[var(--color-primary)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {PUBLIC_BRAND.fullName}
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md my-auto py-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] shadow-xs">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="block text-xl font-bold text-slate-900 tracking-tight">
                {PUBLIC_BRAND.namePrefix}
                <span className="text-[var(--color-primary)]">
                  {PUBLIC_BRAND.nameAccent}
                </span>
              </span>
              <span className="block text-[11px] text-slate-500 -mt-0.5">
                {PUBLIC_BRAND.tagline}
              </span>
            </div>
          </Link>

          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Sign in to your portal
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              Select your role and enter your campus credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selector */}
            <div className="space-y-2.5">
              <Label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Account Role
              </Label>
              <RadioGroup
                value={user.userType}
                onValueChange={handleUserTypeChange}
                className="grid grid-cols-4 gap-2"
              >
                {roleOptions.map((option) => {
                  const active = user.userType === option.value;
                  return (
                    <div key={option.value}>
                      <RadioGroupItem
                        value={option.value}
                        id={option.value}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={option.value}
                        className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border p-3 cursor-pointer transition-all duration-150 ${
                          active
                            ? "border-[var(--color-primary)] bg-[var(--color-primary-light)] text-[var(--color-primary)] shadow-2xs"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-[var(--color-primary-border)]"
                        }`}
                      >
                        <option.icon className="h-4 w-4 shrink-0" />
                        <span className="text-xs font-semibold">
                          {option.label}
                        </span>
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            </div>

            {/* Credentials */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="username" className="text-xs font-semibold text-slate-700">
                  Username
                </Label>
                <Input
                  id="username"
                  placeholder="Enter your username"
                  value={user.username}
                  onChange={handleChange}
                  autoComplete="username"
                  className="h-10 bg-slate-50/60 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs font-semibold text-slate-700">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={user.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                    className="h-10 pr-10 bg-slate-50/60 border-slate-300 focus-visible:ring-[var(--color-primary)]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[var(--color-primary)]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-semibold rounded-xl shadow-sm"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4 mr-2" />
              )}
              Sign in as{" "}
              {user.userType.charAt(0).toUpperCase() + user.userType.slice(1)}
            </Button>
          </form>
        </div>

        <p className="text-xs text-slate-400">
          Need portal access for your campus?{" "}
          <Link
            to="/contact"
            className="text-[var(--color-primary)] font-medium hover:underline"
          >
            Contact your administrator
          </Link>
        </p>
      </div>

      {/* Right Column: Crimson Brand Showcase */}
      <div className="hidden lg:flex relative overflow-hidden flex-col justify-center px-14 xl:px-20 text-white bg-[var(--color-primary-dark)]">
        <InteractiveGridOverlay cellSize={48} />

        <div className="relative z-10 max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-xs font-semibold uppercase tracking-wider text-white">
            Unified Campus Workspace
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight">
            Manage academics, finance, and teams with{" "}
            <span className="text-red-100">total clarity.</span>
          </h2>

          <p className="text-base text-red-50/90 leading-relaxed">
            Every role signs into a dedicated workspace with scoped permissions,
            structured workflows, and live reporting across your institution.
          </p>

          <ul className="space-y-3 pt-4 border-t border-white/20 text-sm text-red-50">
            {[
              "Admissions, attendance, timetables & results",
              "Automated fee structures, discounts & payroll",
              "Real-time notices for staff, parents & students",
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-red-100 shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <Button
              asChild
              variant="outline"
              className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white rounded-xl"
            >
              <Link to="/features">
                Explore Platform Modules
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
