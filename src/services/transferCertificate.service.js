import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// CREATE Transfer Certificate
export const createTransferCertificate = async (certificateData) => {
  try {
    console.log(API_URL);
    const response = await axios.post(
      `${API_URL}/certificate/transfer/create-certificate`,
      certificateData
    );
    if (response.data.success) {
      console.log(
        "Transfer certificate created successfully:",
        response.data.data
      );
      toast.success(response.data.message || "Transfer certificate created successfully!");
      return true;
    } else {
      toast.error(
        response.data.message || "Failed to create transfer certificate."
      );
      return false;
    }
  } catch (error) {
    console.error("Error creating transfer certificate:", error);
    toast.error(error?.response.data.message || "Failed to create transfer certificate.");
    throw error;
  }
};

// UPDATE Transfer Certificate by ID
export const updateTransferCertificateById = async (
  certificateId,
  certificateData
) => {
  try {
    const response = await axios.patch(
      `${API_URL}/certificate/transfer/update-certificate/${certificateId}`,
      certificateData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Transfer certificate updated successfully!");
      return true;
    } else {
      toast.error(
        response.data.message || "Failed to update transfer certificate."
      );
      return false;
    }
  } catch (error) {
    toast.error(error?.response.data.message || "Failed to update transfer certificate.");
    throw error;
  }
};

// DELETE Transfer Certificate by ID
export const deleteTransferCertificateById = async (certificateId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/certificate/transfer/delete-certificate/${certificateId}`
    );
    if (response.data.success) {
      toast.success(
        response.data.message || "Transfer certificate deleted successfully!"
      );
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete transfer certificate.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response.data.message || "Failed to delete transfer certificate.");
    console.error("Error deleting transfer certificate:", error);
    throw error;
  }
};

// GET All Transfer Certificates
export const getAllTransferCertificates = async () => {
  try {
    const response = await axios.get(`${API_URL}/certificate/transfer`);
    console.log(response);
    if (response.data.success) {
      console.log(response.data.data);
      return response.data.data;
    } else {
      toast.error(
        response.data.message || "Failed to fetch transfer certificates."
      );
      return [];
    }
  } catch (error) {
    console.error("Error fetching all transfer certificates:", error);
    toast.error(error?.response.data.message || "Failed to fetch transfer certificates.");
    throw error;
  }
};

// Generate Transfer Certificate by ID (Download)
export const generateTransferCertificateById = async (certificateId) => {
  try {
    const response = await axios.get(
      `${API_URL}/certificate/transfer/generate-certificate/${certificateId}`,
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
    a.download = `transfer_certificate_${certificateId}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Cleanup
    URL.revokeObjectURL(url);

    toast.success(response.data.message || "Transfer certificate downloaded successfully!");
  } catch (error) {
    console.error("Error generating PDF:", error);
    toast.error(error?.response.data.message || "Failed to generate transfer certificate PDF.");
  }
};

// Print Transfer Certificate by ID
export const printTransferCertificateById = async (certificateId) => {
  try {
    console.log("PRINTING TRANSFER CERTIFICATE");
    const response = await axios.get(
      `${API_URL}/certificate/transfer/generate-certificate/${certificateId}`,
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
    if (printWindow) {
      printWindow.addEventListener("load", () => {
        printWindow.print();
      });
      toast.success(response.data.message || "Opening print dialog...");
    } else {
      toast.error(response.data.message || "Please allow pop-ups to print the certificate.");
    }

    // Cleanup after some delay to allow print dialog to open
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  } catch (error) {
    console.error("Error printing PDF:", error);
    toast.error(error.response.data.message || "Failed to print transfer certificate.");
  }
};
