import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// CREATE Fee Structure
export const createFeeStructure = async (feeData) => {
  try {
    const response = await axios.post(
      `${API_URL}/fee-structure/create`,
      feeData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // ✅ Fixed: Added auth header
        },
      }
    );

    // ✅ Fixed: Use response.data directly (axios returns parsed JSON)
    const result = response.data;
    if (result.success) {
      toast.success(result.message || "Fee structure added successfully!");
      return true;
    } else {
      toast.error(result.message || "Failed to add fee structure");
      return false;
    }
  } catch (error) {
    console.error("Error creating fee structure:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Error adding fee structure"
    );
    return false;
  }
};

// UPDATE Fee Structure
export const updateFeeStructure = async (id, feeData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/fee-structure/update/${id}`,
      feeData,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    // ✅ Fixed: Use response.data directly
    const result = response.data;
    if (result.success) {
      toast.success(result.message || "Fee structure updated successfully!");
      return true;
    } else {
      toast.error(result.message || "Failed to update fee structure");
      return false;
    }
  } catch (error) {
    console.error("Error updating fee structure:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Failed to update fee structure"
    );
    return false;
  }
};

// DELETE Fee Structure
export const deleteFeeStructure = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/fee-structure/delete/${id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    // ✅ Fixed: Use response.data directly
    const result = response.data;
    if (result.success) {
      toast.success(result.message || "Fee structure deleted successfully!");
      return true;
    } else {
      toast.error(result.message || "Failed to delete fee structure");
      return false;
    }
  } catch (error) {
    console.error("Error deleting fee structure:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Failed to delete fee structure"
    );
    return false;
  }
};

// GET ALL Fee Structures (with pagination)
export const getAllFeeStructures = async (
  page = 1,
  limit = 8,
  search = ""
) => {
  try {
    const params = {
      page: page.toString(),
      limit: limit.toString(),
    };

    if (search?.trim()) {
      params.search = search.trim();
    }

    const response = await axios.get(`${API_URL}/fee-structure`, {
      params, // ✅ Fixed: Use axios params object
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    // ✅ Fixed: Use response.data directly
    const result = response.data;
    if (result.success) {
      return {
        data: result.data || [],
        pagination: result.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: limit,
        },
      };
    } else {
      toast.error(result.message || "Failed to fetch fee structures");
      return {
        data: [],
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: limit,
        },
      };
    }
  } catch (error) {
    console.error("Error fetching fee structures:", error);
    toast.error(
      error.response?.data?.message ||
        error.message ||
        "Failed to fetch fee structures"
    );
    return {
      data: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: limit,
      },
    };
  }
};
