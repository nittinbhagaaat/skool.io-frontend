import axios from "axios";
import { API_URL } from "../utils/constants";

export const submitQuery = async (queryData) => {
  try {
    const response = await axios.post(`${API_URL}/query/contact`, queryData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
