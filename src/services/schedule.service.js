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
      toast.success(
        `Schedule ${scheduleData?.extendedProps?.type} has been created.`
      );
      return true;
    }
  } catch (error) {
    console.error("Error creating schedule:", error);
    toast.error(error.response?.data?.message || "Error creating schedule.");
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
      toast.success("Schedule updated successfully!", {
        description: `Schedule ${updatedSchedule.title} has been updated.`,
      });
      return true;
    }
  } catch (error) {
    toast.error("Error updating schedule.", {
      description:
        error.response?.data?.message ||
        "An error occurred while updating the schedule.",
    });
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
    console.error("Error fetching all schedules:", error);
    throw error;
  }
};
