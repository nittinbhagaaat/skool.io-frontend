import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createSubject = async (subjectData) => {
  // Simulate API call
  try {
    const response = await axios.post(
      `${API_URL}/subject/create-subject`,
      subjectData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (response.data.success) {
      console.log("Subject created successfully:", response.data.data);
      toast.success(response?.data?.message || "Subject created successfully!");
      return response.data.data;
    } else {
      toast.error(response?.data?.message || "Failed to create subject.");
    }
  } catch (error) {
    console.error("Error creating subject:", error);
    toast.error(error?.response?.data?.message || "Failed to subject.");
    throw error;
  }
};

export const updateSubjectById = async (id, subjectData) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/subject/update-subject/${id}`,
      subjectData
    );
    if (response.data.success) {
      const updatedSubject = response.data.data;
      console.log(updatedSubject);
      toast.success(response?.data?.message || "Subject updated successfully!");
      return id, updatedSubject;
    } else {
      toast.error(response?.data?.message || "Failed to update subject.");
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to update subject.");
    throw error;
  }
};

export const deleteSubjectById = async (subject) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/subject/delete-subject/${subject._id}`
    );
    if (response.data.success) {
      toast.success(response?.data?.message || "Subject deleted successfully!");
      return true;
    } else {
      toast.error(response?.data?.message || "Failed to delete subject.");
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to delete subject.");
    console.error("Error deleting subject:", error);
    throw error;
  }
};

export const getAllSubjects = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/subject/subjects`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response?.data?.message || "Failed to fetch subjects.");
    }
  } catch (error) {
    console.error("Error fetching all subjects:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch subjects")
    throw error;
  }
};

export const getSubjectsByTeacher = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/subject/get-teacher-subjects`);
    console.log(response?.data?.data);
    return response?.data?.data;
  } catch (error) {
    console.error("Error fetching subject:", error);
    toast.error(error?.response?.data?.message || "Failde to fetch subjects")
    throw error;
  }
};

export const getSubjectsByClass = async (classId) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/subject/class/${classId}`);
    console.log(response);
    return response?.data?.data;
  } catch (error) {
    console.error("Error fetching subject by class:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch subjects")
    throw error;
  }
};
