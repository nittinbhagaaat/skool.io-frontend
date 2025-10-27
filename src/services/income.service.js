import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Income
export const createIncome = async (incomeData) => {
  try {
    const response = await axios.post(
      `${API_URL}/income/create-income`,
      incomeData
    );
    if (response.data.success) {
      toast.success("Income added successfully!");
      return true;
    } else {
      toast.error("Failed to add income.", {
        description:
          response.data.message ||
          "An error occurred while adding the income.",
      });
      return false;
    }
  } catch (error) {
    console.error("Error adding income:", error);
    toast.error(error?.response?.data?.message || "Error adding income.");
    throw error;
  }
};

// UPDATE Income
export const updateIncomeById = async (id, incomeData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/income/update-income/${id}`,
      incomeData
    );
    if (response.data.success) {
      toast.success("Income updated successfully!");
      return true;
    } else {
      toast.error("Failed to update income.", {
        description:
          response.data.message ||
          "An error occurred while updating the income.",
      });
      return false;
    }
  } catch (error) {
    toast.error("Error updating income.", {
      description: "An error occurred while updating the income.",
    });
    throw error;
  }
};

// DELETE Income
export const deleteIncomeById = async (incomeId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/income/delete-income/${incomeId}`
    );
    if (response.data.success) {
      toast.success("Income deleted successfully!");
      return true;
    } else {
      toast.error("Failed to delete income.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Error deleting income.");
    console.error("Error deleting income:", error);
    throw error;
  }
};

// GET ALL Incomes
export const getAllIncomes = async () => {
  try {
    const response = await axios.get(`${API_URL}/income`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error("Failed to fetch incomes.", {
        description:
          response.data.message || "An error occurred while fetching incomes.",
      });
      return [];
    }
  } catch (error) {
    console.error("Error fetching all incomes:", error);
    toast.error(error?.response?.data?.message || "Error fetching incomes.");
    throw error;
  }
};
