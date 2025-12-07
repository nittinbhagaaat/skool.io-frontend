import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const registerStudent = async (studentData) => {
  console.log(studentData);
  try {
    const response = await axios.post(
      `${API_URL}/student/register-student`,
      studentData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(response);
    if (response.data.success) {
      toast.success(response?.data?.message || "Student registered successfully!");
    }else {
      toast.error(response?.data?.message || "Failed to register student")
    }
  } catch (error) {
    toast.error(error?.response?.data?.message ||"Failed to register student");
    console.error(
      "Error registering student:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const loginStudent = async (studentData) => {
  try {
    const response = await axios.post(
      `${API_URL}/student/login-student`,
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
      "Error logging in school:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const getAllStudents = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/student/students`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch students.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch students.");
    console.error("Error fetching all students:", error);
    throw error;
  }
};

export const updateStudent = async (id, studentData) => {
  try {
    console.log(studentData);
    const response = await axios.patch(
      `${API_URL}/student/update-student/${id}`,
      studentData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      toast.success(response?.data?.message || "Student updated successfully!");
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to update student");
    console.error("Error updating student:", error);
    throw error;
  }
};

export const deleteStudent = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/student/delete-student/${id}`
    );
    console.log(response);
    if (response.data.success) {
      return toast.success(response?.data?.message || "Student deleted successfully!");
    }else{
      toast.error(response?.data?.message || "Failed to delete student")
    }
  } catch (error) {
    console.error(
      "Error deleting student:",
      error.response?.data || error.message
    );
    return toast.error(error.response?.data?.message || "Error while deleting student");
  }
};

export const getStudent = async (id) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/student/${id}`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      return toast.error(response?.data?.message || "Failed to fetch student.");
    }
  } catch (error) {
    console.error("Error fetching student:", error);
    return toast.error(error?.response?.data?.message || "Failed to fetch student.");
  }
};

export const getStudentProfile = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/student`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      return toast.error(response?.data?.message || "Failed to fetch student profile.");
    }
  } catch (error) {
    console.error("Error fetching student:", error);
    return toast.error(error?.response?.data?.message || "Failed to fetch student profile.");
  }
};

export const getStudentsByClass = async (classId) => {
  // Simulate API call
  try {
    console.log("STUDENT CLASS ID", classId);
    const response = await axios.get(`${API_URL}/student/students/${classId}`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response?.data?.message || "Failed to fetch students.");
    }
  } catch (error) {
    console.error("Error fetching all students:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch students");
    throw error;
  }
};

export const promoteStudent = async (data) => {
  // Simulate API call
  console.log(data);
  try {
    const response = await axios.patch(
      `${API_URL}/student/promote-student`,
      data
    );
    console.log(response);
    if (response.data.success) {
      return response.data;
    } else {
      toast.error(response.data.message || "Failed to promote student.");
    }
  } catch (error) {
    console.error("Error fetching all students:", error);
    toast.error(error?.response?.data?.message || "Failed to promote student")
    throw error;
  }
};

export const getStudentsByStatus = async (status) => {
  try {
    const response = await axios.get(`${API_URL}/student/status/${status}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data.data || response.data;
  } catch (error) {
    console.error("Error fetching students by status:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch students")
    throw error;
  }
};

export const updateStudentStatus = async (studentId, data) => {
  try {
    const response = await axios.patch(
      `${API_URL}/student/${studentId}/status`,
      data
    );
    return response.data;
  } catch (error) {
    console.error("Error updating student status:", error);
    toast.error(error?.response?.data?.message || "Failed to update student status")
    throw error;
  }
};

// Bulk upload students
export const bulkUploadStudents = async (formData) => {
  try {
    const response = await axios.post(
      `${API_URL}/student/bulk-upload`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error bulk uploading students:", error);
    throw error;
  }
};

// Download student template
export const downloadStudentTemplate = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/student/download-template`,
      {
        responseType: "blob",
      }
    );

    // Create download link
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "student_upload_template.xlsx");
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error downloading template:", error);
    throw error;
  }
};