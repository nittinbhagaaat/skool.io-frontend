import { API_URL } from "@/utils/constants";
import axios from "axios";
import { toast } from "sonner";

async function blobToObject(blob) {
  const text = await blob.text();
  return JSON.parse(text);
}

// Download student report by class
export const downloadStudentReport = async (classId) => {
  try {
    const response = await axios.get(`${API_URL}/report/students/${classId}`, {
      responseType: "blob",
    });

    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Get filename from response headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = "student_report.xlsx";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error downloading student report:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download student report");
    throw error;
  }
};

// Download teacher report
export const downloadTeacherReport = async () => {
  try {
    const response = await axios.get(`${API_URL}/report/teachers`, {
      responseType: "blob", // Important for file download
    });

    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Get filename from response headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = "teacher_report.xlsx";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error downloading teacher report:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download teacher report");
    throw error;
  }
};

// Download accounts/fees report
export const downloadAccountsReport = async () => {
  try {
    const response = await axios.get(`${API_URL}/report/accounts`, {
      responseType: "blob", // Important for file download
    });

    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Get filename from response headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = "accounts_report.xlsx";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error downloading accounts report:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download accounts report");
    throw error;
  }
};

// Download fees report
export const downloadFeesReport = async () => {
  try {
    const response = await axios.get(`${API_URL}/report/fees`, {
      responseType: "blob", // Important for file download
    });

    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Get filename from response headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = "fees_report.xlsx";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error downloading fees report:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download fees report");
    throw error;
  }
};

// Download payroll report
export const downloadPayrollsReport = async () => {
  try {
    const response = await axios.get(`${API_URL}/report/payrolls`, {
      responseType: "blob", // Important for file download
    });

    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Get filename from response headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = "payroll_report.xlsx";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error downloading payroll report:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download payroll report");
    throw error;
  }
};

// Download transport report
export const downloadTransportsReport = async () => {
  try {
    const response = await axios.get(`${API_URL}/report/transports`, {
      responseType: "blob", // Important for file download
    });

    // Create blob link to download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;

    // Get filename from response headers or use default
    const contentDisposition = response.headers["content-disposition"];
    let filename = "transport_report.xlsx";

    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch[1]) {
        filename = filenameMatch[1];
      }
    }

    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return { success: true };
  } catch (error) {
    console.error("Error downloading transport report:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download transport report");
    throw error;
  }
};

// Download Class Attendance Report
export const downloadClassAttendanceReport = async (
  classId,
  startDate,
  endDate
) => {
  try {
    const response = await axios.get(
      `${API_URL}/report/attendance/class/${classId}`,
      {
        params: { startDate, endDate },
        responseType: "blob",
      }
    );

    // Create download link
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Class_Attendance_${Date.now()}.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();

    return { success: true };
  } catch (error) {
    console.error("Error downloading class attendance:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download attendance report");
    throw error;
  }
};

// Download Student Attendance Report
export const downloadStudentAttendanceReport = async (
  studentId,
  startDate,
  endDate
) => {
  try {
    const response = await axios.get(
      `${API_URL}/report/attendance/student/${studentId}`,
      {
        params: { startDate, endDate },
        responseType: "blob",
      }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Student_Attendance_${Date.now()}.xlsx`);
    document.body.appendChild(link);
    link.click();
    link.remove();

    return { success: true };
  } catch (error) {
    console.error("Error downloading student attendance:", error);
    const obj = await blobToObject(error.response.data);
    toast.error(obj.message || "Failed to download student attendance report");
    throw error;
  }
};
