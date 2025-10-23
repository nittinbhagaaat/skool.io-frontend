import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createTask = async (taskData) => {
  // Simulate API call
  try {
    const response = await axios.post(`${API_URL}/task/create-task`, taskData);
    if (response.data.success) {
      //   console.log("Task created successfully:", response.data.data);
      toast.success("Task created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create task.");
      return false;
    }
  } catch (error) {
    console.error("Error creating task:", error);
    toast.error("Error creating task.");
    throw error;
  }
};

export const updateTaskById = async (id, taskData) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/task/update-task/${id}`,
      taskData
    );
    if (response.data.success) {
      console.log(response.data);
      toast.success("Task updated successfully!");
      return response?.data?.data;
    } else {
      toast.error(response.data.message || "Failed to update task.");
    }
  } catch (error) {
    toast.error("Error updating task.");
    throw error;
  }
};

export const deleteTaskById = async (id) => {
  // Simulate API call
  try {
    const response = await axios.delete(`${API_URL}/task/delete-task/${id}`);
    if (response.data.success) {
      toast.success("Task deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete task.");
    }
  } catch (error) {
    toast.error("Error deleting task.");
    console.error("Error deleting task: ", error);
    throw error;
  }
};

export const getTeacherHomeworks = async (classId) => {
  // Simulate API callc
  console.log(classId)
  try {
    const response = await axios.get(`${API_URL}/task/homeworks/teacher/${classId}`);
    if (response.data.success) {
      console.log(response);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch teacher homework.");
    }
  } catch (error) {
    console.error("Error fetching teacher homeworks: ", error);
    throw error;
  }
};

export const getTeacherAssignments = async (classId) => {
  // Simulate API call
  console.log(classId)
  try {
    const response = await axios.get(
      `${API_URL}/task/assignments/teacher/${classId}`
    );
    if (response.data.success) {
      console.log(response);
      return response.data.data;
    } else {
      toast.error(
        response.data.message || "Failed to fetch teacher assignments."
      );
    }
  } catch (error) {
    console.error("Error fetching teacher assignments: ", error);
    throw error;
  }
};

export const getStudentTasks = async () => {
  // Simulate API call
  try {
    const response = await axios.get(
      `${API_URL}/task/student`
    );
    if (response.data.success) {
      console.log(response);
      return response.data.data;
    } else {
      toast.error(
        response.data.message || "Failed to fetch student tasks."
      );
    }
  } catch (error) {
    console.error("Error fetching student tasks: ", error);
    throw error;
  }
};

