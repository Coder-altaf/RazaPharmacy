import {
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  ShieldCheck,
} from "lucide-react";

export type PrescriptionStatusType = "pending" | "approved" | "rejected";

interface PrescriptionStatusProps {
  status: PrescriptionStatusType;
  message?: string;
}

const statusConfig = {
  pending: {
    title: "Under Review",
    description:
      "Your prescription has been submitted and is waiting for pharmacist verification.",
    icon: Clock,
    style: "border-yellow-200 bg-yellow-50 text-yellow-800",
    iconStyle: "bg-yellow-100 text-yellow-700",
    label: "Verification Pending",
  },

  approved: {
    title: "Prescription Approved",
    description:
      "Your prescription has been successfully verified by our authorised pharmacist.",
    icon: CheckCircle2,
    style: "border-green-200 bg-green-50 text-green-800",
    iconStyle: "bg-green-100 text-green-700",
    label: "Verification Successful",
  },

  rejected: {
    title: "Prescription Rejected",
    description:
      "Your prescription could not be approved. Please check the reason below or contact our support team.",
    icon: XCircle,
    style: "border-red-200 bg-red-50 text-red-800",
    iconStyle: "bg-red-100 text-red-700",
    label: "Verification Unsuccessful",
  },
};

export default function PrescriptionStatus({
  status,
  message,
}: PrescriptionStatusProps) {
  const current = statusConfig[status];

  const StatusIcon = current.icon;

  return (
    <div
      className={`rounded-2xl border p-5 sm:p-6 ${current.style}`}
      role="status"
      aria-live="polite"
    >
      {/* Status Header */}
      <div className="flex items-start gap-4">
        <div className={`shrink-0 rounded-xl p-3 ${current.iconStyle}`}>
          <StatusIcon size={26} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <h3 className="font-bold">{current.title}</h3>

            <span className="rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide">
              {current.label}
            </span>
          </div>

          <p className="text-sm leading-6">{message || current.description}</p>
        </div>
      </div>

      {/* Verification Information */}
      <div className="mt-5 flex items-center gap-2 border-t border-current/10 pt-4 text-xs font-medium">
        {status === "approved" ? (
          <ShieldCheck size={16} />
        ) : (
          <FileText size={16} />
        )}

        <span>
          {status === "approved"
            ? "Verified by authorised pharmacist"
            : status === "rejected"
              ? "Please review your prescription"
              : "Prescription verification process"}
        </span>
      </div>
    </div>
  );
}
