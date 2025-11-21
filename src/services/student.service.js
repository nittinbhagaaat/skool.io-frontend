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
      toast.success("Student registered successfully!", {
        description: response.data.message,
      });
    }
  } catch (error) {
    toast.error("Error while registering student", {
      description: error.response?.data?.message || error.message,
    });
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
    toast.error(error.response?.data?.message);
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
      toast.success("Student updated successfully!", {
        description: response.data.message,
      });
    }
  } catch (error) {
    toast.error("Error while updating student", {
      description: error.response?.data?.message || error.message,
    });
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
      return toast.success("Student deleted successfully!", {
        description: response.data.message,
      });
    }
  } catch (error) {
    console.error(
      "Error deleting student:",
      error.response?.data || error.message
    );
    return toast.error("Error while deleting student", {
      description: error.response?.data?.message || error.message,
    });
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
      return toast.error("Failed to fetch student.", {
        description:
          response.data.message || "An error occurred while fetching student.",
      });
    }
  } catch (error) {
    console.error("Error fetching student:", error);
    return toast.error("Failed to fetch student.", {
      description:
        error.response.data.message ||
        "An error occurred while fetching student.",
    });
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
      return toast.error("Failed to fetch student profile.");
    }
  } catch (error) {
    console.error("Error fetching student:", error);
    return toast.error("Failed to fetch student profile.", {
      description:
        error.response.data.message ||
        "An error occurred while fetching student profile.",
    });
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
      toast.error("Failed to fetch students.", {
        description:
          response.data.message || "An error occurred while fetching students.",
      });
    }
  } catch (error) {
    console.error("Error fetching all students:", error);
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
    throw error;
  }
};

// Get students by status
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
    throw error;
  }
};
// export const updateStudentStatus = async (student, status) => {
//   // Simulate API call
//   try {
//     const response = await axios.patch(
//       `${API_URL}/student/update-status/${student?._id}`,
//       { status }
//     );
//     console.log(response);
//     if (response.data.success) {
//       toast.success(response.data.message);
//       return true;
//     } else {
//       toast.error(response.data.message || "Failed to toggle student status.");
//     }
//   } catch (error) {
//     console.error("Error toggling student status: ", error);
//     toast.error(
//       error.response.data.message || "Failed to toggle student status."
//     );
//     throw error;
//   }
// };

// Update student status

export const updateStudentStatus = async (studentId, data) => {
  try {
    const response = await axios.patch(
      `${API_URL}/student/${studentId}/status`,
      data
    );
    return response.data;
  } catch (error) {
    console.error("Error updating student status:", error);
    throw error;
  }
};