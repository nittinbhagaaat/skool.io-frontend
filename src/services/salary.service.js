import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createSalary = async (salary) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/salary/create-salary`,
      salary
    );
    if (response.data.success) {
      console.log("Salary created successfully:", response.data.data);
      toast.success(response.data.message || "Salary created successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to create salary.");
    }
  } catch (error) {
    console.error("Error creating salary:", error);
    toast.error(error.response.data.message || "Error creating salary.");
    throw error;
  }
};

export const updateSalaryById = async (id, salary) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/salary/update-salary/${id}`,
      salary
    );
    if (response.data.success) {
      const updatedSalary = response.data.data;
      console.log(updatedSalary);
      toast.success(response.data.message || "Salary updated successfully!");
      return updatedSalary;
    } else {
      toast.error(response.data.message || "Failed to update salary.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to update salary.");
    throw error;
  }
};

export const deleteSalaryById = async (salary) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/salary/delete-salary/${salary._id}`
    );
    console.log(response)
    if (response.data.success) {
      toast.success(response.data.message || "Salary deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete salary.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to delete salary.");
    console.error("Error deleting salary:", error);
    throw error;
  }
};

export const getAllSalaries = async () => {
  // Simulate API call
  try {
    console.log("Fetching salary")
    const response = await axios.get(`${API_URL}/salary`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch salaries.");
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to fetch salaries");
    console.error("Error fetching all salaries:", error);
    throw error;
  }
};
