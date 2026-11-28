"use client";

import { useRef, useState } from "react";
import { FileText, Upload, X, ShieldCheck, FileImage } from "lucide-react";

interface PrescriptionUploadProps {
  onUpload?: (file: File) => void;
}

export default function PrescriptionUpload({
  onUpload,
}: PrescriptionUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (selectedFile?: File) => {
    if (!selectedFile) return;

    setError("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Only JPG, PNG, WEBP and PDF files are allowed.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    if (selectedFile.size === 0) {
      setError("Selected file is empty. Please choose another file.");
      return;
    }

    setFile(selectedFile);
    onUpload?.(selectedFile);

    // Same file ko dobara select karne ki permission
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const removeFile = () => {
    setFile(null);
    setError("");

    onUpload?.(null as unknown as File);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      {/* Header */}
      <div className="mb-5 flex items-center gap-3">
        <div className="rounded-xl bg-green-50 p-3 text-green-700">
          <FileText size={23} />
        </div>

        <div>
          <h2 className="font-bold text-gray-900">Upload Prescription</h2>

          <p className="text-sm text-gray-500">
            Upload your doctor&apos;s prescription
          </p>
        </div>
      </div>

      {/* File Input */}
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      {!file ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFile(e.dataTransfer.files?.[0]);
          }}
          className={`flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-10 text-center transition ${
            isDragging
              ? "border-green-600 bg-green-100"
              : "border-green-300 bg-green-50/50 hover:bg-green-50"
          }`}
        >
          <Upload size={32} className="mb-3 text-green-700" />

          <span className="font-semibold text-gray-800">
            Click or drag to upload prescription
          </span>

          <span className="mt-2 text-xs text-gray-500">
            JPG, PNG, WEBP or PDF (Maximum 5 MB)
          </span>
        </button>
      ) : (
        <div className="rounded-xl border border-green-200 bg-green-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              {file.type.startsWith("image/") ? (
                <FileImage className="shrink-0 text-green-700" size={25} />
              ) : (
                <FileText className="shrink-0 text-green-700" size={25} />
              )}

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-800">
                  {file.name}
                </p>

                <p className="text-xs text-gray-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={removeFile}
              className="rounded-lg p-2 text-red-500 transition hover:bg-red-100"
              aria-label="Remove prescription"
            >
              <X size={19} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-3 text-sm font-semibold text-green-700 hover:text-green-800"
          >
            Change Prescription
          </button>
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="mt-3 text-sm font-medium text-red-600">{error}</p>
      )}

      {/* Security Info */}
      <div className="mt-5 flex items-center gap-2 text-xs text-gray-500">
        <ShieldCheck size={17} className="shrink-0 text-green-700" />
        Your prescription should be clear and readable.
      </div>
    </div>
  );
}
