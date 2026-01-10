import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Visitor
export const createVisitor = async (visitorData) => {
  try {
    const response = await axios.post(
      `${API_URL}/visitor/create-visitor`,
      visitorData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Visitor added successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to add visitor");
      return false;
    }
  } catch (error) {
    console.error("Error adding visitor:", error);
    toast.error(error?.response?.data?.message || "Error adding visitor.");
    throw error;
  }
};

// UPDATE Visitor
export const updateVisitorById = async (id, visitorData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/visitor/update-visitor/${id}`,
      visitorData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Visitor updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update visitor");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data.message || "Failed to update visitor");
    throw error;
  }
};

// DELETE Visitor
export const deleteVisitorById = async (visitorId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/visitor/delete-visitor/${visitorId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Visitor deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete visitor.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to delete visitor.");
    console.error("Error deleting visitor:", error);
    throw error;
  }
};

// ✅ GET ALL Visitors with Pagination, Filter, and Search
export const getAllVisitors = async (
  page = 1,
  limit = 8,
  session = "ALL",
  search = ""
) => {
  try {
    // Build query parameters
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
    });

    // Add session filter if not "ALL"
    if (session && session !== "ALL") {
      params.append("session", session);
    }

    // Add search query if provided
    if (search && search.trim()) {
      params.append("search", search.trim());
    }

    const response = await axios.get(`${API_URL}/visitor?${params.toString()}`);

    if (response.data.success) {
      // Return both data and pagination info
      return {
        data: response.data.data || [],
        pagination: response.data.pagination || {
          currentPage: 1,
          totalPages: 1,
          totalItems: 0,
          itemsPerPage: limit,
        },
      };
    } else {
      toast.error(response.data.message || "Failed to fetch visitors");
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
    console.error("Error fetching all visitors:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch visitors");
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
