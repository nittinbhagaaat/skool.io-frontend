// src/services/result.service.js
import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

export const createOrUpdateResult = async ({ classId, examId, marks }) => {
  // marks: [{subjectId, minMarks, maxMarks, obtainedMarks, grade}]
  return (
    await axios.post(`${API_URL}/results/create-result`, {
      classId,
      examId,
      marks,
    })
  ).data;
};

export const getResultsByClassAndExam = async (classId, examId) => {
  return (
    await axios.get(`${API_URL}/results?classId=${classId}&examId=${examId}`)
  ).data;
};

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
      toast.success("Result created successfully!");
      return response.data.data;
    } else {
      toast.error("Failed to create result.", {
        description:
          response.data.message ||
          "An error occurred while creating the result.",
      });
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
      toast.success("Result updated successfully!");
      return response.data.data;
    } else {
      toast.error("Failed to create result.", {
        description:
          response.data.message ||
          "An error occurred while creating the result.",
      });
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
    throw error;
  }
};
