import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const createDiscountStructure = async (discountData) => {
  try {
    const response = await axios.post(
      `${API_URL}/discount-structure/create`,
      discountData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const result = response.data;
    if (result.success) {
      toast.success(result.message || "Discount structure added successfully!");
      return true;
    }
    toast.error(result.message || "Failed to add discount structure");
    return false;
  } catch (error) {
    console.error("Error creating discount structure:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Error adding discount structure"
    );
    return false;
  }
};

export const updateDiscountStructure = async (id, discountData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/discount-structure/update/${id}`,
      discountData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const result = response.data;
    if (result.success) {
      toast.success(result.message || "Discount structure updated successfully!");
      return true;
    }
    toast.error(result.message || "Failed to update discount structure");
    return false;
  } catch (error) {
    console.error("Error updating discount structure:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Failed to update discount structure"
    );
    return false;
  }
};

export const deleteDiscountStructure = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/discount-structure/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    const result = response.data;
    if (result.success) {
      toast.success(result.message || "Discount structure deleted successfully!");
      return true;
    }
    toast.error(result.message || "Failed to delete discount structure");
    return false;
  } catch (error) {
    console.error("Error deleting discount structure:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Failed to delete discount structure"
    );
    return false;
  }
};

export const getAllDiscountStructures = async (
  page = 1,
  limit = 100,
  search = ""
) => {
  try {
    const response = await axios.get(`${API_URL}/discount-structure`, {
      params: { page, limit, search },
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const result = response.data;
    if (result.success) {
      return result;
    }
    toast.error(result.message || "Failed to fetch discount structures");
    return { data: [], pagination: {} };
  } catch (error) {
    console.error("Error fetching discount structures:", error);
    return { data: [], pagination: {} };
  }
};
