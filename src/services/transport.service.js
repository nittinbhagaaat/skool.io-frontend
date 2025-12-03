import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createTransport = async (transportData) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/transport/create-transport`,
      transportData
    );
    if (response.data.success) {
      console.log("Transport created successfully:", response.data.data);
      toast.success(response.data.message || "Transport created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create class.");
      return false;
    }
  } catch (error) {
    console.error("Error creating :", error);
    toast.error(error?.response.data.message || "Failed to create transport.");
    throw error;
  }
};

export const updateTransportById = async (transportId, transportData) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/transport/update-transport/${transportId}`,
      transportData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Transport updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update class.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response.data.message || "Failed to update class.");
    throw error;
  }
};

export const deleteTransportById = async (transportId) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/transport/delete-transport/${transportId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Transport deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete class.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response.data.message || "Failed to delete class.");
    console.error("Error deleting class:", error);
    throw error;
  }
};

export const getAllTransports = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/transport`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch transports.");
    }
  } catch (error) {
    console.error("Error fetching all transports:", error);
    toast.error(error?.response.data.message || "Failed to fetch transports")
    throw error;
  }
};
