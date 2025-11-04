import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE DOB Certificate
export const createDobCertificate = async (certificateData) => {
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/certificate/dob/create-certificate`,
      certificateData
    );
    if (response.data.success) {
      console.log("DOB certificate created successfully:", response.data.data);
      toast.success("DOB certificate created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create DOB certificate.");
      return false;
    }
  } catch (error) {
    console.error("Error creating DOB certificate:", error);
    toast.error("Error creating DOB certificate.");
    throw error;
  }
};

// UPDATE DOB Certificate by ID
export const updateDobCertificateById = async (
  certificateId,
  certificateData
) => {
  try {
    const response = await axios.patch(
      `${API_URL}/certificate/dob/update-certificate/${certificateId}`,
      certificateData
    );
    if (response.data.success) {
      toast.success("DOB certificate updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update DOB certificate.");
      return false;
    }
  } catch (error) {
    toast.error("Error updating DOB certificate.");
    throw error;
  }
};

// DELETE DOB Certificate by ID
export const deleteDobCertificateById = async (certificateId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/certificate/dob/delete-certificate/${certificateId}`
    );
    if (response.data.success) {
      toast.success(
        response.data.message || "DOB certificate deleted successfully!"
      );
      return true;
    } else {
      toast.error("Failed to delete DOB certificate.");
      return false;
    }
  } catch (error) {
    toast.error("Error deleting DOB certificate.");
    console.error("Error deleting DOB certificate:", error);
    throw error;
  }
};

// GET All DOB Certificates
export const getAllDobCertificates = async () => {
  try {
    const response = await axios.get(`${API_URL}/certificate/dob`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch DOB certificates.");
      return [];
    }
  } catch (error) {
    console.error("Error fetching all DOB certificates:", error);
    toast.error("Error fetching DOB certificates.");
    throw error;
  }
};

// GET DOB Certificate by ID
export const getDobCertificateById = async (certificateId) => {
  try {
    const response = await axios.get(
      `${API_URL}/certificate/dob/${certificateId}`
    );
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to fetch DOB certificate.");
      return null;
    }
  } catch (error) {
    console.error("Error fetching DOB certificate:", error);
    toast.error("Error fetching DOB certificate.");
    throw error;
  }
};

// Generate DOB Certificate by ID
export const generateDobCertificateById = async (certificateId) => {
  try {
    const response = await axios.get(
      `${API_URL}/certificate/dob/generate-certificate/${certificateId}`,
      {
        responseType: "blob",
      }
    );
    console.log(response);

    // Create a Blob from the PDF stream
    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    // --- Download PDF ---
    const a = document.createElement("a");
    a.href = url;
    a.download = "dob_certificate.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Cleanup
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error generating PDF:", error);
  }
};

// Print DOB Certificate by ID
export const printDobCertificateById = async (certificateId) => {
  try {
    const response = await axios.get(
      `${API_URL}/certificate/dob/generate-certificate/${certificateId}`,
      {
        responseType: "blob",
      }
    );
    console.log(response);

    // Create a Blob from the PDF stream
    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    // --- Print PDF ---
    const printWindow = window.open(url);
    printWindow?.print();

    // Cleanup
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error generating PDF:", error);
  }
};
