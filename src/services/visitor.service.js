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
      toast.success("Visitor added successfully!");
      return true;
    } else {
      toast.error("Failed to add visitor.", {
        description:
          response.data.message ||
          "An error occurred while adding the visitor.",
      });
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
      toast.success("Visitor updated successfully!");
      return true;
    } else {
      toast.error("Failed to update visitor.", {
        description:
          response.data.message ||
          "An error occurred while updating the visitor.",
      });
      return false;
    }
  } catch (error) {
    toast.error("Error updating visitor.", {
      description: "An error occurred while updating the visitor.",
    });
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
      toast.success("Visitor deleted successfully!");
      return true;
    } else {
      toast.error("Failed to delete visitor.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Error deleting visitor.");
    console.error("Error deleting visitor:", error);
    throw error;
  }
};

// GET ALL Visitors
export const getAllVisitors = async () => {
  try {
    const response = await axios.get(`${API_URL}/visitor`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error("Failed to fetch visitors.", {
        description:
          response.data.message || "An error occurred while fetching visitors.",
      });
      return [];
    }
  } catch (error) {
    console.error("Error fetching all visitors:", error);
    toast.error(error?.response?.data?.message || "Error fetching visitors.");
    throw error;
  }
};
