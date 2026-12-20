import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;
const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

export const getAllSchedules = async () => {
  try {
    const response = await axios.get(`${API_URL}/schedule/`);
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to fetch schedules");
      return [];
    }
    return response.data.schedules || [];
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to fetch schedules"));
    return [];
  }
};

export const getSchedules = getAllSchedules;

export const getCalendarSchedules = async () => {
  try {
    const response = await axios.get(`${API_URL}/schedule/calendar`);
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to fetch calendar events");
      return [];
    }
    return response.data.events || [];
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to fetch calendar events"));
    return [];
  }
};

export const createSchedule = async (scheduleData) => {
  try {
    const response = await axios.post(
      `${API_URL}/schedule/create-schedule`,
      scheduleData
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to add schedule");
      return false;
    }
    return response.data.schedule || true;
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to add schedule"));
    return false;
  }
};

export const updateScheduleById = async (id, updatedData) => {
  try {
    const response = await axios.put(
      `${API_URL}/schedule/update-schedule/${id}`,
      updatedData
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to update schedule");
      return false;
    }
    toast.success("Schedule updated successfully!");
    return response.data.schedule || true;
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to update schedule"));
    return false;
  }
};

export const deleteScheduleById = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/schedule/delete-schedule/${id}`
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to delete schedule");
      return false;
    }
    toast.success("Schedule deleted successfully!");
    return true;
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to delete schedule"));
    return false;
  }
};
