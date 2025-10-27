import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const registerTeacher = async (teacherData) => {
  try {
    const response = await axios.post(
      `${API_URL}/teacher/register-teacher`,
      teacherData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(response);
    if (response.data.success) {
      toast.success(
        response.data.message || "Teacher registered successfully!"
      );
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Error while registering teacher"
    );
    console.error("Error registering teacher:", error.response?.data);
    throw error;
  }
};

export const loginTeacher = async (teacherData) => {
  try {
    const response = await axios.post(
      `${API_URL}/teacher/login-teacher`,
      teacherData
    );
    console.log(response);
    const token = response.headers.get("Authorization");
    if (response.data?.success) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(response.data.data));
      toast.success("School logged in successfully!", {
        description: response.data.message,
      });
      return response.data;
    }
  } catch (error) {
    toast.error("Error while logging in", {
      description: error.response?.data?.message || error.message,
    });
    console.error(
      "Error logging in teacher:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getAllTeachers = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/teacher/teachers`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      return toast.error("Failed to fetch teachers.", {
        description:
          response.data.message || "An error occurred while fetching teachers.",
      });
    }
  } catch (error) {
    console.error("Error fetching all teachers:", error);
    throw error;
  }
};

export const updateTeacher = async (id, teacherData) => {
  try {
    console.log(teacherData);
    const response = await axios.patch(
      `${API_URL}/teacher/update-teacher/${id}`,
      teacherData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(response);
    if (response.data.success) {
      toast.success(response.data.message || "Teacher updated successfully!");
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Error while updating teacher"
    );
    console.error("Error updating teacher:", error.response?.data);
    throw error;
  }
};

export const deleteTeacher = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/teacher/delete-teacher/${id}`
    );
    console.log(response);
    if (response.data.success) {
      toast.success(response.data.message || "Teacher deleted successfully!");
      return true;
    }
  } catch (error) {
    console.error("Error deleting teacher:", error.response?.data);
    return toast.error(
      error.response?.data?.message || "Error while deleting teacher"
    );
  }
};

export const getTeacher = async (id) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/teacher/${id}`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      return toast.error(response.data.message || "Failed to fetch teacher.");
    }
  } catch (error) {
    console.error("Error fetching teacher:", error);
    return toast.error(
      error.response.data.message || "Failed to fetch teacher."
    );
  }
};

export const getTeacherProfile = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/teacher`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      return toast.error(
        response.data.message || "Failed to fetch teacher profile."
      );
    }
  } catch (error) {
    console.error("Error fetching teacher profile:", error);
    return toast.error(
      error.response?.data?.message || "Failed to fetch teacher profile."
    );
  }
};
