import axios from "axios";
import { toast } from "sonner";

const API_URL = import.meta.env.VITE_API_URL;

const handleServiceError = (error, fallbackMessage) => {
  const message = error?.response?.data?.message || fallbackMessage;
  toast.error(message);
  throw error;
};

// Teacher endpoints
export const getTeacherEligibleClassesAndSubjects = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/teacher/academics/quizzes/eligible-classes-subjects`
    );
    return response.data.data || [];
  } catch (error) {
    handleServiceError(error, "Failed to load eligible classes and subjects");
  }
};

export const createQuiz = async (quizData) => {
  try {
    const response = await axios.post(`${API_URL}/teacher/academics/quizzes`, quizData);
    toast.success(response?.data?.message || "Quiz created successfully!");
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to create quiz");
  }
};

export const getTeacherQuizzes = async (params = {}) => {
  try {
    const response = await axios.get(`${API_URL}/teacher/academics/quizzes`, { params });
    return response.data.data || [];
  } catch (error) {
    handleServiceError(error, "Failed to load quizzes");
  }
};

export const getTeacherQuizById = async (quizId) => {
  try {
    const response = await axios.get(`${API_URL}/teacher/academics/quizzes/${quizId}`);
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to load quiz details");
  }
};

export const updateQuiz = async (quizId, quizData) => {
  try {
    const response = await axios.patch(
      `${API_URL}/teacher/academics/quizzes/${quizId}`,
      quizData
    );
    toast.success(response?.data?.message || "Quiz updated successfully!");
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to update quiz");
  }
};

export const updateQuizMarksSettings = async (quizId, settings) => {
  try {
    const response = await axios.patch(
      `${API_URL}/teacher/academics/quizzes/${quizId}/marks-settings`,
      settings
    );
    toast.success(response?.data?.message || "Marks settings updated");
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to update marks settings");
  }
};

export const deleteQuiz = async (quizId) => {
  try {
    const response = await axios.delete(`${API_URL}/teacher/academics/quizzes/${quizId}`);
    toast.success(response?.data?.message || "Quiz deleted");
    return true;
  } catch (error) {
    handleServiceError(error, "Failed to delete quiz");
  }
};

export const getQuizSubmissions = async (quizId) => {
  try {
    const response = await axios.get(
      `${API_URL}/teacher/academics/quizzes/${quizId}/submissions`
    );
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to load quiz submissions");
  }
};

export const gradeQuizSubmission = async (quizId, submissionId, grades) => {
  try {
    const response = await axios.patch(
      `${API_URL}/teacher/academics/quizzes/${quizId}/submissions/${submissionId}/grade`,
      { grades }
    );
    toast.success(response?.data?.message || "Grades saved successfully!");
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to save grades");
  }
};

// Student endpoints
export const getStudentQuizzes = async () => {
  try {
    const response = await axios.get(`${API_URL}/quiz/student`);
    return response.data.data || [];
  } catch (error) {
    handleServiceError(error, "Failed to fetch quizzes");
  }
};

export const startOrResumeStudentQuiz = async (quizId) => {
  try {
    const response = await axios.post(`${API_URL}/quiz/student/${quizId}/start`);
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to start quiz");
  }
};

export const saveStudentQuizProgress = async (quizId, answers) => {
  try {
    const response = await axios.patch(
      `${API_URL}/quiz/student/${quizId}/progress`,
      { answers }
    );
    return response.data.data;
  } catch {
    // Silent autosave failure avoids disrupting active test-taking
    return null;
  }
};

export const submitStudentQuiz = async (
  quizId,
  answers,
  autoSubmitted = false
) => {
  try {
    const response = await axios.post(
      `${API_URL}/quiz/student/${quizId}/submit`,
      { answers, autoSubmitted }
    );
    toast.success(response?.data?.message || "Quiz submitted successfully!");
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to submit quiz");
  }
};

export const getStudentQuizResult = async (quizId) => {
  try {
    const response = await axios.get(
      `${API_URL}/quiz/student/${quizId}/result`
    );
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to fetch quiz result");
  }
};

// Student Classroom endpoints
export const getStudentClassroomSubjects = async () => {
  try {
    const response = await axios.get(`${API_URL}/classroom/student/subjects`);
    return response.data.data || { classInfo: null, subjects: [] };
  } catch (error) {
    handleServiceError(error, "Failed to load classroom subjects");
  }
};

export const getStudentSubjectClassroom = async (subjectId) => {
  try {
    const response = await axios.get(
      `${API_URL}/classroom/student/subjects/${subjectId}`
    );
    return response.data.data;
  } catch (error) {
    handleServiceError(error, "Failed to load subject classroom details");
  }
};
