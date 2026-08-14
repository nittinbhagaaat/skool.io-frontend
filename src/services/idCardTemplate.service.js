import axios from "axios";
import { toast } from "sonner";
import { API_URL } from "@/utils/constants";

export const getTemplates = async () => {
  try {
    const response = await axios.get(`${API_URL}/ids/templates`);
    if (response.data.success) {
      return response.data.data || [];
    } else {
      toast.error(response.data.message || "Failed to fetch ID card templates");
      return [];
    }
  } catch (error) {
    console.error("Error fetching templates:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch templates");
    return [];
  }
};

export const createTemplate = async (templateData) => {
  try {
    const response = await axios.post(`${API_URL}/ids/templates/create`, templateData);
    if (response.data.success) {
      toast.success(response.data.message || "Template created successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to create template");
      return null;
    }
  } catch (error) {
    console.error("Error creating template:", error);
    toast.error(error?.response?.data?.message || "Failed to create template");
    return null;
  }
};

export const updateTemplateById = async (templateId, templateData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/ids/templates/update/${templateId}`,
      templateData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Template updated successfully!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to update template");
      return null;
    }
  } catch (error) {
    console.error("Error updating template:", error);
    toast.error(error?.response?.data?.message || "Failed to update template");
    return null;
  }
};

export const deleteTemplateById = async (templateId) => {
  try {
    const response = await axios.delete(`${API_URL}/ids/templates/delete/${templateId}`);
    if (response.data.success) {
      toast.success(response.data.message || "Template deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete template");
      return false;
    }
  } catch (error) {
    console.error("Error deleting template:", error);
    toast.error(error?.response?.data?.message || "Failed to delete template");
    return false;
  }
};

export const setActiveTemplateById = async (templateId) => {
  try {
    const response = await axios.patch(`${API_URL}/ids/templates/set-active/${templateId}`);
    if (response.data.success) {
      toast.success(response.data.message || "Active template set!");
      return response.data.data;
    } else {
      toast.error(response.data.message || "Failed to set active template");
      return null;
    }
  } catch (error) {
    console.error("Error setting active template:", error);
    toast.error(error?.response?.data?.message || "Failed to set active template");
    return null;
  }
};
