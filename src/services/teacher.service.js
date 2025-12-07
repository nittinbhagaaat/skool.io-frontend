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
      error.response?.data?.message || "Failed to register teacher"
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

export const getAllTeachers = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/teacher/teachers`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      return toast.error(response.data.message || "Failed to fetch teachers.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch teachers.");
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
    }else{
      toast.error(response?.data?.message || "Failed to update teacher")
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to update teacher"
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
    }else{
      toast.error(response?.data?.message || "Failed to delete teacher")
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

export const getTeachersByStatus = async (status) => {
  try {
    const response = await axios.get(`${API_URL}/teacher/status/${status}`);
    if(response.data.success){
      return response.data.data || response.data;
    }else{
      toast.error(response?.data?.message || "Failed to fetch teachers")
      return response.data.data || [];
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to fetch teachers")
    console.error("Error fetching teachers by status:", error);
    throw error;
  }
};

export const updateTeacherStatus = async (teacherId, data) => {
  try {
    const response = await axios.patch(
      `${API_URL}/teacher/${teacherId}/status`,
      data,
    );
    if(response.data.success){
      toast.success(response.data.message || "Teacher status updated successfully")
    }else{
      toast.error(response.data.message || "Failed to update status");
    }
    return response.data;
  } catch (error) {
    toast.error(error?.response.data.message || "Failed to update status")
    console.error("Error updating teacher status:", error);
    throw error;
  }
};

export const bulkUploadTeachers = async (formData) => {
  try {
    const response = await axios.post(
      `${API_URL}/teacher/bulk-upload`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error bulk uploading teachers:", error);
    throw error;
  }
};

// Download teacher template
export const downloadTeacherTemplate = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/teacher/download-template`,
      {
        responseType: "blob",
      }
    );

    // Create download link
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "teacher_upload_template.xlsx");
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error downloading template:", error);
    throw error;
  }
};