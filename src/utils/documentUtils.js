// documentUtils.js
// Utility functions for viewing and downloading documents

import { toast } from "sonner";

/**
 * Document type configurations
 * Maps document types to their respective upload paths on the server
 */
const DOCUMENT_PATHS = {
  student: '/students',
  teacher: '/teachers',
  school: '/schools',
};

/**
 * Get the full URL for a document
 * @param {string} type - Document type (student, teacher, school)
 * @param {string} filePath - File path/name
 * @returns {string} Full document URL
 */
export const getDocumentUrl = (type, filePath) => {
  const baseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
  const documentPath = DOCUMENT_PATHS[type.toLowerCase()];
  
  if (!documentPath) {
    console.error(`Invalid document type: ${type}`);
    return null;
  }
  
  if (!filePath) {
    console.error('File path is required');
    return null;
  }
  
  return `${baseUrl}${documentPath}/${filePath}`;
};

/**
 * View document in a new tab
 * @param {string} type - Document type (student, teacher, school)
 * @param {string} filePath - File path/name
 * @param {string} documentName - Optional document name for title
 */
export const viewDocument = (type, filePath, documentName = '') => {
  try {
    const url = getDocumentUrl(type, filePath);
    console.log(url)
    
    if (!url) {
      throw new Error('Unable to generate document URL');
    }
    
    // Open in new tab
    const newWindow = window.open(url, '_blank');
    
    if (!newWindow) {
      throw new Error('Pop-up blocked. Please allow pop-ups for this site.');
    }
    
    // Set window title if document name is provided
    if (documentName && newWindow) {
      newWindow.document.title = documentName;
    }
    
    return true;
  } catch (error) {
    console.error('Error viewing document:', error);
    toast.error(`Failed to view document: ${error.message}`);
    return false;
  }
};

/**
 * Download document
 * @param {string} type - Document type (student, teacher, school)
 * @param {string} filePath - File path/name
 * @param {string} downloadName - Optional custom download name
 */
export const downloadDocument = async (type, filePath, downloadName = '') => {
  try {
    const url = getDocumentUrl(type, filePath);
    
    if (!url) {
      throw new Error('Unable to generate document URL');
    }
    
    // Fetch the document
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch document: ${response.statusText}`);
    }
    
    // Get the blob
    const blob = await response.blob();
    
    // Extract file extension from original file path
    const fileExtension = filePath.split('.').pop();
    
    // Create download name
    const fileName = downloadName 
      ? `${downloadName}.${fileExtension}` 
      : filePath.split('/').pop();
    
    // Create a temporary download link
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
    
    return true;
  } catch (error) {
    console.error('Error downloading document:', error);
    toast.error(`Failed to download document: ${error.message}`);
    return false;
  }
};

/**
 * View or download document with user choice
 * @param {string} type - Document type (student, teacher, school)
 * @param {string} filePath - File path/name
 * @param {string} documentName - Optional document name
 * @param {string} action - 'view' or 'download'
 */
export const handleDocument = async (type, filePath, documentName = '', action = 'view') => {
  if (action === 'view') {
    return viewDocument(type, filePath, documentName);
  } else if (action === 'download') {
    return await downloadDocument(type, filePath, documentName);
  } else {
    console.error(`Invalid action: ${action}. Use 'view' or 'download'`);
    return false;
  }
};

/**
 * Get file extension from file path
 * @param {string} filePath - File path/name
 * @returns {string} File extension
 */
export const getFileExtension = (filePath) => {
  if (!filePath) return '';
  return filePath.split('.').pop().toLowerCase();
};

/**
 * Check if file is an image
 * @param {string} filePath - File path/name
 * @returns {boolean} True if image
 */
export const isImage = (filePath) => {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
  const extension = getFileExtension(filePath);
  return imageExtensions.includes(extension);
};

/**
 * Check if file is a PDF
 * @param {string} filePath - File path/name
 * @returns {boolean} True if PDF
 */
export const isPDF = (filePath) => {
  return getFileExtension(filePath) === 'pdf';
};

/**
 * Get file icon based on extension
 * @param {string} filePath - File path/name
 * @returns {string} Icon name (for lucide-react)
 */
export const getFileIcon = (filePath) => {
  const extension = getFileExtension(filePath);
  
  const iconMap = {
    pdf: 'FileText',
    doc: 'FileText',
    docx: 'FileText',
    jpg: 'Image',
    jpeg: 'Image',
    png: 'Image',
    gif: 'Image',
    svg: 'Image',
    xls: 'Sheet',
    xlsx: 'Sheet',
    zip: 'Archive',
    rar: 'Archive',
  };
  
  return iconMap[extension] || 'File';
};

/**
 * Format file size
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export const formatFileSize = (bytes) => {
  if (!bytes || bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

/**
 * Validate document type
 * @param {string} type - Document type
 * @returns {boolean} True if valid
 */
export const isValidDocumentType = (type) => {
  return Object.keys(DOCUMENT_PATHS).includes(type.toLowerCase());
};

export default {
  getDocumentUrl,
  viewDocument,
  downloadDocument,
  handleDocument,
  getFileExtension,
  isImage,
  isPDF,
  getFileIcon,
  formatFileSize,
  isValidDocumentType,
};
