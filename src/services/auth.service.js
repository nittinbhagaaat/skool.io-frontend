import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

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

// ✅ Login School
export const loginSchool = async (schoolData) => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/login-school`,
      schoolData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    console.log(response);
    const token = response.headers.get("Authorization");
    if (response.data.success) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
      toast.success(response.data.message || "School logged in successfully!");
      return response.data;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to log in");
    console.error(
      "Error logging in school:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ✅ Login Teacher
export const loginTeacher = async (teacherData) => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/login-teacher`,
      teacherData
    );
    console.log(response);
    const token = response.headers.get("Authorization");
    if (response.data?.success) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
      toast.success(response?.data?.message || "School logged in successfully");
      return response.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to log in");
    console.error(
      "Error logging in teacher:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ✅ Login Student
export const loginStudent = async (studentData) => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/login-student`,
      studentData
    );
    console.log(response);
    const token = response.headers.get("Authorization");
    if (response.data.success) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
      toast.success(
        response?.data?.message || "Student logged in successfully!"
      );
      return response.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to log in");
    console.error(
      "Error logging in student:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// ✅ Login Operator
export const loginOperator = async (operatorData) => {
  try {
    const response = await axios.post(
      `${API_URL}/auth/login-operator`,
      operatorData
    );
    console.log(response);
    const token = response.headers.get("Authorization");
    if (response.data?.success) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
      toast.success(response.data?.message || "Operator logged in successfully!");
      return response.data;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to log in");
    console.error(
      "Error logging in operator:",
      error.response?.data || error.message
    );
    throw error;
  }
};