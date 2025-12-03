import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const getDashboardData = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/frontdesk`);
    console.log(response)
    return response.data.data;
  } catch (error) {
    toast.error(error.response.data.message || "Error fetching frontdesk dashboard data")
    console.error("Error fetching examinations:", error);
    throw error;
  }
};