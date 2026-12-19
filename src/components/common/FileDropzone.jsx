import React, { useRef, useState } from "react";
import { UploadCloud, FileText, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const matchesAccept = (file, accept) => {
  if (!accept) return true;
  const acceptedTypes = accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  if (acceptedTypes.length === 0) return true;

  const fileName = (file.name || "").toLowerCase();
  const fileType = (file.type || "").toLowerCase();

  return acceptedTypes.some((rule) => {
    if (rule.startsWith(".")) {
      return fileName.endsWith(rule);
    }
    if (rule.endsWith("/*")) {
      const baseType = rule.slice(0, -1);
      return fileType.startsWith(baseType);
    }
    return fileType === rule;
  });
};

export function FileDropzone({
  id,
  accept,
  multiple = false,
  disabled = false,
  maxSizeMB,
  onFileSelect,
  onFilesSelect,
  onChange,
  title = "Drag & drop file here, or click to browse",
  subtitle,
  compact = false,
  icon: CustomIcon,
  className,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const Icon = CustomIcon || UploadCloud;

  const processFiles = (fileList) => {
    if (disabled || !fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    const validFiles = [];

    for (const file of files) {
      if (!matchesAccept(file, accept)) {
        setError(`Unsupported file type${accept ? ` (${accept})` : ""}.`);
        return;
      }
      if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        setError(`File size must be under ${maxSizeMB}MB.`);
        return;
      }
      validFiles.push(file);
    }

    setError("");

    if (multiple) {
      onFilesSelect?.(validFiles);
    } else {
      onFileSelect?.(validFiles[0] || null);
    }

    if (onChange) {
      onChange({
        target: {
          files: validFiles,
        },
      });
    }
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled && !isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (disabled) return;
    processFiles(e.dataTransfer?.files);
  };

  const handleInputChange = (e) => {
    processFiles(e.target.files);
    e.target.value = "";
  };

  const openFilePicker = () => {
    if (!disabled) {
      inputRef.current?.click();
    }
  };

  const handleKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === " ") && !disabled) {
      e.preventDefault();
      openFilePicker();
    }
  };

  const defaultSubtitle = accept
    ? `Accepted: ${accept}${maxSizeMB ? ` • Max ${maxSizeMB}MB` : ""}`
    : maxSizeMB
    ? `Max size: ${maxSizeMB}MB`
    : undefined;

  const helperText = subtitle ?? defaultSubtitle;

  return (
    <div className="space-y-1.5">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={openFilePicker}
        onKeyDown={handleKeyDown}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "group relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200 text-center select-none",
          compact ? "px-4 py-4" : "px-6 py-8",
          disabled
            ? "cursor-not-allowed border-[var(--color-border)] bg-[var(--color-background)] opacity-60"
            : isDragging
            ? "cursor-copy border-[var(--color-primary)] bg-[var(--color-primary-light)] shadow-sm"
            : "cursor-pointer border-[var(--color-border-medium)] bg-[var(--color-surface)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-light)]",
          className
        )}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={handleInputChange}
          className="hidden"
        />

        <div
          className={cn(
            "flex items-center justify-center rounded-full transition-colors",
            compact ? "h-9 w-9 mb-2" : "h-12 w-12 mb-3",
            isDragging
              ? "bg-[var(--color-primary)] text-white"
              : "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
          )}
        >
          {isDragging ? (
            <FileText className={compact ? "h-4 w-4" : "h-6 w-6"} />
          ) : (
            <Icon className={compact ? "h-4 w-4" : "h-6 w-6"} />
          )}
        </div>

        <p
          className={cn(
            "font-medium text-gray-800",
            compact ? "text-xs" : "text-sm"
          )}
        >
          {isDragging ? "Drop file to upload" : title}
        </p>

        {helperText && (
          <p
            className={cn(
              "text-gray-500 mt-1",
              compact ? "text-[11px]" : "text-xs"
            )}
          >
            {helperText}
          </p>
        )}
      </div>

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export default FileDropzone;
