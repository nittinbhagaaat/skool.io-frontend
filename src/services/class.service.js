import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createClass = async (classData) => {
  // Simulate API call
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/class/create-class`,
      classData
    );
    if (response.data.success) {
      console.log("Class created successfully:", response.data.data);
      toast.success("Class created successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to create class.");
    }
  } catch (error) {
    console.error("Error creating class:", error);
    toast.error(error?.response.data.message || "Error creating class.");
    throw error;
  }
};

export const updateClassById = async (id, classData) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/class/update-class/${id}`,
      classData
    );
    if (response.data.success) {
      const updatedClass = response.data.data;
      console.log(updatedClass);
      toast.success(response.data.data || "Class updated successfully!",);
      return updatedClass;
    } else {
      toast.error(response.data.message || "Failed to update class.");
    }
  } catch (error) {
    toast.error(error?.response.data.message || "Error updating class.");
    throw error;
  }
};

export const deleteClassById = async (cls) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/class/delete-class/${cls._id}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Class deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete class.");
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Error deleting class.");
    console.error("Error deleting class:", error);
    throw error;
  }
};

export const getClass = async (id) => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/class/${id}`);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch class.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch class.");
    console.error("Error fetching class:", error);
    throw error;
  }
};

export const getAllClasses = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/class`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch classes");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch classes");
    console.error("Error fetching all classes:", error);
    throw error;
  }
};

export const getAttendeeClasses = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/class/attendee`);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch attendee classes.");
      return;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch attendee classes");
    console.error("Error fetching attendee classes:", error);
    throw error;
  }
};
