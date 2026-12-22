import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import * as XLSX from "xlsx";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FileWarning,
  Loader2,
  RotateCcw,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import FileDropzone from "@/components/common/FileDropzone";

function normalizeExcelCell(val) {
  if (val === undefined || val === null) return "";
  return String(val).trim();
}

export function formatExcelDatePreview(val) {
  if (val === undefined || val === null || val === "") return "";
  if (typeof val === "number" && Number.isFinite(val)) {
    const epochMs = Math.round((val - 25569) * 86400 * 1000);
    const d = new Date(epochMs);
    if (!Number.isNaN(d.getTime())) {
      return d.toISOString().slice(0, 10);
    }
  }
  return String(val).trim();
}

function isValidExcelFile(selectedFile) {
  if (!selectedFile) return false;
  const validMimeTypes = [
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ];
  const lowerName = (selectedFile.name || "").toLowerCase();
  const hasValidExt = lowerName.endsWith(".xlsx") || lowerName.endsWith(".xls");
  return hasValidExt || validMimeTypes.includes(selectedFile.type);
}

export default function BulkExcelUploader({
  entityLabel = "record",
  entityPlural = "Records",
  onDownloadTemplate,
  onUpload,
  listRoute,
  listButtonLabel = "View Directory",
  previewColumns = [],
  validateRow,
}) {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [parsedRows, setParsedRows] = useState([]);
  const [showAllPreview, setShowAllPreview] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);

  const rowValidations = useMemo(() => {
    return parsedRows.map((row, idx) => {
      const issues = validateRow ? validateRow(row, idx, parsedRows) : [];
      return {
        rowNumber: idx + 2,
        row,
        issues,
        isValid: issues.length === 0,
      };
    });
  }, [parsedRows, validateRow]);

  const validCount = useMemo(
    () => rowValidations.filter((item) => item.isValid).length,
    [rowValidations]
  );
  const invalidCount = rowValidations.length - validCount;

  const visiblePreview = showAllPreview
    ? rowValidations
    : rowValidations.slice(0, 8);

  const handleDownloadTemplate = async () => {
    setDownloading(true);
    try {
      await onDownloadTemplate();
      toast.success("Template downloaded successfully");
    } catch (error) {
      console.error("Error downloading template:", error);
      toast.error("Failed to download template");
    } finally {
      setDownloading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setParsedRows([]);
    setShowAllPreview(false);
    setUploadResult(null);
  };

  const parseExcelFile = (selectedFile) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheetName = workbook.SheetNames?.[0];
        if (!firstSheetName) {
          toast.error("The workbook does not contain any readable sheets");
          handleReset();
          return;
        }
        const firstSheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
        if (!Array.isArray(jsonData) || jsonData.length === 0) {
          toast.warning("No data rows found in the selected Excel file");
          handleReset();
          return;
        }
        setParsedRows(jsonData);
        toast.success(`Loaded ${jsonData.length} ${entityPlural.toLowerCase()} for preview`);
      } catch (error) {
        console.error("Error parsing Excel:", error);
        toast.error("Failed to read Excel file. Please verify the file format.");
        handleReset();
      }
    };
    reader.readAsArrayBuffer(selectedFile);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!isValidExcelFile(selectedFile)) {
      toast.error("Invalid file type. Please upload an Excel file (.xlsx or .xls)");
      return;
    }

    setFile(selectedFile);
    setUploadResult(null);
    setShowAllPreview(false);
    parseExcelFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select an Excel file first");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const rawResult = await onUpload(formData);
      const normalized =
        rawResult?.data && typeof rawResult.data.success === "number"
          ? rawResult.data
          : {
              success: Number(rawResult?.success) || 0,
              failed: Number(rawResult?.failed) || 0,
              errors: Array.isArray(rawResult?.errors) ? rawResult.errors : [],
            };

      setUploadResult(normalized);

      if (normalized.success > 0 && normalized.failed === 0) {
        toast.success(`Successfully imported ${normalized.success} ${entityPlural.toLowerCase()}`);
      } else if (normalized.success > 0 && normalized.failed > 0) {
        toast.warning(
          `Imported ${normalized.success}, but ${normalized.failed} failed. Review details below.`
        );
      } else if (normalized.failed > 0) {
        toast.error(`All ${normalized.failed} rows failed validation. Review errors below.`);
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error(
        error.response?.data?.message || `Failed to upload ${entityPlural.toLowerCase()}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadErrorsCsv = () => {
    if (!uploadResult?.errors?.length) return;
    const rows = [
      ["Row", "Name", "Error Reason"],
      ...uploadResult.errors.map((err) => [
        err.row ?? "",
        `"${String(err.name || "Unknown").replace(/"/g, '""')}"`,
        `"${String(err.error || "Unknown error").replace(/"/g, '""')}"`,
      ]),
    ];
    const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${entityLabel}-upload-errors-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resultTone =
    uploadResult && uploadResult.failed === 0
      ? "emerald"
      : uploadResult && uploadResult.success > 0
      ? "amber"
      : "rose";

  return (
    <div className="lg:col-span-2">
      <Card className="border border-gray-200/80 shadow-2xs rounded-xl bg-white">
        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Step 1: Download Template */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-2 rounded-lg bg-red-50 text-red-700 border border-red-100">
                  <FileSpreadsheet className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-gray-900">
                  Step 1: Prepare Your Spreadsheet
                </h3>
              </div>
              <p className="text-sm text-gray-600">
                Download the formatted Excel template with sample {entityLabel} headers before entering records.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={handleDownloadTemplate}
              disabled={downloading}
              className="shrink-0 gap-2"
            >
              {downloading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              Download Template (.xlsx)
            </Button>
          </div>

          {/* Step 2: Upload Excel */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-2 rounded-lg bg-red-50 text-red-700 border border-red-100">
                  <Upload className="h-4 w-4" />
                </div>
                <h3 className="text-base font-bold text-gray-900">
                  Step 2: Upload & Validate Excel File
                </h3>
              </div>
              <p className="text-sm text-gray-600">
                Select your completed spreadsheet. Rows are checked locally so you can catch missing fields before importing.
              </p>
            </div>

            <div>
              <Label htmlFor={`bulk-${entityLabel}-file`} className="block mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Spreadsheet File
              </Label>
              <FileDropzone
                id={`bulk-${entityLabel}-file`}
                accept=".xlsx,.xls"
                icon={FileSpreadsheet}
                title={`Drag & drop your ${entityPlural.toLowerCase()} Excel sheet here, or click to browse`}
                subtitle="Supported formats: .xlsx, .xls"
                onChange={handleFileChange}
              />
            </div>

            {/* Selected File & Pre-Upload Validation Summary */}
            {file && (
              <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-xl bg-white border border-gray-200 shrink-0">
                      <FileSpreadsheet className="h-6 w-6 text-red-700" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-gray-900 truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(file.size / 1024).toFixed(2)} KB • {rowValidations.length} rows detected
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="text-red-700 hover:text-red-800 hover:bg-red-50 gap-1.5 self-start sm:self-auto"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove File
                  </Button>
                </div>

                {rowValidations.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-200/80">
                    <Badge variant="outline" className="bg-white text-gray-700 border-gray-200 text-xs">
                      Total: {rowValidations.length}
                    </Badge>
                    <Badge className="bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs">
                      Ready: {validCount}
                    </Badge>
                    {invalidCount > 0 && (
                      <Badge className="bg-amber-100 text-amber-800 border border-amber-200 text-xs">
                        Needs Attention: {invalidCount}
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Preview Table */}
            {rowValidations.length > 0 && !uploadResult && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-gray-900">
                    Row Preview ({visiblePreview.length} of {rowValidations.length})
                  </h4>
                  {rowValidations.length > 8 && (
                    <button
                      type="button"
                      onClick={() => setShowAllPreview((prev) => !prev)}
                      className="text-xs font-semibold text-red-700 hover:underline cursor-pointer"
                    >
                      {showAllPreview ? "Show First 8" : `Show All (${rowValidations.length})`}
                    </button>
                  )}
                </div>

                <div className="overflow-x-auto border border-gray-200 rounded-xl max-h-80 overflow-y-auto">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-gray-50 sticky top-0 border-b border-gray-200">
                      <tr>
                        <th className="px-3 py-2.5 text-left font-semibold text-gray-600 w-14">Row</th>
                        <th className="px-3 py-2.5 text-left font-semibold text-gray-600">Check</th>
                        {previewColumns.map((col) => (
                          <th key={col.key} className="px-3 py-2.5 text-left font-semibold text-gray-600">
                            {col.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {visiblePreview.map(({ rowNumber, row, issues, isValid }) => (
                        <tr key={rowNumber} className={isValid ? "hover:bg-gray-50/70" : "bg-amber-50/50"}>
                          <td className="px-3 py-2 font-medium text-gray-500">#{rowNumber}</td>
                          <td className="px-3 py-2">
                            {isValid ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Valid
                              </span>
                            ) : (
                              <span
                                title={issues.join("; ")}
                                className="inline-flex items-center gap-1 text-amber-800 font-semibold text-xs"
                              >
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                                <span>{issues[0]}</span>
                              </span>
                            )}
                          </td>
                          {previewColumns.map((col) => (
                            <td key={col.key} className="px-3 py-2 text-gray-800">
                              {col.render ? col.render(row) : normalizeExcelCell(row[col.key]) || "-"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {!uploadResult && (
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleUpload}
                  disabled={!file || loading || parsedRows.length === 0}
                  className="flex-1 h-11 gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Importing {entityPlural}...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4" />
                      Import {rowValidations.length > 0 ? `${rowValidations.length} ` : ""}{entityPlural}
                    </>
                  )}
                </Button>
                {file && !loading && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    className="h-11 gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Step 3: Post-Upload Summary */}
          {uploadResult && (
            <div
              className={`rounded-xl border p-6 space-y-4 ${
                resultTone === "emerald"
                  ? "bg-emerald-50/60 border-emerald-200"
                  : resultTone === "amber"
                  ? "bg-amber-50/60 border-amber-200"
                  : "bg-rose-50/60 border-rose-200"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                      resultTone === "emerald"
                        ? "bg-emerald-600 text-white"
                        : resultTone === "amber"
                        ? "bg-amber-600 text-white"
                        : "bg-rose-600 text-white"
                    }`}
                  >
                    {resultTone === "emerald" ? (
                      <CheckCircle2 className="h-6 w-6" />
                    ) : (
                      <AlertCircle className="h-6 w-6" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-900">
                      {uploadResult.failed === 0
                        ? "Import Completed Cleanly"
                        : uploadResult.success > 0
                        ? "Import Completed with Warnings"
                        : "Import Failed"}
                    </h4>
                    <p className="text-xs text-gray-600">
                      Processed {uploadResult.success + uploadResult.failed} spreadsheet rows
                    </p>
                  </div>
                </div>

                {uploadResult.errors?.length > 0 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleDownloadErrorsCsv}
                    className="gap-1.5 bg-white"
                  >
                    <FileWarning className="h-3.5 w-3.5 text-rose-600" />
                    Download Error Report
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-xl border border-emerald-200/80">
                  <p className="text-xs font-medium text-gray-500 mb-0.5">
                    Successfully Added
                  </p>
                  <p className="text-3xl font-extrabold text-emerald-600">
                    {uploadResult.success}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-rose-200/80">
                  <p className="text-xs font-medium text-gray-500 mb-0.5">
                    Failed Rows
                  </p>
                  <p className="text-3xl font-extrabold text-rose-600">
                    {uploadResult.failed}
                  </p>
                </div>
              </div>

              {uploadResult.errors?.length > 0 && (
                <div className="space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-rose-800 flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5" />
                    Row Errors ({uploadResult.errors.length})
                  </h5>
                  <div className="bg-white border border-rose-200 rounded-xl max-h-52 overflow-y-auto divide-y divide-gray-100">
                    {uploadResult.errors.map((err, index) => (
                      <div key={index} className="p-3 text-sm">
                        <p className="font-semibold text-gray-900">
                          Row {err.row}: {err.name || "Unnamed Row"}
                        </p>
                        <p className="text-xs text-rose-600 mt-0.5">{err.error}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {listRoute && (
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => navigate(listRoute)}
                    className="flex-1 h-11 gap-2"
                  >
                    <Users className="h-4 w-4" />
                    {listButtonLabel}
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="h-11 gap-2"
                >
                  <RotateCcw className="h-4 w-4" />
                  Upload Another File
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
