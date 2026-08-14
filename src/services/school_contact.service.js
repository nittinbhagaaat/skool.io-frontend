import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;

// PUBLIC: Submit website contact form message
export const submitPublicContact = async (schoolId, contactData) => {
  try {
    const response = await axios.post(`${API_URL}/school-contact/public/${schoolId}`, contactData);
    if (response.data.success) {
      toast.success(response.data.message || "Contact message sent successfully!");
      return true;
    }
  } catch (error) {
    console.error("Error submitting contact message:", error);
    toast.error(error.response?.data?.message || "Failed to send contact message");
    throw error;
  }
};

// ADMIN: Get all website contacts for school
export const getAllSchoolContacts = async () => {
  try {
    const response = await axios.get(`${API_URL}/school-contact`);
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    console.error("Error fetching website contacts:", error);
    toast.error(error.response?.data?.message || "Failed to fetch website contacts");
    return [];
  }
};

// ADMIN: Update contact status (New / Contacted / Resolved)
export const updateContactStatus = async (contactId, status) => {
  try {
    const response = await axios.patch(`${API_URL}/school-contact/${contactId}/status`, { status });
    if (response.data.success) {
      toast.success(response.data.message || "Contact status updated");
      return response.data.data;
    }
  } catch (error) {
    console.error("Error updating contact status:", error);
    toast.error(error.response?.data?.message || "Failed to update status");
    throw error;
  }
};

// ADMIN: Delete contact message
export const deleteContactById = async (contactId) => {
  try {
    const response = await axios.delete(`${API_URL}/school-contact/${contactId}`);
    if (response.data.success) {
      toast.success(response.data.message || "Contact deleted successfully");
      return true;
    }
  } catch (error) {
    console.error("Error deleting contact:", error);
    toast.error(error.response?.data?.message || "Failed to delete contact");
    throw error;
  }
};
