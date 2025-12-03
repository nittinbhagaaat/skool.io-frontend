import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createNewNotice = async (notice) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/notice/create-notice`,
      notice
    );
    if (response.data.success) {
      console.log("Notice created successfully:", response.data.data);
      toast.success(response.data.message || "Notice created successfully!");
    } else {
      toast.error(response.data.message || "Failed to create notice.");
    }
  } catch (error) {
    console.error(
      error.response.data.message || "Error creating notice:",
      error
    );
    toast.error(error.response.data.message || "Error creating notice.");
  }
};

export const updateNoticeById = async (id, notice) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/notice/update-notice/${id}`,
      notice
    );
    if (response.data.success) {
      const updatedNotice = response.data.data;
      console.log(updatedNotice);
      toast.success(response.data.message || "Notice updated successfully!");
      return updatedNotice;
    } else {
      toast.error(response.data.message || "Failed to update notice.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Error updating notice.");
    throw error;
  }
};

export const deleteNoticeById = async (notice) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/notice/delete-notice/${notice}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Notice deleted successfully!");
    } else {
      toast.error(response.data.message || "Failed to delete notice.");
    }
    return response.data.success;
  } catch (error) {
    toast.error(error.response.data.message || "Error deleting notice.");
    console.error("Error deleting notice:", error);
    throw error;
  }
};

export const getNotices = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/notice/notices`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch notices.");
    }
  } catch (error) {
    console.error("Error fetching all notices:", error);
    toast.error(error.response.data.message || "Failed to fetch notices.");
    throw error;
  }
};

export const getTeacherNotices = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/notice/notices/teacher`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch notices.");
    }
  } catch (error) {
    console.error("Error fetching all notices:", error);
    toast.error(error.response.data.message || "Failed to fetch notices.");
    throw error;
  }
};

export const getStudentNotices = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/notice/notices/student`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch notices.");
    }
  } catch (error) {
    console.error("Error fetching all notices:", error);
    toast.error(error.response.data.message || "Failed to fetch notices.");
    throw error;
  }
};
