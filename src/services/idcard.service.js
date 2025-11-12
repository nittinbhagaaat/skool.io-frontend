import { API_URL } from "@/utils/constants";
import axios from "axios";
import FileSaver from "file-saver";

export const downloadBulkIDCards = async (type, classId) => {
  try {
    const response = await axios.get(`${API_URL}/ids?type=${type}&classId=${classId}`, {
      responseType: "blob",
    });

    const blob = new Blob([response.data], { type: "application/zip" });
    FileSaver.saveAs(blob, `${type}_idcards.zip`);
  } catch (error) {
    console.error(error);
    alert("Failed to download ID cards");
  }
};
