"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, FileCheck, ShieldCheck } from "lucide-react";

import PrescriptionUpload from "@/components/prescription/PrescriptionUpload";
import PrescriptionPreview from "@/components/prescription/PrescriptionPreview";
import PrescriptionStatus, {
  type PrescriptionStatusType,
} from "@/components/prescription/PrescriptionStatus";

export default function PrescriptionUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploaded, setUploaded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Demo status. Real status backend API se aayega.
  const status: PrescriptionStatusType = "pending";

  // Handle file selection
  const handleUpload = (selectedFile: File) => {
    setFile(selectedFile);
    setUploaded(false);
    setIsSubmitting(false);
  };

  // Handle prescription submission
  const handleSubmit = () => {
    if (!file || isSubmitting || uploaded) return;

    // Actual API integration pending.
    setIsSubmitting(true);

    // Demo submission only.
    setUploaded(true);
    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-700"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-100 p-3 text-green-700">
              <FileCheck size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
                Upload Prescription
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Upload your doctor&apos;s prescription for verification.
              </p>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            <PrescriptionUpload onUpload={handleUpload} />

            {file && (
              <>
                <PrescriptionPreview file={file} />

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={uploaded || isSubmitting}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-bold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting
                    ? "Submitting..."
                    : uploaded
                      ? "Prescription Submitted (Demo)"
                      : "Submit Prescription"}
                </button>
              </>
            )}

            {/* Submission Status */}
            {uploaded && (
              <div className="mt-6">
                <PrescriptionStatus status={status} />

                <p className="mt-3 text-center text-xs text-amber-600">
                  Demo submission only. Your prescription has not been sent to
                  the pharmacy server.
                </p>
              </div>
            )}
          </div>

          {/* Information Section */}
          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5">
            <div className="flex items-center gap-2 text-green-700">
              <ShieldCheck size={22} />
              <h2 className="font-bold text-gray-900">Upload Guidelines</h2>
            </div>

            <ul className="mt-5 space-y-4 text-sm leading-6 text-gray-600">
              <li>• Upload a clear and readable prescription.</li>
              <li>• Doctor&apos;s name and details should be visible.</li>
              <li>• Prescription date should be readable.</li>
              <li>• Accepted formats: JPG, PNG and PDF.</li>
              <li>• Maximum file size: 5 MB.</li>
            </ul>

            <div className="mt-6 rounded-xl bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-800">
                Pharmacist Verification
              </p>

              <p className="mt-2 text-xs leading-5 text-blue-700">
                Prescription-required medicines will be processed only after
                verification by an authorised pharmacist.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
