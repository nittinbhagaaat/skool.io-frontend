import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

// Get all sections
export const getAllSections = async () => {
  try {
    const response = await axios.get(`${API_URL}/section`);
    console.log(response);
    return response.data.data || response.data;
  } catch (error) {
    console.error("Error fetching sections:", error);
    toast.error(error.response.data.message || "Failed to fetch sections:");
    throw error;
  }
};

// Create section
export const createSection = async (data) => {
  try {
    const response = await axios.post(
      `${API_URL}/section/create-section`,
      data
    );
    if (response.data.success) {
      toast.success(response.data.message || "Section created successfully");
    } else {
      toast.error(response.data.message || "Failed to create section");
    }
    return response.data;
  } catch (error) {
    console.error("Error creating section:", error);
    toast.error(error.response.data.message || "Failed to create section:");
    throw error;
  }
};

// Update section
export const updateSection = async (sectionId, data) => {
  try {
    const response = await axios.patch(
      `${API_URL}/section/update-section/${sectionId}`,
      data
    );
    if (response.data.success) {
      toast.success(response.data.message || "Section updated successfully");
    } else {
      toast.error(response.data.message || "Failed to update section");
    }
    return response.data;
  } catch (error) {
    console.error("Error updating section:", error);
    toast.error(error.response.data.message || "Failed to update section");
    throw error;
  }
};

// Delete section
export const deleteSection = async (sectionId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/section/delete-section/${sectionId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Section deleted successfully");
    } else {
      toast.error(response.data.message || "Failed to delete section");
    }
    return response.data;
  } catch (error) {
    console.error("Error deleting section:", error);
    toast.error(error.response.data.message || "Failed to delete section")
    throw error;
  }
};
