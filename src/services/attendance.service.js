import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

export const fetchAttendanceForStudents = async (studentList) => {
  try {
    const attendancePromises = studentList.map((student) =>
      fetchStudentAttendance(student._id)
    );
    const results = await Promise.all(attendancePromises);
    const updatedAttendanceData = {};
    results.forEach(({ studentId, attendancePercentage }) => {
      if (attendancePercentage) {
        updatedAttendanceData[studentId] = attendancePercentage;
      }
    });
    return updatedAttendanceData;
  } catch (error) {
    console.error("Error fetching attendances:", error);
    toast.error(error.response?.data?.message || "Error fetching attendances.");
    throw error;
  }
};

export const fetchStudentAttendance = async (studentId) => {
  try {
    const response = await axios.get(`${API_URL}/attendance/${studentId}`);
    if (response.data.success) {
      const attendanceRecords = response.data.data || [];
      const totalClasses = attendanceRecords.length;
      if (totalClasses === 0) {
        return { studentId, attendancePercentage: "0.00" };
      }
      const presentCount = attendanceRecords.filter(
        (record) => record.status === "present"
      ).length;
      const halfDayCount = attendanceRecords.filter(
        (record) => record.status === "half_day"
      ).length;
      const attendancePercentage = (
        ((presentCount + halfDayCount * 0.5) / totalClasses) *
        100
      ).toFixed(2);

      return { studentId, attendancePercentage };
    }
  } catch (error) {
    console.error("Error fetching student attendance:", error);
    toast.error(error.response?.data?.message ||"Error fetching student attendance.");
    throw error;
  }
};

export const markAttendance = async (attendanceData) => {
  try {
    const response = await axios.post(
      `${API_URL}/attendance/mark-attendance`,
      attendanceData
    );
    return response.data;
  } catch (error) {
    console.error("Error marking attendance:", error);
    toast.error(error.response?.data?.message ||"Error marking attendance.");
    throw error;
  }
};

export const bulkMarkAttendance = async ({ classId, date, records }) => {
  try {
    const response = await axios.post(`${API_URL}/attendance/bulk-mark`, {
      classId,
      date,
      records,
    });
    return response.data;
  } catch (error) {
    console.error("Error bulk marking attendance:", error);
    toast.error(error.response?.data?.message || "Error saving attendance.");
    throw error;
  }
};

export const checkAttendance = async (classId, date) => {
  try {
    const response = await axios.get(
      `${API_URL}/attendance/check-attendance/${classId}`,
      date ? { params: { date } } : undefined
    );
    return response.data?.attendanceTaken;
  } catch (error) {
    console.error("Error checking attendance:", error);
    toast.error(error.response?.data?.message || "Error checking attendance.");
    throw error;
  }
};

export const getAttendanceForStudent = async (studentId) => {
  try {
    const response = await axios.get(`${API_URL}/attendance/${studentId}`);
    console.log(response);
    return response.data;
  } catch (error) {
    console.error("Error fetching attendance for student:", error);
    return toast.error(error.response?.data?.message ||"Error fetching student attendance.");
  }
};

export const getStudentOwnAttendance = async () => {
  try {
    const response = await axios.get(`${API_URL}/attendance`);
    console.log(response);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching attendance for student:", error);
    return toast.error(error.response?.data?.message ||"Error fetching attendance.");
  }
};

// Get attendance by class and date
export const getAttendanceByClassAndDate = async (classId, date) => {
  try {
    const response = await axios.get(
      `${API_URL}/attendance/get-by-class-date`,
      {
        params: { classId, date },
      }
    );
    return {
      data: response.data?.data || [],
      approvedLeaves: response.data?.approvedLeaves || [],
    };
  } catch (error) {
    console.error("Error fetching attendance by class and date:", error);
    toast.error(
      error.response?.data?.message || "Error fetching attendance records."
    );
    throw error;
  }
};

