import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

export async function createPeriod(periodData) {
  try {
    const response = await axios.post(
      `${API_URL}/period/create-period`,
      periodData
    );
    console.log("Upload response:", response.data);
    if (response.data?.success) {
      toast.success(response.data.message || "Class periods created successfully!");
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to upload class periods");
    throw error;
  }
}

export async function updatePeriodById(periodId, periodData) {
  try {
    const response = await axios.patch(
      `${API_URL}/period/update-period/${periodId}`,
      periodData
    );
    console.log("Upload response:", response.data);
    if (response.data?.success) {
      toast.success(response.data.message || "Period updated successfully.");
      return true;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to upload class periods");
    throw error;
  }
}

export async function deletePeriodById(periodId) {
  try {
    const response = await axios.delete(
      `${API_URL}/period/delete-period/${periodId}`
    );
    console.log("Upload response:", response.data);
    if (response.data?.success) {
      toast.success(response.data.message || "Period deleted successfully!");
      return true;
    }
  } catch (error) {
    toast.error(error.response.data.message || "Failed to delete period");
    throw error;
  }
}

export async function getPeriodsByClass(classId) {
  try {
    const response = await axios.get(`${API_URL}/period/${classId}`);
    if (response.data?.success) {
      console.log(response.data.data)
      return response.data.data;
    }
    return response.data.data;
  } catch (error) {
    toast.error(error.response.data.message || "Failed to retrieve class periods");
    throw error;
  }
}

export async function getPeriodsCalendar(classId) {
  try {
    const response = await axios.get(`${API_URL}/period/calendar/${classId}`);
    console.log(response);
    if (response.data?.success) {
      console.log(response.data)
      return response.data.data;
    }
    return response.data.data;
  } catch (error) {
    toast.error(error.response.data.message || "Failed to retrieve class periods");
    throw error;
  }
}

export async function getStudentPeriodsCalendar() {
  try {
    const response = await axios.get(`${API_URL}/period/calendar/student-calendar`);
    console.log(response);
    if (response.data?.success) {
      console.log(response.data)
      return response.data.data;
    }
    return response.data.data;
  } catch (error) {
    toast.error(error.response.data.message || "Failed to retrieve class periods");
    throw error;
  }
}


