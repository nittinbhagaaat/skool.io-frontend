export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const UPLOAD_DIR = import.meta.env.VITE_UPLOAD_DIR || "/uploads";
export const SCHOOL_PATH = `${import.meta.env.VITE_BACKEND_URL}/schools`;
export const STUDENT_PATH = `${import.meta.env.VITE_BACKEND_URL}/students`;
export const TEACHER_PATH = `${import.meta.env.VITE_BACKEND_URL}/teachers`;
