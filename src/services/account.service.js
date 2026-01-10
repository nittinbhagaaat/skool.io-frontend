import { API_URL } from "@/utils/constants";
import axios from "axios";

// ✅ Login Student
export const getAccountsDashboard = async () => {
  try {
    const { data } = await axios.get(`${API_URL}/account/dashboard`);
    return data;
  } catch (error) {
    console.error(
      "Error logging in school:",
      error.response?.data || error.message
    );
    throw error;
  }
};
