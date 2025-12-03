import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Expense
export const createExpense = async (expenseData) => {
  try {
    const response = await axios.post(
      `${API_URL}/expense/create-expense`,
      expenseData
    );
    if (response.data.success) {
          toast.success(response?.data?.message || "Expense added successfully");
      return true;
    } else {
      toast.error(response.data.message || "Failed to add expense.");
      return false;
    }
  } catch (error) {
    console.error("Error adding expense:", error);
    toast.error(error?.response?.data?.message || "Failed to add expense.");
    throw error;
  }
};

// UPDATE Expense
export const updateExpenseById = async (id, expenseData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/expense/update-expense/${id}`,
      expenseData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Expense updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update expense.");
      return false;
    }
  } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to update expense.");
    throw error;
  }
};

// DELETE Expense
export const deleteExpenseById = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/expense/delete-expense/${id}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Expense deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete expense.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Error deleting expense.");
    console.error("Error deleting expense:", error);
    throw error;
  }
};

// GET ALL Expenses
export const getAllExpenses = async () => {
  try {
    const response = await axios.get(`${API_URL}/expense`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch expenses.");
      return [];
    }
  } catch (error) {
    console.error("Error fetching expenses:", error);
    toast.error(error?.response?.data?.message || "Error fetching expenses.");
    throw error;
  }
};
