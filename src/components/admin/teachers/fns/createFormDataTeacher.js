const createFormDataTeacher = (formData) => {
  const formDataObj = new FormData();

  // Append all primitive fields
  formDataObj.append("name", formData.name || "");
  formDataObj.append("password", formData.password || "");
  formDataObj.append("gender", formData.gender || "");
  formDataObj.append("dob", formData.dob || "");
  formDataObj.append("bloodGroup", formData.bloodGroup || "");
  formDataObj.append("category", formData.category || "General");
  formDataObj.append("aadharNumber", formData.aadharNumber || "");
  formDataObj.append("email", formData.email || "");
  formDataObj.append("phone", formData.phone || "");
  formDataObj.append("qualification", formData.qualification || "");
  formDataObj.append("experience", formData.experience || 0);
  formDataObj.append("salary", formData.salary || 0);

  // File upload - Teacher Image
  if (formData.teacherImage) {
    formDataObj.append("teacherImage", formData.teacherImage);
  }

  // Append JSON-stringified address object
  formDataObj.append("address", JSON.stringify(formData.address));

  // ✅ Single Document
  if (formData.document) {
    formDataObj.append("documentName", formData.document.name || "Document");
    if (formData.document.file) {
      formDataObj.append("document", formData.document.file);
    }
  }

  return formDataObj;
};

export default createFormDataTeacher;
