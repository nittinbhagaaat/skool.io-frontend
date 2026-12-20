import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

export const updatePayroll = async (payrollId, data) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/payroll/update-payroll/${payrollId}`,
      data
    );
    console.log(response);
    if (response.data.success) {
      console.log(response);
      return true;
    } else {
      toast.error(response.data.message || "Failed to update payroll.");
    }
  } catch (error) {
    console.error("Error update payroll: ", error);
    toast.error(error.response.data.message || "Failed to update payroll")
    throw error;
  }
};

export const getAllPayrolls = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/payroll`);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to get all payrolls",);
    }
  } catch (error) {
    console.error("Error getting payrolls: ", error);
    toast.error(error.response.data.message || "Failed to get all payrolls")
    throw error;
  }
};

export const getPayrollByTeacherId = async (teacherId) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/payroll/get-payroll/${teacherId}`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch payroll data.");
    }
  } catch (error) {
    console.error("Error fetching payroll: ", error);
    toast.error(error.response.data.message || "Failed to fetch payroll data.");
    throw error;
  }
};

// Get payrolls for current teacher
export const getMyPayrolls = async () => {
  try {
    const response = await axios.get(`${API_URL}/payroll/my-payrolls`);
    return response.data.data || response.data;
  } catch (error) {
    console.error("Error fetching my payrolls:", error);
    toast.error(error.response.data.message || "Failed to fetch payroll data.");
    throw error;
  }
};

export const generatePayrolls = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/payroll/generate`, data);
    if (response.data.success) {
      toast.success(response.data.message || "Payrolls generated successfully");
      return response.data;
    } else {
      toast.error(response.data.message || "Failed to generate payrolls.");
    }
  } catch (error) {
    console.error("Error generating payrolls: ", error);
    toast.error(error.response?.data?.message || "Failed to generate payrolls");
    throw error;
  }
};
