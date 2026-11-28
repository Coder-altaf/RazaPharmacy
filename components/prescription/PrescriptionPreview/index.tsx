"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  Download,
  ExternalLink,
  FileImage,
  AlertCircle,
} from "lucide-react";

interface PrescriptionPreviewProps {
  file: File | null;
}

export default function PrescriptionPreview({
  file,
}: PrescriptionPreviewProps) {
  const [previewUrl, setPreviewUrl] = useState("");
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      setImageError(false);
      return;
    }

    const url = URL.createObjectURL(file);

    setPreviewUrl(url);
    setImageError(false);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file || !previewUrl) return null;

  const isPdf = file.type === "application/pdf";
  const isImage = file.type.startsWith("image/");

  const fileSize = (file.size / 1024 / 1024).toFixed(2);

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-4">
        <div className="flex min-w-0 items-center gap-2">
          {isPdf ? (
            <FileText size={20} className="shrink-0 text-green-700" />
          ) : (
            <FileImage size={20} className="shrink-0 text-green-700" />
          )}

          <h3 className="font-bold text-gray-900">Prescription Preview</h3>
        </div>

        <a
          href={previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 transition hover:text-green-800"
        >
          <ExternalLink size={16} />
          Open
        </a>
      </div>

      {/* Preview */}
      <div className="flex min-h-64 items-center justify-center bg-gray-50 p-3 sm:p-5">
        {isPdf ? (
          <iframe
            src={previewUrl}
            title="Prescription PDF Preview"
            className="h-[350px] w-full rounded-lg border border-gray-200 bg-white sm:h-[450px]"
          />
        ) : isImage && !imageError ? (
          <img
            src={previewUrl}
            alt="Uploaded prescription preview"
            onError={() => setImageError(true)}
            className="max-h-[450px] max-w-full rounded-lg object-contain"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <AlertCircle size={35} className="text-red-500" />

            <p className="text-sm font-medium text-gray-600">
              Preview is not available for this file.
            </p>
          </div>
        )}
      </div>

      {/* File Details */}
      <div className="flex flex-col gap-3 border-t border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-lg bg-green-50 p-2 text-green-700">
            {isPdf ? <FileText size={20} /> : <FileImage size={20} />}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-gray-800">
              {file.name}
            </p>

            <p className="text-xs text-gray-500">{fileSize} MB</p>
          </div>
        </div>

        <a
          href={previewUrl}
          download={file.name}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-100"
        >
          <Download size={17} />
          Download
        </a>
      </div>
    </div>
  );
}
