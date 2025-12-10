import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

export const updateFees = async (feesId, data) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/fees/update-fees/${feesId}`,
      data
    );
    console.log(response);
    if (response.data.success) {
      toast.success(response.data.message || "Fee updated successfully");
      console.log(response);
      return true;
    } else {
      toast.error(response.data.message || "Failed to update fees");
    }
  } catch (error) {
    console.error("Error update fees: ", error);
    toast.error(error?.response.data.message || "Failed to update fees");
    throw error;
  }
};

export const getFeesByClass = async (classId) => {
  // Simulate API call
  try {
    console.log(classId);
    const response = await axios.get(`${API_URL}/fees/${classId}`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to get all fees.");
    }
  } catch (error) {
    console.error("Error getting fees: ", error);
    toast.error(error.response.data.message || "Failed to get all fees.");
    throw error;
  }
};

export const getFeesById = async (feesId) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/fees/${feesId}`);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to update fees.");
    }
  } catch (error) {
    console.error("Error update fees: ", error);
    toast.error(error.response.data.message || "Failed to update fees")
    throw error;
  }
};

export const getFeesByStudentId = async (studentId) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/fees/get-fees/${studentId}`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch fees data.");
    }
  } catch (error) {
    console.error("Error fetching fees: ", error);
    toast.error(error.response.data.message || "Failed to fetch fees data")
    throw error;
  }
};

export const getMyFees = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/fees/my-fees`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch fees data.");
    }
  } catch (error) {
    console.error("Error fetching fees: ", error);
    toast.error(error.response.data.message || "Failed to fetch fees data")
    throw error;
  }
};
