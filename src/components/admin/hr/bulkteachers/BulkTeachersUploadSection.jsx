import React from "react";
import BulkExcelUploader, {
  formatExcelDatePreview,
} from "@/components/common/BulkExcelUploader";
import {
  bulkUploadTeachers,
  downloadTeacherTemplate,
} from "@/services/teacher.service";

const validateTeacherRow = (row, idx, allRows) => {
  const issues = [];
  if (!String(row?.name || "").trim()) issues.push("Missing name");
  const email = String(row?.email || "").trim().toLowerCase();
  if (!email) {
    issues.push("Missing email");
  } else {
    const firstIdx = allRows.findIndex(
      (r) => String(r?.email || "").trim().toLowerCase() === email
    );
    if (firstIdx !== -1 && firstIdx !== idx) {
      issues.push("Duplicate email in sheet");
    }
  }
  if (!String(row?.phone || "").trim()) issues.push("Missing phone");
  if (!String(row?.gender || "").trim()) issues.push("Missing gender");
  if (!String(row?.qualification || "").trim()) {
    issues.push("Missing qualification");
  }
  if (row?.salary !== undefined && row?.salary !== "" && Number.isNaN(Number(row.salary))) {
    issues.push("Invalid salary");
  }
  return issues;
};

const teacherPreviewColumns = [
  { key: "name", label: "Faculty Name" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
  { key: "qualification", label: "Qualification" },
  {
    key: "joiningDate",
    label: "Joining Date",
    render: (row) => formatExcelDatePreview(row.joiningDate) || "-",
  },
];

const BulkTeachersUploadSection = () => {
  return (
    <BulkExcelUploader
      entityLabel="teacher"
      entityPlural="Teachers"
      onDownloadTemplate={downloadTeacherTemplate}
      onUpload={bulkUploadTeachers}
      listRoute="/school/user-management/teachers"
      listButtonLabel="View All Teachers"
      previewColumns={teacherPreviewColumns}
      validateRow={validateTeacherRow}
    />
  );
};

export default BulkTeachersUploadSection;
