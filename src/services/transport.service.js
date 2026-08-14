import axios from "axios";
import { toast } from "sonner";
const API_URL = import.meta.env.VITE_API_URL;

// ==================== VEHICLE SERVICES ====================

export const getAllVehicles = async () => {
  try {
    const response = await axios.get(`${API_URL}/transport/vehicles`);
    if (response.data.success) {
      return response.data.data || [];
    } else {
      toast.error(response.data.message || "Failed to fetch vehicles.");
      return [];
    }
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch vehicles.");
    throw error;
  }
};

export const createVehicle = async (vehicleData) => {
  try {
    const response = await axios.post(
      `${API_URL}/transport/create-vehicle`,
      vehicleData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Vehicle created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create vehicle.");
      return false;
    }
  } catch (error) {
    console.error("Error creating vehicle:", error);
    toast.error(error?.response?.data?.message || "Failed to create vehicle.");
    throw error;
  }
};

export const updateVehicleById = async (vehicleId, vehicleData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/transport/update-vehicle/${vehicleId}`,
      vehicleData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Vehicle updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update vehicle.");
      return false;
    }
  } catch (error) {
    console.error("Error updating vehicle:", error);
    toast.error(error?.response?.data?.message || "Failed to update vehicle.");
    throw error;
  }
};

export const deleteVehicleById = async (vehicleId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/transport/delete-vehicle/${vehicleId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Vehicle deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete vehicle.");
      return false;
    }
  } catch (error) {
    console.error("Error deleting vehicle:", error);
    toast.error(error?.response?.data?.message || "Failed to delete vehicle.");
    throw error;
  }
};

// ==================== ROUTE SERVICES ====================

export const createTransport = async (transportData) => {
  try {
    const response = await axios.post(
      `${API_URL}/transport/create-transport`,
      transportData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Transport route created successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to create transport route.");
      return false;
    }
  } catch (error) {
    console.error("Error creating transport route:", error);
    toast.error(error?.response?.data?.message || "Failed to create transport route.");
    throw error;
  }
};

export const updateTransportById = async (transportId, transportData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/transport/update-transport/${transportId}`,
      transportData
    );
    if (response.data.success) {
      toast.success(response.data.message || "Transport route updated successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to update transport route.");
      return false;
    }
  } catch (error) {
    console.error("Error updating transport route:", error);
    toast.error(error?.response?.data?.message || "Failed to update transport route.");
    throw error;
  }
};

export const deleteTransportById = async (transportId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/transport/delete-transport/${transportId}`
    );
    if (response.data.success) {
      toast.success(response.data.message || "Transport route deleted successfully!");
      return true;
    } else {
      toast.error(response.data.message || "Failed to delete transport route.");
      return false;
    }
  } catch (error) {
    console.error("Error deleting transport route:", error);
    toast.error(error?.response?.data?.message || "Failed to delete transport route.");
    throw error;
  }
};

export const getAllTransports = async () => {
  try {
    const response = await axios.get(`${API_URL}/transport`);
    if (response.data.success) {
      return response.data.data || [];
    } else {
      toast.error(response.data.message || "Failed to fetch transport routes.");
      return [];
    }
  } catch (error) {
    console.error("Error fetching transport routes:", error);
    toast.error(error?.response?.data?.message || "Failed to fetch transport routes.");
    throw error;
  }
};
