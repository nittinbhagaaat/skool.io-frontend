import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;

// CREATE Enquiry
export const createEnquiry = async (enquiryData) => {
  try {
    const response = await axios.post(`${API_URL}/enquiry/create`, enquiryData);
    if (response.data.success) {
      toast.success("Enquiry added successfully!");
      return true;
    } else {
      toast.error("Failed to add enquiry.", {
        description:
          response.data.message ||
          "An error occurred while adding the enquiry.",
      });
      return false;
    }
  } catch (error) {
    console.error("Error adding enquiry:", error);
    toast.error(error?.response?.data?.message || "Error adding enquiry.");
    throw error;
  }
};

// UPDATE Enquiry by id
export const updateEnquiryById = async (id, enquiryData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/enquiry/update/${id}`,
      enquiryData
    );
    if (response.data.success) {
      toast.success("Enquiry updated successfully!");
      return true;
    } else {
      toast.error("Failed to update enquiry.", {
        description:
          response.data.message ||
          "An error occurred while updating the enquiry.",
      });
      return false;
    }
  } catch (error) {
    toast.error("Error updating enquiry.", {
      description: "An error occurred while updating the enquiry.",
    });
    throw error;
  }
};

// DELETE Enquiry by id
export const deleteEnquiryById = async (enquiryId) => {
  try {
    const response = await axios.delete(`${API_URL}/enquiry/delete/${enquiryId}`);
    if (response.data.success) {
      toast.success("Enquiry deleted successfully!");
      return true;
    } else {
      toast.error("Failed to delete enquiry.");
      return false;
    }
  } catch (error) {
    toast.error(error?.response?.data?.message || "Error deleting enquiry.");
    console.error("Error deleting enquiry:", error);
    throw error;
  }
};

// GET ALL Enquiries
export const getAllEnquiries = async () => {
  try {
    const response = await axios.get(`${API_URL}/enquiry`);
    if (response.data.success) {
      return response.data.data;
    } else {
      toast.error("Failed to fetch enquiries.", {
        description:
          response.data.message || "An error occurred while fetching enquiries.",
      });
      return [];
    }
  } catch (error) {
    console.error("Error fetching enquiries:", error);
    toast.error(error?.response?.data?.message || "Error fetching enquiries.");
    throw error;
  }
};
