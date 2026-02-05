/* eslint-disable no-unused-vars */
import { checkRazorpayIntegration } from "@/services/razorpay.service";
import React, { useEffect, useId, useState } from "react";
import ConnectedPaymentState from "./razorpay/ConnectedPaymentState";

const AdminSchoolPayments = () => {
  const RAZORPAY_CLIENT_ID = import.meta.env.VITE_RAZORPAY_CLIENT_ID;
  console.log("CLIENT ID: ", import.meta.env.VITE_RAZORPAY_CLIENT_ID);
  const uniqueId = useId();
  const [status, setStatus] = useState(false);
  const [razorpayAccountId, setRazorpayAccountId] = useState(null);

  function handleConnection() {
    const query = new URLSearchParams({
      client_id: RAZORPAY_CLIENT_ID,
      response_type: "code",
      redirect_uri:
        "http://localhost:5173/school/settings/payments/razorpay_callback",
      scope: "read_write",
      state: uniqueId,
    }).toString();

    window.location.href = `https://auth.razorpay.com/authorize?${query}`;
  }

  async function checkIntegration() {
    const { status, razorpayAccountId } = await checkRazorpayIntegration();
    // setStatus(status || false);
    // setRazorpayAccountId(razorpayAccountId || null);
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
      />
    </div>
  );
};

export default AdminSchoolPayments;
