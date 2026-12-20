import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;
const getErrorMessage = (error, fallback) =>
  error?.response?.data?.message || error?.message || fallback;

export const createPeriod = async (periodData) => {
  try {
    const response = await axios.post(
      `${API_URL}/period/create-period`,
      periodData
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to add period");
      return false;
    }
    return response.data.period || true;
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to add period"));
    return false;
  }
};

export const getPeriodsByClass = async (classId) => {
  try {
    const response = await axios.get(`${API_URL}/period/${classId}`);
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to fetch periods");
      return [];
    }
    return response.data.periods || [];
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to fetch periods"));
    return [];
  }
};

export const getPeriodsCalendar = async (classId = "all") => {
  try {
    const response = await axios.get(
      `${API_URL}/period/calendar/${classId || "all"}`
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to fetch timetable events");
      return [];
    }
    return response.data.events || [];
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to fetch timetable events"));
    return [];
  }
};

export const getStudentPeriodsCalendar = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/period/calendar/student-calendar`
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to fetch timetable events");
      return [];
    }
    return response.data.events || [];
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to fetch timetable events"));
    return [];
  }
};

export const updatePeriodById = async (periodId, periodData) => {
  try {
    const response = await axios.put(
      `${API_URL}/period/update-period/${periodId}`,
      periodData
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to update period");
      return false;
    }
    toast.success("Period updated successfully!");
    return response.data.period || true;
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to update period"));
    return false;
  }
};

export const deletePeriodById = async (periodId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/period/delete-period/${periodId}`
    );
    if (!response.data?.success) {
      toast.error(response.data?.message || "Failed to delete period");
      return false;
    }
    toast.success("Period deleted successfully!");
    return true;
  } catch (error) {
    toast.error(getErrorMessage(error, "Failed to delete period"));
    return false;
  }
};
