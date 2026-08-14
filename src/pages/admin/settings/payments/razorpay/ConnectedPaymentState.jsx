import { Button } from "@/components/ui/button";
import { ShieldCheck, Power, ChevronRight, X } from "lucide-react";
import React from "react";

const ConnectedPaymentState = ({
  razorpayAccountId,
  status,
  handleConnection,
  handleDisconnect,
}) => {
  return (
    <div className="h-full w-full flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-2xl overflow-hidden relative">
        {/* Background Decorative Gradient */}
        <div
          className={`absolute top-0 left-0 w-full h-1 bg-linear-to-r ${
            status ? "from-green-700 to-green-800" : "from-red-700 to-red-800"
          }`}
        ></div>

        <div className="p-8 flex flex-col items-center text-center space-y-4">
          {/* Animated Icon Container */}
          <div className="relative">
            {status && (
              <div className="absolute inset-0 bg-green-100 rounded-full animate-ping opacity-75"></div>
            )}
            <div
              className={`relative ${
                status ? "bg-green-50" : "bg-red-50"
              } p-4 rounded-full`}
            >
              {status ? (
                <ShieldCheck className="h-10 w-10 text-green-600" />
              ) : (
                <X className="h-10 w-10 text-red-600" />
              )}
            </div>
          </div>

          {/* Main Text */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">
              Payments {status ? "Active" : "Inactive"}{" "}
            </h3>
            <p className="text-gray-500 text-sm max-w-[250px] mx-auto">
              You are {status ? "securely" : "not"} connected to<br />
              <span className="font-semibold text-gray-700">
                KarVidya Payments
              </span>
              .
            </p>
          </div>

          {/* Status Badge */}
          <div
            className={`flex items-center space-x-2 ${
              status
                ? "bg-green-50 border-green-100"
                : "bg-red-50 border-red-100"
            } px-4 py-1.5 rounded-full border`}
          >
            <div
              className={`h-2 w-2 rounded-full ${
                status ? "bg-green-500 animate-pulse" : "bg-red-500"
              }`}
            ></div>
            <span
              className={`text-xs font-semibold ${
                status ? "text-green-700" : "text-red-700"
              } uppercase tracking-wide`}
            >
              {status ? "Live Mode" : "Not Connected"}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div
          className={`bg-gray-50 px-6 py-4 border-t border-gray-100 flex ${
            status ? "justify-between" : "justify-center"
          } items-center`}
        >
          {status ? (
            <>
              <div className="flex flex-col items-start">
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                  Merchant ID
                </span>
                <span className="text-xs font-mono text-gray-600">
                  {razorpayAccountId || "-"}
                </span>
              </div>
              <Button
                variant="ghost"
                className="text-red-600 hover:text-red-700 hover:bg-red-100 h-8 text-xs"
                onClick={handleDisconnect}
              >
                <Power className="h-3 w-3" />
                Disconnect
              </Button>
            </>
          ) : (
            <Button
              className={
                "bg-red-700  hover:bg-red-800 py-5 text-white hover:text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              }
              onClick={handleConnection}
            >
              <span className=" md:text-base text-sm">
                Connect with RazorPay
              </span>
              <span className="group-hover:translate-x-1 duration-300">
                <ChevronRight />
              </span>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConnectedPaymentState;
