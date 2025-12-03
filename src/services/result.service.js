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
