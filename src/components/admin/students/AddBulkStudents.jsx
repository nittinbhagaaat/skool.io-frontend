// pages/school/students/AddBulkStudents.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Upload,
  Download,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
  Loader2,
  Users,
  Info,
} from "lucide-react";
import {
  bulkUploadStudents,
  downloadStudentTemplate,
} from "@/services/student.service";
import { toast } from "sonner";
import * as XLSX from "xlsx";

export default function AddBulkStudents() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const [uploadResult, setUploadResult] = useState(null);

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file type
    const validTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];

    if (!validTypes.includes(selectedFile.type)) {
      toast.error(
        "Invalid file type. Please upload an Excel file (.xlsx or .xls)"
      );
      return;
    }

    setFile(selectedFile);
    setUploadResult(null);
    parseExcelFile(selectedFile);
  };

  // Parse Excel file for preview
  const parseExcelFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);

        // Show first 5 rows as preview
        setPreviewData(jsonData.slice(0, 5));
        toast.success(
          `File loaded successfully! Found ${jsonData.length} students`
        );
      } catch (error) {
        console.error("Error parsing Excel:", error);
        toast.error("Failed to parse Excel file");
        setFile(null);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  // Download template file
  const handleDownloadTemplate = async () => {
    try {
      toast.loading("Downloading template...");
      await downloadStudentTemplate();
      toast.dismiss();
      toast.success("Template downloaded successfully!");
    } catch (error) {
      toast.dismiss();
      console.error("Error downloading template:", error);
      toast.error("Failed to download template");
    }
  };

  // Upload file
  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const result = await bulkUploadStudents(formData);
      console.log(result);
      setUploadResult(result);
      if (result.data.success > 0) {
        toast.success(`Successfully uploaded ${result.data.success} students!`);
      }

      if (result.data.failed > 0) {
        toast.warning(
          `${result.data.failed} students failed to upload. Check details below.`
        );
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(error.response?.data?.message || "Failed to upload students");
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const handleReset = () => {
    setFile(null);
    setPreviewData([]);
    setUploadResult(null);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  onClick={() => navigate(-1)}
                  className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Bulk Student Upload
                  </h1>
                  <p className="text-xs text-gray-500">
                    Upload multiple students using Excel file
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Instructions */}
          <div className="lg:col-span-1">
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Info className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold text-gray-900">
                    Instructions
                  </h3>
                </div>
                <ol className="space-y-3 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <span>Download the template Excel file</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                      2
                    </span>
                    <span>Fill in student details in the template</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                    <span>Save the file in Excel format (.xlsx)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="shrink-0 w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold">
                      4
                    </span>
                    <span>Upload the completed file</span>
                  </li>
                </ol>

                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-xs font-semibold text-yellow-800 mb-2">
                    ⚠️ Important Notes:
                  </p>
                  <ul className="text-xs text-yellow-700 space-y-1 list-disc list-inside">
                    <li>Required fields must be filled</li>
                    <li>Date format: YYYY-MM-DD</li>
                    <li>Gender: Male/Female/Other</li>
                    <li>Category: General/OBC/SC/ST/Other</li>
                    <li>Class names must match exactly</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Upload Section */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0">
              <CardContent className="p-8">
                {/* Template Download */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <FileSpreadsheet className="h-5 w-5 text-red-700" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Step 1: Download Template
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Download the Excel template file with pre-defined columns
                    and format.
                  </p>
                  <Button
                    onClick={handleDownloadTemplate}
                    className="bg-red-700 hover:bg-red-800 text-white"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Template File
                  </Button>
                </div>

                <div className="border-t border-gray-200 my-6"></div>

                {/* File Upload */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Upload className="h-5 w-5 text-red-700" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Step 2: Upload Excel File
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    Select the completed Excel file from your computer.
                  </p>

                  {/* File Input */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="file" className="block mb-2">
                        Select Excel File
                      </Label>
                      <Input
                        id="file"
                        type="file"
                        accept=".xlsx,.xls"
                        onChange={handleFileChange}
                        className="cursor-pointer"
                      />
                    </div>

                    {/* File Info */}
                    {file && (
                      <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                        <div className="flex items-center flex-col lg:flex-row justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <FileSpreadsheet className="h-8 w-8 text-red-700" />
                              <p className="font-semibold text-sm text-gray-900">
                                {file.name}
                              </p>
                              <p className="text-xs text-gray-600">
                                {(file.size / 1024).toFixed(2)} KB
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleReset}
                            className="text-red-700 hover:text-red-800 hover:bg-red-50"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Preview Data */}
                    {previewData.length > 0 && (
                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">
                          Preview (First 5 students)
                        </h4>
                        <div className="overflow-x-auto border border-gray-200 rounded-lg">
                          <table className="w-full text-sm">
                            <thead className="bg-gray-50">
                              <tr>
                                <th className="px-4 py-2 text-left font-semibold text-gray-700">
                                  Name
                                </th>
                                <th className="px-4 py-2 text-left font-semibold text-gray-700">
                                  Gender
                                </th>
                                <th className="px-4 py-2 text-left font-semibold text-gray-700">
                                  Class
                                </th>
                                <th className="px-4 py-2 text-left font-semibold text-gray-700">
                                  Guardian
                                </th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                              {previewData.map((student, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                  <td className="px-4 py-2">{student.name}</td>
                                  <td className="px-4 py-2">
                                    {student.gender}
                                  </td>
                                  <td className="px-4 py-2">{student.class}</td>
                                  <td className="px-4 py-2">
                                    {student.guardianName}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {!uploadResult && (
                      // {/* Upload Button */}
                      <div className="flex gap-3">
                        <Button
                          onClick={handleUpload}
                          disabled={!file || loading}
                          className="flex-1 bg-red-700 hover:bg-red-800 text-white h-12"
                        >
                          {loading ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 mr-2" />
                              Upload Students
                            </>
                          )}
                        </Button>
                        {file && !loading && (
                          <Button
                            onClick={handleReset}
                            variant="outline"
                            className="flex-1 h-12"
                          >
                            Reset
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Upload Result */}
                {uploadResult && (
                  <div className="mt-6 p-6 bg-linear-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-green-900">
                          Upload Complete!
                        </h4>
                        <p className="text-sm text-green-700">
                          Bulk upload process finished
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-white p-4 rounded-lg border border-green-200">
                        <p className="text-sm text-gray-600 mb-1">
                          Successfully Added
                        </p>
                        <p className="text-3xl font-bold text-green-600">
                          {uploadResult?.data.success}
                        </p>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-red-200">
                        <p className="text-sm text-gray-600 mb-1">Failed</p>
                        <p className="text-3xl font-bold text-red-600">
                          {uploadResult?.data.failed}
                        </p>
                      </div>
                    </div>

                    {/* Failed Records */}
                    {uploadResult?.data.errors &&
                      uploadResult.data.errors.length > 0 && (
                        <div className="mt-4">
                          <h5 className="text-sm font-semibold text-red-900 mb-2 flex items-center gap-2">
                            <AlertCircle className="h-4 w-4" />
                            Failed Records:
                          </h5>
                          <div className="bg-white border border-red-200 rounded-lg max-h-48 overflow-y-auto">
                            {uploadResult.data.errors.map((error, index) => (
                              <div
                                key={index}
                                className="p-3 border-b border-gray-100 last:border-b-0"
                              >
                                <p className="text-sm font-medium text-gray-900">
                                  Row {error.row}: {error.name || "Unknown"}
                                </p>
                                <p className="text-xs text-red-600 mt-1">
                                  {error.error}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    <div className="flex gap-3 mt-6">
                      <Button
                        onClick={() => navigate("/school/students")}
                        className="flex-1 bg-red-700 hover:bg-red-800 text-white h-12"
                      >
                        <Users className="h-4 w-4 mr-2" />
                        View All Students
                      </Button>
                      <Button
                        onClick={handleReset}
                        variant="outline"
                        className="h-12"
                      >
                        Upload More
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
