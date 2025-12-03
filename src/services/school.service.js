import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const registerSchool = async (schoolData) => {
  try {
    const response = await axios.post(
      `${API_URL}/school/register-school`,
      schoolData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(response);
    if (response.data.success) {
      toast.success(response.data.message || "School registered successfully");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Error while registering school");
    console.error(
      "Error registering school:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const loginSchool = async (schoolData) => {
  try {
    const response = await axios.post(
      `${API_URL}/school/login-school`,
      schoolData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(response);
    const token = response.headers.get("Authorization");
    if (response.data.success) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
      toast.success(response.data.message || "School logged in successfully!");
      return response.data;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to log in");
    console.error(
      "Error logging in school:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getSchool = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/school`,
    );
    console.log(response);
    if (response.data.success) {
      return response.data?.data;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Error while fetching school data");
    console.error(
      "Error fetching in school:",
      error.response?.data || error.message
    );
    throw error;
  }
};


