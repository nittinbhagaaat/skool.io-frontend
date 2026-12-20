import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;

export const createNewNotice = async (notice) => {
  try {
    const response = await axios.post(
      `${API_URL}/notice/create-notice`,
      notice
    );
    if (response.data?.success) {
      toast.success(response.data.message || "Notice created successfully!");
      return response.data.data || true;
    }
    toast.error(response.data?.message || "Failed to create notice.");
    return null;
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Error creating notice."
    );
    throw error;
  }
};

export const updateNoticeById = async (id, notice) => {
  try {
    const response = await axios.patch(
      `${API_URL}/notice/update-notice/${id}`,
      notice
    );
    if (response.data?.success) {
      toast.success(response.data.message || "Notice updated successfully!");
      return response.data.data;
    }
    toast.error(response.data?.message || "Failed to update notice.");
    return null;
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Error updating notice."
    );
    throw error;
  }
};

export const deleteNoticeById = async (noticeId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/notice/delete-notice/${noticeId}`
    );
    if (response.data?.success) {
      toast.success(response.data.message || "Notice deleted successfully!");
      return true;
    }
    toast.error(response.data?.message || "Failed to delete notice.");
    return false;
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Error deleting notice."
    );
    throw error;
  }
};

export const getNotices = async () => {
  try {
    const response = await axios.get(`${API_URL}/notice/notices`);
    if (response.data?.success) {
      return response.data.data || [];
    }
    toast.error(response.data?.message || "Failed to fetch notices.");
    return [];
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Failed to fetch notices."
    );
    throw error;
  }
};

export const getTeacherNotices = async () => {
  try {
    const response = await axios.get(`${API_URL}/notice/notices/teacher`);
    if (response.data?.success) {
      return response.data.data || [];
    }
    toast.error(response.data?.message || "Failed to fetch notices.");
    return [];
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Failed to fetch notices."
    );
    throw error;
  }
};

export const getStudentNotices = async () => {
  try {
    const response = await axios.get(`${API_URL}/notice/notices/student`);
    if (response.data?.success) {
      return response.data.data || [];
    }
    toast.error(response.data?.message || "Failed to fetch notices.");
    return [];
  } catch (error) {
    toast.error(
      error?.response?.data?.message || "Failed to fetch notices."
    );
    throw error;
  }
};
