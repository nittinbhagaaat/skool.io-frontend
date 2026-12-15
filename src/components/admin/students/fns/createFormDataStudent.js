const createFormDataStudent = (formData) => {
  const formDataObj = new FormData();

  // Append all primitive fields
  formDataObj.append("name", formData.name || "");
  formDataObj.append("gender", formData.gender || "");
  formDataObj.append("dob", formData.dob || "");
  formDataObj.append("bloodGroup", formData.bloodGroup || "");
  formDataObj.append("nationality", formData.nationality || "");
  formDataObj.append("religion", formData.religion || "");
  formDataObj.append("caste", formData.caste || "");
  formDataObj.append("category", formData.category || "");
  formDataObj.append("aadharNumber", formData.aadharNumber || "");
  formDataObj.append("email", formData.email || "");
  formDataObj.append("phone", formData.phone || "");
  formDataObj.append("password", formData.password || "");
  formDataObj.append("studentClass", formData.studentClass || "");
  formDataObj.append("section", formData.section || "");
  formDataObj.append("admissionNumber", formData.admissionNumber || "");
  formDataObj.append("admissionDate", formData.admissionDate || "");
  formDataObj.append("hasPreviousSchool", formData.hasPreviousSchool || false);

  // Transport & Discount fields
  formDataObj.append("transport", formData.transport || "");
  formDataObj.append("discountId", formData.discountId || "");

  // File upload
  if (formData.studentImage) {
    formDataObj.append("studentImage", formData.studentImage);
  }

  // Append JSON-stringified complex objects
  formDataObj.append("address", JSON.stringify(formData.address));
  formDataObj.append("guardian", JSON.stringify(formData.guardian));
  formDataObj.append("mother", JSON.stringify(formData.mother));
  formDataObj.append("father", JSON.stringify(formData.father));
  formDataObj.append("previousSchool", JSON.stringify(formData.previousSchool));

  // Additional Fees - Filter out empty fees and append as JSON
  if (formData.additionalFees && formData.additionalFees.length > 0) {
    const validAdditionalFees = formData.additionalFees.filter(
      (fee) => fee.type && fee.amount
    );
    formDataObj.append("additionalFees", JSON.stringify(validAdditionalFees));
  }

  // ✅ Single Document
  if (formData.document) {
    formDataObj.append("documentName", formData.document.name || "Document");
    if (formData.document.file) {
      formDataObj.append("document", formData.document.file);
    }
  }

  return formDataObj;
};

export default createFormDataStudent;
