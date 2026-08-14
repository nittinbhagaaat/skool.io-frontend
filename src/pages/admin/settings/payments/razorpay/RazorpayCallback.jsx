/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { handleCallback } from "@/services/razorpay.service";

const RazorpayCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const processedRef = useRef(false); // Prevent double-firing in React Strict Mode

  useEffect(() => {
    const code = searchParams.get("code");
    const error = searchParams.get("error");
    console.log(code, " -> ", error);

    if (processedRef.current) return;
    processedRef.current = true;

    if (error) {
      toast.error("Connection failed or cancelled");
      navigate("/school/admin/payments");
      return;
    }

    if (code) {
      // We have the code! Now exchange it for a token via your backend
      verifyConnection(code);
    }
  }, [searchParams, navigate]);

  const verifyConnection = async (authCode) => {
    try {
      const redirectUri = `${window.location.origin}/school/settings/payments/razorpay_callback`;
      const response = await handleCallback(authCode, redirectUri);
      if (response.data.success) {
        toast.success("Razorpay connected successfully!");
        navigate("/school/settings/payments");
      }
    } catch (err) {
      console.error("Verification failed", err);
      toast.error("Failed to connect account. Please try again.");
      navigate("/school/settings/payments");
    }
  };

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center space-y-4">
      <Loader2 className="h-10 w-10 animate-spin text-red-600" />
      <p className="text-gray-600 font-medium">Connecting your account...</p>
    </div>
  );
};

export default RazorpayCallback;
