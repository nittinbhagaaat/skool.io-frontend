import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;

// Get logged-in admin's school page details
export const getMySchoolPage = async () => {
  try {
    const response = await axios.get(`${API_URL}/school-page/my-page`);
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    console.error("Error fetching my school page:", error);
    toast.error(error.response?.data?.message || "Failed to load school page settings");
    throw error;
  }
};

// Check if custom URL slug is available
export const checkSlugAvailability = async (slug) => {
  try {
    const response = await axios.get(`${API_URL}/school-page/check-slug/${encodeURIComponent(slug)}`);
    return response.data;
  } catch (error) {
    console.error("Error checking slug:", error);
    return { success: false, isAvailable: false, message: error.response?.data?.message || "Error checking slug" };
  }
};

// Update/Save school page config
export const updateMySchoolPage = async (pageData, showToast = true) => {
  try {
    const response = await axios.put(`${API_URL}/school-page/my-page`, pageData);
    if (response.data.success) {
      if (showToast) {
        toast.success(response.data.message || "Saved successfully!");
      }
      return response.data.data;
    }
  } catch (error) {
    console.error("Error updating school page:", error);
    toast.error(error.response?.data?.message || "Failed to save school page");
    throw error;
  }
};

// Toggle private/public page status
export const toggleSchoolPageStatus = async (isPublic) => {
  try {
    const response = await axios.patch(`${API_URL}/school-page/toggle-status`, { isPublic });
    if (response.data.success) {
      toast.success(response.data.message);
      return response.data.data;
    }
  } catch (error) {
    console.error("Error toggling status:", error);
    toast.error(error.response?.data?.message || "Failed to update page status");
    throw error;
  }
};

// Public: Get school profile page by slug
export const getPublicSchoolPage = async (slug, isPreview = false) => {
  try {
    const url = `${API_URL}/school-page/public/${encodeURIComponent(slug)}${isPreview ? "?preview=true" : ""}`;
    const token = localStorage.getItem("token");
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    const response = await axios.get(url, { headers });
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    console.error("Error fetching public school page:", error);
    throw error;
  }
};

// Public: Submit enquiry form on public school profile page
export const submitPublicEnquiry = async (schoolId, enquiryData) => {
  try {
    const response = await axios.post(`${API_URL}/school-page/public-enquiry/${schoolId}`, enquiryData);
    if (response.data.success) {
      toast.success(response.data.message || "Enquiry submitted successfully!");
      return true;
    }
  } catch (error) {
    console.error("Error submitting public enquiry:", error);
    toast.error(error.response?.data?.message || "Failed to submit enquiry");
    throw error;
  }
};

// Public: Submit contact us message
export const submitPublicContact = async (schoolId, contactData) => {
  try {
    const response = await axios.post(`${API_URL}/school-page/public-contact/${schoolId}`, contactData);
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

// Admin: Get all contact messages
export const getSchoolContacts = async () => {
  try {
    const response = await axios.get(`${API_URL}/school-page/contacts`);
    if (response.data.success) {
      return response.data.data;
    }
  } catch (error) {
    console.error("Error fetching contact messages:", error);
    toast.error(error.response?.data?.message || "Failed to fetch contact messages");
    return [];
  }
};

