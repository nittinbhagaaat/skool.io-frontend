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
  Sparkles,
  Users,
  ArrowRight,
  Loader2,
  LogIn,
  UserCog,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function LoginPage() {
  const [loading, setLoading] = useState(false);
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

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      {/* LEFT COLUMN - LOGIN FORM */}
      <div className="flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          {/* Logo Area */}
          <div
            className="flex items-center space-x-2 mb-8 group"
            onClick={() => navigate("/")}
          >
            <div className="flex h-8 w-8 p-2 items-center justify-center rounded-lg bg-linear-to-br from-red-700 to-red-800">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">
              Kar<span className="text-red-800">Vidya</span>
            </span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Log in to your account
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Welcome back! Please enter your details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* User Type Selector - Cards */}
            <div className="space-y-3">
              <Label className="text-gray-700">Login As</Label>
              <RadioGroup
                value={user.userType}
                onValueChange={handleUserTypeChange}
                className="grid grid-cols-4 gap-2"
              >
                {/* Student */}
                <div>
                  <RadioGroupItem
                    value="student"
                    id="student"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="student"
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-100 bg-white p-3 hover:bg-gray-50 hover:border-red-200 peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 cursor-pointer transition-all duration-200"
                  >
                    <GraduationCap
                      className={`h-5 w-5 ${
                        user.userType === "student"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold ${
                        user.userType === "student"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    >
                      Student
                    </span>
                  </Label>
                </div>

                {/* Teacher */}
                <div>
                  <RadioGroupItem
                    value="teacher"
                    id="teacher"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="teacher"
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-100 bg-white p-3 hover:bg-gray-50 hover:border-red-200 peer-data-[state=checked]:border-red-600 peer-data-[state=checked]:bg-red-50 cursor-pointer transition-all duration-200"
                  >
                    <Users
                      className={`h-5 w-5 ${
                        user.userType === "teacher"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold ${
                        user.userType === "teacher"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    >
                      Teacher
                    </span>
                  </Label>
                </div>

                {/* School */}
                <div>
                  <RadioGroupItem
                    value="school"
                    id="school"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="school"
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-100 bg-white p-3 hover:bg-gray-50 hover:border-red-200 peer-data-[state=checked]:border-red-700 peer-data-[state=checked]:bg-red-50 cursor-pointer transition-all duration-200"
                  >
                    <Building2
                      className={`h-5 w-5 ${
                        user.userType === "school"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold ${
                        user.userType === "school"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    >
                      School
                    </span>
                  </Label>
                </div>

                {/* Operator */}
                <div>
                  <RadioGroupItem
                    value="operator"
                    id="operator"
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor="operator"
                    className="flex flex-col items-center justify-center rounded-xl border-2 border-gray-100 bg-white p-3 hover:bg-gray-50 hover:border-red-200 peer-data-[state=checked]:border-red-700 peer-data-[state=checked]:bg-red-50 cursor-pointer transition-all duration-200"
                  >
                    <UserCog
                      className={`h-5 w-5 ${
                        user.userType === "operator"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    />
                    <span
                      className={`text-[10px] font-semibold ${
                        user.userType === "operator"
                          ? "text-red-700"
                          : "text-gray-500"
                      }`}
                    >
                      Operator
                    </span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Enter your username"
                  value={user.username}
                  onChange={handleChange}
                  className="h-11 bg-gray-50 border-gray-200 focus:ring-red-700 focus:border-red-800"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={user.password}
                  onChange={handleChange}
                  className="h-11 bg-gray-50 border-gray-200 focus:ring-red-500 focus:border-red-500"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-red-700 hover:bg-red-800 text-white font-medium transition-colors"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              Log in as{" "}
              {user.userType.charAt(0).toUpperCase() + user.userType.slice(1)}
            </Button>
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN - VISUALS (MongoDB Style) */}
      <div className="hidden lg:block relative bg-[#2f0a0a] overflow-hidden">
        {/* Background Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(#ff0000 1px, transparent 1px), linear-gradient(to right, #ff0000 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        {/* Decorative Light Glows */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-red-600 rounded-full blur-[100px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-red-900 rounded-full blur-[100px] opacity-40"></div>

        {/* Content Container */}
        <div className="relative h-full flex flex-col justify-center px-12 xl:px-24 z-10 text-white">
          <div className="max-w-lg">
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Manage your School <br /> with{" "}
              <span className="text-red-600">Intelligence.</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Connect to your ecosystem with AI tools. Streamline
              administration, enhance learning, and automate workflows
              effortlessly.
            </p>

            <Link to={"/features"}>
              <Button
                variant="outline"
                className="bg-transparent border-red-500 text-red-400 hover:bg-red-500/10 hover:text-red-300 group"
              >
                Learn more
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
