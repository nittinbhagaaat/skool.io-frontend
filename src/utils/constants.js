export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const SCHOOL_PATH = `${import.meta.env.VITE_BACKEND_URL}/schools`;
export const STUDENT_PATH = `${import.meta.env.VITE_BACKEND_URL}/students`;
export const TEACHER_PATH = `${import.meta.env.VITE_BACKEND_URL}/teachers`;

export const getImageUrl = (imagePath, basePath) => {
  if (!imagePath) return "";
  return imagePath.startsWith("http") ? imagePath : `${basePath}/${imagePath}`;
};
