import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Bonafide Certificate
export const createBonafideCertificate = async (certificateData) => {
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/certificate/bonafide/create-certificate`,
      certificateData
    );
    if (response.data.success) {
      console.log(
        "Bonafide certificate created successfully:",
        response.data.data
      );
      toast.success("Bonafide certificate created successfully!");
      return true;
    } else {
      toast.error(
        response.data.message || "Failed to create bonafide certificate."
      );
      return false;
    }
  } catch (error) {
    console.error("Error creating bonafide certificate:", error);
    toast.error(error.response?.data?.message || "Error creating bonafide certificate.");
    throw error;
  }
};

// UPDATE Bonafide Certificate by ID
export const updateBonafideCertificateById = async (
  certificateId,
  certificateData
) => {
  try {
    const response = await axios.patch(
      `${API_URL}/certificate/bonafide/update-certificate/${certificateId}`,
      certificateData
    );
    if (response.data.success) {
      toast.success("Bonafide certificate updated successfully!");
      return true;
    } else {
      toast.error(
        response.data.message || "Failed to update bonafide certificate."
      );
      return false;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Error updating bonafide certificate.");
    throw error;
  }
};

// DELETE Bonafide Certificate by ID
export const deleteBonafideCertificateById = async (certificateId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/certificate/bonafide/delete-certificate/${certificateId}`
    );
    if (response.data.success) {
      toast.success(
        response.data.message || "Bonafide certificate deleted successfully!"
      );
      return true;
    } else {
      toast.error("Failed to delete bonafide certificate.");
      return false;
    }
  } catch (error) {
    toast.error(error.response?.data?.message || "Error deleting bonafide certificate.");
    console.error("Error deleting bonafide certificate:", error);
    throw error;
  }
};

// GET All Bonafide Certificates
export const getAllBonafideCertificates = async () => {
  try {
    const response = await axios.get(`${API_URL}/certificate/bonafide`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(
        response.data.message || "Failed to fetch bonafide certificates."
      );
      return [];
    }
  } catch (error) {
    console.error("Error fetching all bonafide certificates:", error);
    toast.error(error.response?.data?.message || "Error fetching bonafide certificates.");
    throw error;
  }
};

// Generate Bonafide Certificate by ID
export const generateBonafideCertificateById = async (certificateId) => {
  try {
    const response = await axios.get(
      `${API_URL}/certificate/bonafide/generate-certificate/${certificateId}`,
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
    a.download =`dob_certificate_${certificateId}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Cleanup
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Error generating PDF:", error);
    toast.error(error.response?.data?.message || "Failed to generate Bonafide Certificate")
  }
};

// Print Bonafide Certificate by ID
export const printBonafideCertificateById = async (certificateId) => {
  try {
    const response = await axios.get(
      `${API_URL}/certificate/bonafide/generate-certificate/${certificateId}`,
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
    toast.error(error.response?.data?.message || "Failed to print Bonafide Certificate")
  }
};
