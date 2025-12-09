// src/services/result.service.js
import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

export const createResult = async (resultData) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/result/create-result`,
      resultData
    );
    if (response.data.success) {
      console.log("Result created successfully:", response.data.data);
      toast.success(response.data.message || "Result created successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to create result.");
    }
  } catch (error) {
    console.error("Error creating result:", error);
    toast.error(error?.response?.data?.message || "Error creating result.");
    throw error;
  }
};

export const updateResult = async (resultId, data) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.patch(
      `${API_URL}/result/update-result/${resultId}`,
      data
    );
    if (response.data.success) {
      console.log("Result updated successfully:", response.data.data);
      toast.success(response.data.message || "Result updated successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to create result.");
    }
  } catch (error) {
    console.error("Error creating result:", error);
    toast.error(error?.response?.data?.message || "Error creating result.");
    throw error;
  }
};

export const deleteResult = async (resultId) => {
  try {
    const response = await axios.delete(`${API_URL}/result/${resultId}`);
    toast.success(response.data.message || "Result deleted successfully");
    return response.data.data;
  } catch (error) {
    console.error("Error deleting result:", error);
    toast.error(error.response?.data?.message || "Error deleting result");
    throw error;
  }
};


export const getStudentResult = async ({ classId, examId, studentId }) => {
  try {
    const params = new URLSearchParams({
      classId,
      examId,
      studentId,
    }).toString();

    const response = await axios.get(`${API_URL}/result/student?${params}`);
    console.log(response);
    return response.data?.data || [];
  } catch (error) {
    toast.error(error.response.data.message || "Failed to get student result")
    console.log(error);
  }
};

export const getMyResult = async ({ examId, session }) => {
  try {
    console.log(examId, session)
    const response = await axios.get(`${API_URL}/result/my-result?examId=${examId}&session=${session}`);
    return response.data.data || response.data;
  } catch (error) {
    console.error("Error fetching student results:", error);
    toast.error(error.response.data.message || "Failed to get result")
    throw error;
  }
};

export const getCumulativeReport = async (classId, studentId, session = "") => {
  try {
    const params = new URLSearchParams({
      classId,
      studentId,
    });
    
    if (session) {
      params.append("session", session);
    }

    const response = await axios.get(
      `${API_URL}/result/cumulative-report?${params.toString()}`
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching cumulative report:", error);
    toast.error(
      error.response?.data?.message || "Error fetching cumulative report"
    );
    throw error;
  }
};

export const getPerformanceReport = async (studentId, classId, session = "") => {
  try {
    const params = new URLSearchParams({
      studentId,
      classId,
    });

    if (session) {
      params.append("session", session);
    }

    const response = await axios.get(
      `${API_URL}/result/performance-report?${params.toString()}`
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching performance report:", error);
    toast.error(
      error.response?.data?.message || "Error fetching performance report"
    );
    throw error;
  }
};

export const getStudentPerformanceReport = async (sessionId) => {
  try {
    const response = await axios.get(
      `${API_URL}/result/student-performance`,
      {
        params: { sessionId },
      }
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching student performance report:", error);
    toast.error(
      error.response?.data?.message || "Error fetching performance report"
    );
    throw error;
  }
};
