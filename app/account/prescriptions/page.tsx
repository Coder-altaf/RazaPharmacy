import Link from "next/link";

import {
  FileText,
  Upload,
  ShieldCheck,
  Clock,
  ClipboardCheck,
  ArrowRight,
} from "lucide-react";

export default function PrescriptionsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-gray-900">
          My Prescriptions
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage your uploaded prescriptions.
        </p>
      </div>

      {/* Upload Prescription Card */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
          <FileText size={30} />
        </div>

        <div className="mx-auto mt-5 max-w-md text-center">
          <h3 className="text-lg font-extrabold text-gray-900">
            No Prescriptions Found
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            You haven't uploaded any prescriptions yet. Upload your doctor's
            prescription to order prescription-based medicines from Mediheal.
          </p>

          <Link
            href="/prescription-upload"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"
          >
            <Upload size={18} />
            Upload Prescription
          </Link>
        </div>
      </div>

      {/* Information Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <ShieldCheck size={22} />
            </div>

            <h3 className="font-bold text-gray-900">Secure Upload</h3>
          </div>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Your prescription documents are handled securely and used for
            medicine verification.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <Clock size={22} />
            </div>

            <h3 className="font-bold text-gray-900">Pharmacist Verification</h3>
          </div>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            Our pharmacist will review your prescription before approving
            eligible medicine orders.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
        <h3 className="font-extrabold text-gray-900">How It Works</h3>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <Upload size={21} />
            </div>

            <h4 className="mt-3 text-sm font-bold text-gray-900">
              1. Upload Prescription
            </h4>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              Upload a clear image or PDF of your prescription.
            </p>
          </div>

          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ClipboardCheck size={21} />
            </div>

            <h4 className="mt-3 text-sm font-bold text-gray-900">
              2. Verification
            </h4>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              A qualified pharmacist reviews your prescription.
            </p>
          </div>

          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <ArrowRight size={21} />
            </div>

            <h4 className="mt-3 text-sm font-bold text-gray-900">
              3. Continue Shopping
            </h4>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              Proceed with eligible medicines after approval.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
