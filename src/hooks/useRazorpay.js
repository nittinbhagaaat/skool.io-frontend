import { useState, useEffect } from "react";

const useRazorpay = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const scriptId = "razorpay-checkout-script";

    // Check if script is already added
    if (document.getElementById(scriptId)) {
      setIsLoaded(true);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.id = scriptId;
    script.async = true;
    script.onload = () => setIsLoaded(true);
    script.onerror = () => {
      console.error("Razorpay SDK failed to load");
      setIsLoaded(false);
    };

    document.body.appendChild(script);
  }, []);

  return isLoaded;
};

export default useRazorpay;
