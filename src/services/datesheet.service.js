import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const getAllDatesheets = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/datesheet`);
    return response.data.data;
  } catch (error) {
      toast.error(error.response.data.message || "Failed to fetch datesheets");
    console.error("Error fetching examinations:", error);
    throw error;
  }
};

export const createDatesheet = async (data) => {
  // Simulate API call
  try {
    const response = await axios.post(
      `${API_URL}/datesheet/create-datesheet`,
      data
    );
    if (response.data.success) {
      console.log("Datesheet created successfully:", response.data);
      toast.success(response.data.message || "Datesheet created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create datesheet.");
      return false;
    }
  } catch (error) {
    console.error("Error creating datesheet:", error);
    toast.error(error?.response?.data?.message || "Error creating datesheet.");
    throw error;
  }
};

export const updateDatesheetById = async (id, data) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/datesheet/update-datesheet/${id}`,
      data
    );
    if (response?.data?.success) {
      toast.success(
        response?.data?.message || "Datesheet updated successfully"
      );
      return true;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Datesheet updated failed");
    console.error("Error updating datesheet: ", error);
    throw error;
  }
};

export const deleteDatesheetById = async (id) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/datesheet/delete-datesheet/${id}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Datesheet deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete datesheet.");
      return false;
    }
  } catch (error) {      
    toast.error(error.response.data.message || "Failed to delete datesheet");
    console.error("Error deleting datesheet:", error);
    throw error;
  }
};

export const getDatesheetByExamAndClass = async (examId, classId) => {
  // Simulate API call
  try {
    const response = await axios.get(
      `${API_URL}/datesheet/${examId}/${classId}`
    );
    console.log(response);
    if (response.data.success) {
      toast.success(response.data.message || "Datesheet fetched successfully!");
      return {
        datesheets: response.data.data?.datesheets,
        schoolData: response.data.data?.schoolData,
      };
    } else {
      toast.error(response.data.message || "Failed to fetch datesheet.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch datesheet");
    console.error("Error fetching datesheet:", error);
    throw error;
  }
};
