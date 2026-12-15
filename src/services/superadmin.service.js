import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

class SuperAdminService {
  async login(username, password) {
    const response = await axios.post(`${API_URL}/superadmin/login`, {
      username,
      password,
    });
    if (response.data.success) {
      localStorage.setItem("token", response.data.data.token || response.headers["authorization"]);
      localStorage.setItem("user", JSON.stringify(response.data.data));
    }
    return response.data;
  }

  async getAnalytics() {
    const response = await axios.get(`${API_URL}/superadmin/analytics`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data;
  }

  async getAllSchools() {
    const response = await axios.get(`${API_URL}/superadmin/schools`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data;
  }

  async getSchoolDetails(schoolId) {
    const response = await axios.get(`${API_URL}/superadmin/schools/${schoolId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data;
  }

  async createSchool(data) {
    const response = await axios.post(`${API_URL}/superadmin/schools`, data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    return response.data;
  }

  async toggleSchoolStatus(schoolId) {
    const response = await axios.patch(
      `${API_URL}/superadmin/schools/${schoolId}/status`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data;
  }

  async toggleSchoolPaymentStatus(schoolId) {
    const response = await axios.patch(
      `${API_URL}/superadmin/schools/${schoolId}/payment-status`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data;
  }

  async updateSchool(schoolId, data) {
    const response = await axios.put(
      `${API_URL}/superadmin/schools/${schoolId}`,
      data,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data;
  }

  async deleteSchool(schoolId) {
    const response = await axios.delete(
      `${API_URL}/superadmin/schools/${schoolId}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    return response.data;
  }
}

export default new SuperAdminService();
