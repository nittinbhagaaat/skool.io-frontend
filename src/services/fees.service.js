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
    toast.error(error.response.data.message || "Failed to update fees");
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
    toast.error(error.response.data.message || "Failed to fetch fees data");
    throw error;
  }
};

export const getMyFees = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams({
      page: params.page || 1,
      limit: params.limit || 10,
      search: params.search || "",
    });

    console.log("📡 Fetching fees with params:", queryParams.toString());

    const response = await axios.get(`${API_URL}/fees/my-fees?${queryParams}`);

    console.log("📦 Response:", response.data);

    if (response.data.success) {
      return response.data; // Return full response including pagination
    } else {
      toast.error(response.data.message || "Failed to fetch fees data.");
      return {
        success: false,
        data: [],
        pagination: { currentPage: 1, totalPages: 0, totalRecords: 0 },
        stats: {
          counts: { paid: 0, pending: 0, overdue: 0, partial_paid: 0 },
          amounts: { paid: 0, pending: 0, overdue: 0 },
          pieData: [],
          totalAmount: 0,
        },
      };
    }
  } catch (error) {
    console.error("❌ Error fetching fees:", error);

    const errorMessage =
      error.response?.data?.message ||
      error.message ||
      "Failed to fetch fees data";

    toast.error(errorMessage);
    return {
      success: false,
      data: [],
      pagination: { currentPage: 1, totalPages: 0, totalRecords: 0 },
      stats: {
        counts: { paid: 0, pending: 0, overdue: 0, partial_paid: 0 },
        amounts: { paid: 0, pending: 0, overdue: 0 },
        pieData: [],
        totalAmount: 0,
      },
    };
  }
};

export const createOrder = async (feeId) => {
  // Simulate API call
  try {
    console.log(feeId);
    const response = await axios.post(`${API_URL}/fees/create-order`, {
      feeId,
      amount: 3000,
    });
    if (response) {
      return response.data;
    } else {
      toast.error(response.data.message || "Failed to fetch fees data.");
    }
  } catch (error) {
    console.error("Error fetching fees: ", error);
    toast.error(error.response.data.message || "Failed to fetch fees data");
    throw error;
  }
};

export const generateFees = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/fees/generate`, data);
    if (response.data.success) {
      toast.success(response.data.message || "Fees generated successfully");
      return response.data;
    } else {
      toast.error(response.data.message || "Failed to generate fees.");
    }
  } catch (error) {
    console.error("Error generating fees: ", error);
    toast.error(error.response?.data?.message || "Failed to generate fees");
    throw error;
  }
};
