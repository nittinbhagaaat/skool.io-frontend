import { useState, useEffect } from "react";

const loadingMessages = [
  "Getting the bus ready...",
  "Loading dreams...",
  "Preparing your journey...",
  "Almost there...",
  "Just a moment...",
  "Buckle up!",
  "Starting the engine...",
  "Checking the system...",
  "Opening school gates...",
  "Preparing your workspace...",
  "Loading resources...",
  "Setting up classroom...",
  "Sharpening pencils...",
  "Organizing textbooks...",
  "Warming up the lessons...",
];

export default function LoadingComponent() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Select random message on mount
    const randomMessage =
      loadingMessages[Math.floor(Math.random() * loadingMessages.length)];
    setMessage(randomMessage);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-sky-100 to-sky-50 flex items-center justify-center z-50">
      <div className="relative w-full max-w-2xl px-8">
        {/* School Building */}
        <div className="absolute right-8 top-8 transform translate-y-[-20px]">
          <div className="relative">
            {/* School Building Structure */}
            <div className="bg-red-800 rounded-2xl w-28 h-32 rounded-t-lg relative shadow-lg">
              {/* Roof */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                <div className="w-0 h-0 border-l-[70px] border-r-[70px] border-b-[40px] rounded-2xl border-l-transparent border-r-transparent border-b-red-900"></div>
              </div>

              {/* Flag */}
              <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
                <div className="w-1 h-10 bg-gray-700"></div>
                <div className="w-6 h-4 bg-orange-500 absolute top-0 left-1 animate-wave origin-left"></div>
              </div>

              {/* Windows */}
              <div className="grid grid-cols-3 gap-2 p-3 mt-8">
                {[...Array(9)].map((_, i) => (
                  <div
                    key={i}
                    className="bg-yellow-200 w-6 h-6 rounded-sm border border-gray-600"
                  ></div>
                ))}
              </div>

              {/* Door */}
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-10 h-14 bg-amber-900 rounded-t-lg border-2 border-gray-700">
                <div className="absolute top-6 right-2 w-1 h-1 bg-yellow-400 rounded-full"></div>
              </div>
            </div>

            {/* School Sign */}
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-md border-2 border-red-800">
              <p className="text-xs font-bold text-red-800">SCHOOL</p>
            </div>
          </div>
        </div>

        {/* Road */}
        <div className="relative mt-48 h-24 bg-gray-700 rounded-lg overflow-hidden shadow-inner">
          {/* Road Lines */}
          <div className="absolute top-1/2 left-0 w-full h-1 transform -translate-y-1/2 flex gap-8 animate-road">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-12 h-1 bg-yellow-300 flex-shrink-0"
              ></div>
            ))}
          </div>

          {/* Animated School Bus */}
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 animate-bus-move">
            <div className="relative">
              {/* Bus Body */}
              <div className="relative bg-yellow-400 w-32 h-16 rounded-lg shadow-xl border-2 border-yellow-600">
                {/* Bus Top */}
                <div className="absolute -top-4 left-4 right-4 bg-yellow-400 h-6 rounded-t-lg border-2 border-yellow-600 border-b-0"></div>

                {/* Windows */}
                <div className="absolute top-2 left-2 right-2 flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="flex-1 h-6 bg-sky-200 rounded-sm border border-gray-600"
                    ></div>
                  ))}
                </div>

                {/* Bus Details */}
                <div className="absolute bottom-2 left-3 right-3 flex justify-between items-center">
                  <div className="text-xs font-bold text-red-800">
                    SCHOOL BUS
                  </div>
                  <div className="w-4 h-4 bg-red-700 rounded-full"></div>
                </div>

                {/* Wheels */}
                <div className="absolute -bottom-3 left-4 w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-900 animate-spin-slow">
                  <div className="absolute inset-1 bg-gray-600 rounded-full"></div>
                </div>
                <div className="absolute -bottom-3 right-4 w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-900 animate-spin-slow">
                  <div className="absolute inset-1 bg-gray-600 rounded-full"></div>
                </div>
              </div>

              {/* Exhaust Smoke */}
              <div className="absolute -top-6 right-2 animate-smoke">
                <div className="w-3 h-3 bg-gray-400 rounded-full opacity-60"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-lg">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-red-700 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-red-700 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 bg-red-700 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
            <p className="text-lg font-semibold text-gray-700 animate-pulse">
              {message}
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bus-move {
          0% {
            left: -150px;
          }
          100% {
            left: calc(100% - 200px);
          }
        }

        @keyframes road {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100px);
          }
        }

        @keyframes smoke {
          0% {
            opacity: 0.6;
            transform: translateY(0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-20px) scale(1.5);
          }
        }

        @keyframes wave {
          0%,
          100% {
            transform: rotate(0deg);
          }
          50% {
            transform: rotate(15deg);
          }
        }

        .animate-bus-move {
          animation: bus-move 3s ease-in-out infinite;
        }

        .animate-road {
          animation: road 1s linear infinite;
        }

        .animate-smoke {
          animation: smoke 1.5s ease-out infinite;
        }

        .animate-wave {
          animation: wave 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
