import { API_URL } from "@/utils/constants";
import axios from "axios";

export const verifyStudentProfile = async (studentId) => {
  try {
    const response = await axios.get(`${API_URL}/student/verify/${studentId}`);
    return response.data;
  } catch (error) {
    console.error("Error verifying student profile:", error);
    throw error;
  }
};
    
export const verifyTeacherProfile = async (teacherId) => {
  try {
    const response = await axios.get(`${API_URL}/teacher/verify/${teacherId}`);
    return response.data;
  } catch (error) {
    console.error("Error verifying teacher profile:", error);
    throw error;
  }
};
