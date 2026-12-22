import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Operator
export const createOperator = async (operatorData) => {
  try {
    const response = await axios.post(`${API_URL}/operator`, operatorData);
    if (response.data.success) {
      toast.success(response.data.message || "Operator added successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to add operator");
      return null;
    }
  } catch (error) {
    console.error("Error adding operator:", error);
    toast.error(error?.response?.data?.message || "Error adding operator.");
    throw error;
  }
};

// UPDATE Operator
export const updateOperator = async (id, operatorData) => {
  try {
    const response = await axios.put(`${API_URL}/operator/${id}`, operatorData);
    if (response.data.success) {
      toast.success(response.data.message || "Operator updated successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to update operator");
      return null;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to update operator");
    throw error;
  }
};

// TOGGLE Operator Status
export const toggleOperatorStatus = async (id) => {
  try {
    const response = await axios.patch(`${API_URL}/operator/toggle/${id}`);
    if (response.data.success) {
      toast.success(response.data.message || "Status updated successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to toggle status");
      return null;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to toggle status");
    throw error;
  }
};

// DELETE Operator
export const deleteOperator = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/operator/${id}`);
    if (response.data.success) {
      toast.success(response.data.message || "Operator deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete operator.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to delete operator.");
    console.error("Error deleting operator:", error);
    throw error;
  }
};

// GET ALL Operators
export const getAllOperators = async () => {
  try {
    const response = await axios.get(`${API_URL}/operator`);
    if (response.data.success) {
      return response.data.data || [];
    } else {
      toast.error(response.data.message || "Failed to fetch operators");
      return [];
    }
  } catch (error) {
    console.error("Error fetching operators:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch operators");
    return [];
  }
};

// GET Operator Activity Logs
export const getOperatorLogs = async (params = {}) => {
  try {
    const response = await axios.get(`${API_URL}/operator/logs`, { params });
    if (response.data.success) {
      return (
        response.data.data || {
          logs: [],
          total: 0,
          page: 1,
          limit: 25,
          totalPages: 1,
        }
      );
    }
    return { logs: [], total: 0, page: 1, limit: 25, totalPages: 1 };
  } catch (error) {
    console.error("Error fetching operator logs:", error);
    toast.error(
      error?.response?.data?.message || "Failed to fetch operator logs"
    );
    return { logs: [], total: 0, page: 1, limit: 25, totalPages: 1 };
  }
};

// CLEAR Operator Activity Logs (by selected IDs or all)
export const clearOperatorLogs = async ({ mode, ids = [] }) => {
  try {
    const response = await axios.delete(`${API_URL}/operator/logs`, {
      data: { mode, ids },
    });
    if (response.data.success) {
      toast.success(response.data.message || "Operator logs cleared");
      return response.data.data || { deletedCount: 0 };
    }
    toast.error(response.data.message || "Failed to clear operator logs");
    return null;
  } catch (error) {
    console.error("Error clearing operator logs:", error);
    toast.error(
      error?.response?.data?.message || "Failed to clear operator logs"
    );
    throw error;
  }
};
