import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Teacher Task
export const createTeacherTask = async (taskData) => {
  try {
    const response = await axios.post(
      `${API_URL}/teacher-task/create-teacher-task`,
      taskData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Teacher task added successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to add teacher task.");
      return false;
    }
  } catch (error) {
    console.error("Error adding teacher task:", error);
    toast.error(error?.response?.data?.message || "Failed to add teacher task.");
    throw error;
  }
};

// UPDATE Teacher Task
export const updateTeacherTaskById = async (id, taskData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/teacher-task/update-teacher-task/${id}`,
      taskData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Teacher task updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update teacher task");
      return false;
    }
  } catch (error) {
    toast.error(error?.response.data.message || "Error updating teacher task");
    throw error;
  }
};

// DELETE Teacher Task
export const deleteTeacherTaskById = async (taskId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/teacher-task/delete-teacher-task/${taskId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Teacher task deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete teacher task.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Failed to delete teacher task.");
    console.error("Error deleting teacher task:", error);
    throw error;
  }
};

// GET ALL Teacher Tasks
export const getAllTeacherTasks = async () => {
  try {
    const response = await axios.get(`${API_URL}/teacher-task`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch teacher tasks");
      return [];
    }
  } catch (error) {
    console.error("Error fetching all teacher tasks:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch teacher tasks");
    throw error;
  }
};

// GET MY TASKS
export const getMyTasks = async () => {
  try {
    const response = await axios.get(`${API_URL}/teacher/academics/my-tasks`);
    if(!response.data.success){
      toast.success(response.data.message || "Failed to fetch my tasks")
    }
    return response.data.data || response.data;
  } catch (error) {
    console.error("Error fetching my tasks:", error);
    toast.error(error?.response.data.message || "Failed to fetch my tasks");
    throw error;
  }
};