// Update single attendance record
export const updateAttendance = async (attendanceId, status) => {
  try {
    const response = await axios.put(
      `${API_URL}/attendance/update/${attendanceId}`,
      { status }
    );
    toast.success("Attendance updated successfully");
    return response.data.data;
  } catch (error) {
    console.error("Error updating attendance:", error);
    toast.error(
      error.response?.data?.message || "Error updating attendance."
    );
    throw error;
  }
};

// Bulk update attendance
export const bulkUpdateAttendance = async (attendanceUpdates) => {
  try {
    const response = await axios.put(
      `${API_URL}/attendance/bulk-update`,
      { attendanceUpdates }
    );
    toast.success("Attendance records updated successfully");
    return response.data.data;
  } catch (error) {
    console.error("Error bulk updating attendance:", error);
    toast.error(
      error.response?.data?.message || "Error updating attendance records."
    );
    throw error;
  }
};

// Teacher attendance & RFID endpoints
export const getTeacherOwnAttendance = async () => {
  try {
    const response = await axios.get(`${API_URL}/teacher-attendance/my-attendance`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching teacher own attendance:", error);
    toast.error(error.response?.data?.message || "Error fetching your attendance.");
    throw error;
  }
};

export const scanTeacherRfidCard = async ({ rfidCardId, deviceId = "ADMIN-KIOSK" }) => {
  try {
    const response = await axios.post(`${API_URL}/teacher-attendance/rfid/scan`, {
      rfidCardId,
      deviceId,
    });
    return response.data;
  } catch (error) {
    console.error("Error scanning RFID card:", error);
    toast.error(error.response?.data?.message || "RFID scan failed.");
    throw error;
  }
};

export const assignTeacherRfidCard = async ({ teacherId, rfidCardId }) => {
  try {
    const response = await axios.post(`${API_URL}/teacher-attendance/rfid/assign`, {
      teacherId,
      rfidCardId,
    });
    toast.success(response.data?.message || "RFID card updated");
    return response.data.data;
  } catch (error) {
    console.error("Error assigning RFID card:", error);
    toast.error(error.response?.data?.message || "Failed to update RFID card.");
    throw error;
  }
};

export const getTeacherRfidConfig = async () => {
  try {
    const response = await axios.get(`${API_URL}/teacher-attendance/rfid/config`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching RFID configuration:", error);
    toast.error(error.response?.data?.message || "Failed to load RFID configuration.");
    throw error;
  }
};

export const rotateTeacherRfidKey = async () => {
  try {
    const response = await axios.post(`${API_URL}/teacher-attendance/rfid/rotate-key`);
    toast.success(response.data?.message || "RFID API key rotated");
    return response.data.data;
  } catch (error) {
    console.error("Error rotating RFID key:", error);
    toast.error(error.response?.data?.message || "Failed to rotate RFID key.");
    throw error;
  }
};

export const getTeacherAttendanceByDate = async (date) => {
  try {
    const response = await axios.get(`${API_URL}/teacher-attendance/by-date`, {
      params: date ? { date } : undefined,
    });
    return response.data.data;
  } catch (error) {
    console.error("Error fetching teacher attendance by date:", error);
    toast.error(error.response?.data?.message || "Error fetching teacher attendance.");
    throw error;
  }
};

export const bulkMarkTeacherAttendance = async ({ date, records }) => {
  try {
    const response = await axios.post(`${API_URL}/teacher-attendance/bulk-mark`, {
      date,
      records,
    });
    return response.data;
  } catch (error) {
    console.error("Error bulk marking teacher attendance:", error);
    toast.error(error.response?.data?.message || "Error saving teacher attendance.");
    throw error;
  }
};

export const getAttendanceForTeacher = async (teacherId) => {
  try {
    const response = await axios.get(`${API_URL}/teacher-attendance/${teacherId}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching teacher attendance:", error);
    toast.error(error.response?.data?.message || "Error fetching teacher attendance.");
    throw error;
  }
};
