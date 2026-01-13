import { Loader2 } from "lucide-react";

const LoadingSpinner = ({
  size = "lg",
  className = "",
  message = "Loading...",
}) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
    xl: "h-12 w-12",
  };

  return (
    <div className={`flex flex-col items-center space-y-2 ${className}`}>
      <div className="relative">
        <div className="animate-spin rounded-full border-2 border-gray-200">
          <Loader2
            className={`${sizeClasses[size]} text-red-700 animate-spin`}
          />
        </div>
        {/* Outer ring pulse effect */}
        <div className="absolute inset-0 rounded-full border-2 border-red-700/30 animate-ping" />
      </div>
      {message && (
        <p className="text-sm text-gray-600 font-medium animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
