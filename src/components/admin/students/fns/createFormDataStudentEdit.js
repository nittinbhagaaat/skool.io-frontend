const createFormDataStudentEdit = (studentData) => {
  const formData = new FormData();

  // ✅ Add basic fields (only if they exist and are not empty)
  const appendIfExists = (key, value) => {
    if (value !== null && value !== undefined && value !== "") {
      formData.append(key, value);
    }
  };

  appendIfExists("name", studentData.name);
  appendIfExists("gender", studentData.gender);
  appendIfExists("dob", studentData.dob);
  appendIfExists("bloodGroup", studentData.bloodGroup);
  appendIfExists("nationality", studentData.nationality);
  appendIfExists("religion", studentData.religion);
  appendIfExists("category", studentData.category);
  appendIfExists("caste", studentData.caste);
  appendIfExists("aadharNumber", studentData.aadharNumber);
  appendIfExists("email", studentData.email);
  appendIfExists("phone", studentData.phone);
  appendIfExists("password", studentData.password);
  appendIfExists("studentClass", studentData.studentClass);
  appendIfExists("section", studentData.section);
  appendIfExists("transport", studentData.transport);
  formData.append("discountId", studentData.discountId || "");

  // Boolean field
  formData.append("hasPreviousSchool", studentData.hasPreviousSchool || false);

  // ✅ Additional Fees
  if (studentData.additionalFees && studentData.additionalFees.length > 0) {
    const validAdditionalFees = studentData.additionalFees.filter(
      (fee) => fee.type && fee.amount
    );
    if (validAdditionalFees.length > 0) {
      formData.append("additionalFees", JSON.stringify(validAdditionalFees));
    }
  }

  // ✅ Add JSON fields
  if (studentData.address && Object.keys(studentData.address).length > 0) {
    formData.append("address", JSON.stringify(studentData.address));
  }

  if (studentData.guardian && Object.keys(studentData.guardian).length > 0) {
    formData.append("guardian", JSON.stringify(studentData.guardian));
  }

  if (studentData.mother && Object.keys(studentData.mother).length > 0) {
    formData.append("mother", JSON.stringify(studentData.mother));
  }

  if (studentData.father && Object.keys(studentData.father).length > 0) {
    formData.append("father", JSON.stringify(studentData.father));
  }

  if (
    studentData.previousSchool &&
    Object.keys(studentData.previousSchool).length > 0
  ) {
    formData.append(
      "previousSchool",
      JSON.stringify(studentData.previousSchool)
    );
  }

  // ✅ Handle Single Document
  if (studentData.document) {
    if (studentData.document.file instanceof File) {
      // New document file uploaded
      formData.append("documentName", studentData.document.name || "Document");
      formData.append("document", studentData.document.file);
    } else if (typeof studentData.document.file === "string") {
      // Existing document (keep it)
      formData.append("existingDocument", JSON.stringify(studentData.document));
    }
  }

  // ✅ Add student image (if updated and is a File object)
  if (studentData.studentImage && studentData.studentImage instanceof File) {
    formData.append("studentImage", studentData.studentImage);
  }

  return formData;
};

export default createFormDataStudentEdit;
