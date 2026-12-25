import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const getAllExaminations = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/examination`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching examinations:", error);
    toast.error(error.response.data.message || "Failed to fetch examinations")
    throw error;
  }
};

export const createExamination = async (data) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/examination/create-examination`,
      data
    );
    if (response.data.success) {
      console.log("Examination created successfully:", response.data);
      toast.success(response.data.message || "Examination created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create examination.");
      return false;
    }
  } catch (error) {
    console.error("Error creating examination:", error);
    toast.error(
      error?.response?.data?.message || "Error creating examination."
    );
    throw error;
  }
};

export const updateExaminationById = async (id, data) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/examination/update-examination/${id}`,
      data
    );
    if (response?.data?.success) {
      toast.success(response?.data?.message || "Schedule updated successfully");
      return true;
    }else{
      toast.error(response?.data?.message || "Failed to update schedule");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Schedule updated failed");
    console.error("Error fetching examinations:", error);
    throw error;
  }
};

export const deleteExaminationById = async (id) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/examination/delete-examination/${id}`
    );
    if (response.data.success) {
      toast.success(
        response.data.message || "Examination deleted successfully!"
      );
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete examination.");
      return false;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Error deleting examination.");
    console.error("Error deleting examination:", error);
    throw error;
  }
};

export const getExamination = async (id) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/examination/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching class:", error);
    toast.error(error?.response?.data?.message || "Failed to get examination");
    throw error;
  }
};

export const updateExaminationStatus = async (id) => {
  // Simulate API call
  try {
    const response = await axios.get(
      `${API_URL}/examination/update-status/${id}`
    );
    toast.success(response?.data?.message || "Status updated successfully");
  } catch (error) {
    console.error("Error fetching examinations:", error);
    toast.error(error?.response?.data?.message || "Failed to update status");
    throw error;
  }
};

export const getTeacherExaminations = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/examination/teacher`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching examinations:", error);
    toast.error(error?.response?.data?.message || "Failed to get examinations");
    throw error;
  }
};

export const getStudentExaminations = async () => {
  try {
    const response = await axios.get(`${API_URL}/examination/student`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching examinations:", error);
    toast.error(error?.response?.data?.message || "Failed to get examinations");
    throw error;
  }
};

export const publishAdmitCard = async (examId, payload) => {
  try {
    const response = await axios.patch(
      `${API_URL}/examination/admit-card/${examId}`,
      payload
    );
    if (response.data?.success) {
      toast.success(response.data.message || "Admit card settings updated");
      return response.data.data;
    }
    toast.error(response.data?.message || "Failed to update admit card");
    return null;
  } catch (error) {
    console.error("Error publishing admit card:", error);
    toast.error(
      error?.response?.data?.message || "Failed to publish admit card"
    );
    throw error;
  }
};

export const getStudentAdmitCard = async (examId) => {
  try {
    const response = await axios.get(
      `${API_URL}/examination/student/${examId}/admit-card`
    );
    return response.data?.data || null;
  } catch (error) {
    console.error("Error fetching student admit card:", error);
    toast.error(
      error?.response?.data?.message || "Admit card is not available yet"
    );
    throw error;
  }
};
