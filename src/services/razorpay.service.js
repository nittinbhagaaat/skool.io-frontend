import { API_URL } from "@/utils/constants";
import axios from "axios";

export async function handleCallback(code, redirectUri) {
  try {
    const response = await axios.post(`${API_URL}/razorpay/callback`, {
      code: code,
      redirectUri: redirectUri,
    });
    console.log(response);
    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function checkRazorpayIntegration() {
  try {
    const response = await axios.get(`${API_URL}/razorpay/check`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function disconnectRazorpay() {
  try {
    const response = await axios.patch(`${API_URL}/razorpay/disconnect`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}