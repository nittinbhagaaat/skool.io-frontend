import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FileDropzone from "@/components/common/FileDropzone";

describe("FileDropzone component", () => {
  it("renders title, subtitle, and handles file input selection", () => {
    const onFileSelect = vi.fn();
    const onChange = vi.fn();

    render(
      <FileDropzone
        id="excel-upload"
        accept=".xlsx,.xls"
        title="Drop Excel file here"
        subtitle="Supported: .xlsx, .xls"
        onFileSelect={onFileSelect}
        onChange={onChange}
      />
    );

    expect(screen.getByText("Drop Excel file here")).toBeInTheDocument();
    expect(screen.getByText("Supported: .xlsx, .xls")).toBeInTheDocument();

    const input = document.getElementById("excel-upload");
    const file = new File(["col1,col2"], "students.xlsx", {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    fireEvent.change(input, { target: { files: [file] } });

    expect(onFileSelect).toHaveBeenCalledWith(file);
    expect(onChange).toHaveBeenCalledWith({ target: { files: [file] } });
  });

  it("accepts valid files via drag-and-drop and highlights active drop state", () => {
    const onFileSelect = vi.fn();
    render(
      <FileDropzone
        accept="image/*"
        title="Drop photo"
        onFileSelect={onFileSelect}
      />
    );

    const dropButton = screen.getByRole("button");
    const imageFile = new File(["binary"], "photo.png", { type: "image/png" });

    fireEvent.dragEnter(dropButton);
    expect(screen.getByText("Drop file to upload")).toBeInTheDocument();

    fireEvent.drop(dropButton, {
      dataTransfer: { files: [imageFile] },
    });

    expect(onFileSelect).toHaveBeenCalledWith(imageFile);
  });

  it("rejects unsupported file extensions and oversized files with an inline error", () => {
    const onFileSelect = vi.fn();
    render(
      <FileDropzone
        accept=".pdf,.png"
        maxSizeMB={1}
        title="Drop doc"
        onFileSelect={onFileSelect}
      />
    );

    const dropButton = screen.getByRole("button");
    const badFile = new File(["malware"], "script.exe", {
      type: "application/x-msdownload",
    });

    fireEvent.drop(dropButton, { dataTransfer: { files: [badFile] } });
    expect(onFileSelect).not.toHaveBeenCalled();
    expect(screen.getByText(/Unsupported file type/i)).toBeInTheDocument();

    const bigFile = new File([new Uint8Array(2 * 1024 * 1024)], "big.pdf", {
      type: "application/pdf",
    });
    fireEvent.drop(dropButton, { dataTransfer: { files: [bigFile] } });
    expect(onFileSelect).not.toHaveBeenCalled();
    expect(screen.getByText(/under 1MB/i)).toBeInTheDocument();
  });

  it("does not trigger callbacks when disabled", () => {
    const onFileSelect = vi.fn();
    render(
      <FileDropzone
        accept="image/*"
        disabled
        title="Disabled dropzone"
        onFileSelect={onFileSelect}
      />
    );

    const dropButton = screen.getByRole("button");
    const file = new File(["img"], "avatar.png", { type: "image/png" });
    fireEvent.drop(dropButton, { dataTransfer: { files: [file] } });
    expect(onFileSelect).not.toHaveBeenCalled();
  });
});
