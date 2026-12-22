import React from "react";
import BulkUploadInstructions from "@/components/common/BulkUploadInstructions";

const BulkTeachersInstructions = () => {
  return (
    <BulkUploadInstructions
      steps={[
        "Download the official Excel (.xlsx) teacher upload template",
        "Enter faculty personal, qualification, email, and salary details",
        "Upload the saved spreadsheet to preview and check for missing fields or duplicate emails",
        "Run the import and download any error report CSV if any row fails",
      ]}
      requiredColumns={["name", "email", "phone", "gender", "qualification"]}
      optionalColumns={[
        "designation",
        "salary",
        "experience",
        "dob",
        "joiningDate",
        "category",
        "bloodGroup",
        "aadharNumber",
        "street",
        "city",
        "state",
        "pincode",
        "password",
      ]}
      notes={[
        "Each teacher email must be unique across the school",
        "Date format: YYYY-MM-DD (or Excel Date cell)",
        "Gender values: Male / Female / Other",
        "Salary and experience must be numeric values",
        "Default password is set if left blank",
      ]}
    />
  );
};

export default BulkTeachersInstructions;
