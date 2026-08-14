import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// Student API services
export const applyStudentLeave = async (leaveData) => {
  try {
    const response = await axios.post(`${API_URL}/leave/student/apply`, leaveData);
    if (response.data.success) {
      toast.success(response.data.message || "Leave application submitted!");
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to submit leave application.");
    throw error;
  }
};

export const getStudentOwnLeaves = async () => {
  try {
    const response = await axios.get(`${API_URL}/leave/student/my-leaves`);
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to fetch student leaves.");
    throw error;
  }
};

// Teacher API services
export const applyTeacherLeave = async (leaveData) => {
  try {
    const response = await axios.post(`${API_URL}/leave/teacher/apply`, leaveData);
    if (response.data.success) {
      toast.success(response.data.message || "Leave application submitted!");
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to submit leave application.");
    throw error;
  }
};

export const getTeacherOwnLeaves = async () => {
  try {
    const response = await axios.get(`${API_URL}/leave/teacher/my-leaves`);
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to fetch teacher leaves.");
    throw error;
  }
};

export const getClassStudentLeaves = async () => {
  try {
    const response = await axios.get(`${API_URL}/leave/teacher/class-student-leaves`);
    if (response.data.success) {
      return response.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to fetch class student leaves.");
    throw error;
  }
};

// Admin API services
export const getAdminAllLeaves = async (params = {}) => {
  try {
    const response = await axios.get(`${API_URL}/leave/admin/all-leaves`, { params });
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to fetch leave requests.");
    throw error;
  }
};

// Shared Review & Cancel
export const reviewLeave = async (leaveId, reviewData) => {
  try {
    const response = await axios.put(`${API_URL}/leave/review/${leaveId}`, reviewData);
    if (response.data.success) {
      toast.success(response.data.message || "Leave request updated!");
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to update leave request.");
    throw error;
  }
};

export const cancelLeave = async (leaveId) => {
  try {
    const response = await axios.put(`${API_URL}/leave/cancel/${leaveId}`);
    if (response.data.success) {
      toast.success(response.data.message || "Leave request cancelled!");
      return response.data.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to cancel leave request.");
    throw error;
  }
};
