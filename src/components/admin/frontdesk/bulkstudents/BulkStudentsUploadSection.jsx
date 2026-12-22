import React from "react";
import BulkExcelUploader, {
  formatExcelDatePreview,
} from "@/components/common/BulkExcelUploader";
import {
  bulkUploadStudents,
  downloadStudentTemplate,
} from "@/services/student.service";

const validateStudentRow = (row) => {
  const issues = [];
  if (!String(row?.name || "").trim()) issues.push("Missing name");
  if (!String(row?.gender || "").trim()) issues.push("Missing gender");
  if (!row?.dob && row?.dob !== 0) issues.push("Missing DOB");
  if (!String(row?.class || "").trim()) issues.push("Missing class");
  return issues;
};

const studentPreviewColumns = [
  { key: "name", label: "Student Name" },
  { key: "gender", label: "Gender" },
  {
    key: "dob",
    label: "DOB",
    render: (row) => formatExcelDatePreview(row.dob) || "-",
  },
  {
    key: "class",
    label: "Class / Sec",
    render: (row) =>
      row.class
        ? `${row.class}${row.section ? ` (${row.section})` : ""}`
        : "-",
  },
  { key: "guardianName", label: "Guardian" },
];

const BulkStudentsUploadSection = () => {
  return (
    <BulkExcelUploader
      entityLabel="student"
      entityPlural="Students"
      onDownloadTemplate={downloadStudentTemplate}
      onUpload={bulkUploadStudents}
      listRoute="/school/user-management/students"
      listButtonLabel="View All Students"
      previewColumns={studentPreviewColumns}
      validateRow={validateStudentRow}
    />
  );
};

export default BulkStudentsUploadSection;
