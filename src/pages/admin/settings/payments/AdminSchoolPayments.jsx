/* eslint-disable no-unused-vars */
import { checkRazorpayIntegration, disconnectRazorpay } from "@/services/razorpay.service";
import React, { useEffect, useId, useState } from "react";
import ConnectedPaymentState from "./razorpay/ConnectedPaymentState";
import { toast } from "sonner";

const AdminSchoolPayments = () => {
  const RAZORPAY_CLIENT_ID = import.meta.env.VITE_RAZORPAY_CLIENT_ID;
  console.log("CLIENT ID: ", import.meta.env.VITE_RAZORPAY_CLIENT_ID);
  const uniqueId = useId();
  const [status, setStatus] = useState(false);
  const [razorpayAccountId, setRazorpayAccountId] = useState(null);

  function handleConnection() {
    const redirectUri = `${window.location.origin}/school/settings/payments/razorpay_callback`;
    const query = new URLSearchParams({
      client_id: RAZORPAY_CLIENT_ID,
      response_type: "code",
      redirect_uri: redirectUri,
      scope: "read_write",
      state: uniqueId,
    }).toString();

    window.location.href = `https://auth.razorpay.com/authorize?${query}`;
  }

  async function checkIntegration() {
    try {
      const response = await checkRazorpayIntegration();
      setStatus(response.status || false);
      setRazorpayAccountId(response.razorpayAccountId || null);
    } catch (err) {
      console.error("Failed to check integration status:", err);
    }
  }

  async function handleDisconnect() {
    try {
      const response = await disconnectRazorpay();
      if (response.success) {
        setStatus(false);
        setRazorpayAccountId(null);
        toast.success("Razorpay disconnected successfully!");
      }
    } catch (err) {
      console.error("Failed to disconnect Razorpay:", err);
      toast.error("Failed to disconnect account. Please try again.");
    }
  }

  useEffect(() => {
    checkIntegration();
  }, []);

  return (
    <div className="h-full w-full flex items-center justify-center">
      <ConnectedPaymentState
        razorpayAccountId={razorpayAccountId}
        status={status}
        handleConnection={handleConnection}
        handleDisconnect={handleDisconnect}
      />
    </div>
  );
};

export default AdminSchoolPayments;
