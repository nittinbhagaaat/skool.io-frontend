import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createSession = async (sessionData) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/session/create-session`,
      sessionData
    );
    if (response.data.success) {
      console.log("Session created successfully:", response.data.data);
      toast.success(response.data.message || "Session created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create session");
      return false;
    }
  } catch (error) {
    console.error(error?.response?.data?.message);
    toast.error(error?.response?.data?.message || "Failed to create session");
    throw error;
  }
};

export const updateSession = async (sessionData) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/session/update-session/${sessionData?._id}`,
      sessionData
    );
    if (response.data.success) {
      const updatedSession = response.data.data;
      console.log(updatedSession);
      toast.success(response.data.message || "Session updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update session");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to update session");
    throw error;
  }
};

export const deleteSessionById = async (sessionId) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/session/delete-session/${sessionId}`
    );
    if (response.data.success) {
      toast.success("Session deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete session.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Error deleting session.");
    console.error("Error deleting session:", error);
    throw error;
  }
};

export const getAllSessions = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/session`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch sessions.");
    }
  } catch (error) {
    console.error("Error fetching all sessions:", error);
    toast.error(error.response.data.message || "Failed to fetch sessions.");
    throw error;
  }
};
