import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const createSchedule = async (scheduleData) => {
  // Simulate API call
  console.log(scheduleData);
  try {
    console.log(scheduleData);
    const response = await axios.post(
      `${API_URL}/schedule/create-schedule`,
      scheduleData
    );
    if (response.data.success) {
      console.log("Schedule created successfully:", response.data);
      toast.success(response.data.message || "Schedule has been created.");
      return true;
    }else{
      toast.error(response.data.message || "Failed to create schedule.");
      return true;
    }
  } catch (error) {
    console.error("Error creating schedule:", error);
    toast.error(error.response?.data?.message || "Failed to create schedule.");
    throw error;
  }
};

export const updateScheduleById = async (id, scheduleData) => {
  // Simulate API call
  try {
    const response = await axios.patch(
      `${API_URL}/schedule/update-schedule/${id}`,
      scheduleData
    );
    if (response.data.success) {
      const updatedSchedule = response.data.data;
      console.log(updatedSchedule);
      toast.success(response.data.message || "Schedule updated successfully!");
      return true;
    }
  } catch (error) {
    console.log(error);
    toast.error(error.response.data.message || "Failed to update schedule.");
    throw error;
  }
};

export const deleteScheduleById = async (scheduleId) => {
  // Simulate API call
  try {
    const response = await axios.delete(
      `${API_URL}/schedule/delete-schedule/${scheduleId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Schedule deleted successfully!");
      return true;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Error deleting schedule.");
    console.error("Error deleting schedule:", error);
  }
};

export const getAllSchedules = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/schedule`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch schedules.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch schedules.");
    console.error("Error fetching all schedules:", error);
    throw error;
  }
};

export const getCalendarSchedules = async () => {
  // Simulate API call
  try {
    const response = await axios.get(`${API_URL}/schedule/calendar`);
    console.log(response);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch schedules.");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to fetch schedules.");
    console.error("Error fetching all schedules:", error);
    throw error;
  }
};
