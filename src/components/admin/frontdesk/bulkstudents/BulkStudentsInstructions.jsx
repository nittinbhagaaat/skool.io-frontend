import React from "react";
import BulkUploadInstructions from "@/components/common/BulkUploadInstructions";

const BulkStudentsInstructions = () => {
  return (
    <BulkUploadInstructions
      steps={[
        "Download the official Excel (.xlsx) student upload template",
        "Fill in student, guardian, and class enrollment details without renaming header columns",
        "Review the local validation preview after selecting the spreadsheet",
        "Import valid rows and download any error CSV report if a row needs fixing",
      ]}
      requiredColumns={["name", "gender", "dob", "class"]}
      optionalColumns={[
        "section",
        "category",
        "guardianName",
        "guardianPhone",
        "guardianEmail",
        "fatherName",
        "motherName",
        "street",
        "city",
        "state",
        "pincode",
        "bloodGroup",
        "password",
      ]}
      notes={[
        "Date format: YYYY-MM-DD (or Excel Date cell)",
        "Gender values: Male / Female / Other",
        "Category values: General / OBC / SC / ST / Other",
        "Class & section names must match your configured classes (case-insensitive)",
        "Default password is set if left blank",
      ]}
    />
  );
};

export default BulkStudentsInstructions;
