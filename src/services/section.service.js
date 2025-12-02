import { API_URL } from "@/utils/constants";
import axios from "axios";

// Get all sections
export const getAllSections = async () => {
  try {
    const response = await axios.get(`${API_URL}/section`);
    console.log(response);
    return response.data.data || response.data;
  } catch (error) {
    console.error("Error fetching sections:", error);
    throw error;
  }
};

// Create section
export const createSection = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/section/create-section`, data);
    return response.data;
  } catch (error) {
    console.error("Error creating section:", error);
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
    return response.data;
  } catch (error) {
    console.error("Error updating section:", error);
    throw error;
  }
};

// Delete section
export const deleteSection = async (sectionId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/section/delete-section/${sectionId}`
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting section:", error);
    throw error;
  }
};
