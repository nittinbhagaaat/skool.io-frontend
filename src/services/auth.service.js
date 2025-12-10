// services/auth.service.js

import { API_URL } from "@/utils/constants";
import axios from "axios";

// ✅ Change School Password
export const changeSchoolPassword = async (data) => {
  try {
    const response = await axios.put(`${API_URL}/school/change-password`, data);
    return response.data;
  } catch (error) {
    console.error("Error changing school password:", error);
    throw error;
  }
};

// ✅ Change Teacher Password
export const changeTeacherPassword = async (data) => {
  try {
    const response = await axios.put(`${API_URL}/teacher/change-password`, data);
    return response.data;
  } catch (error) {
    console.error("Error changing teacher password:", error);
    throw error;
  }
};

// ✅ Change Student Password
export const changeStudentPassword = async (data) => {
  try {
    const response = await axios.put(`${API_URL}/student/change-password`, data);
    return response.data;
  } catch (error) {
    console.error("Error changing student password:", error);
    throw error;
  }
};
