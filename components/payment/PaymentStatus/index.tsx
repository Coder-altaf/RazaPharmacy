import { CheckCircle2, XCircle, Clock, LoaderCircle, Info } from "lucide-react";

export type PaymentStatusType =
  | "SUCCESS"
  | "FAILED"
  | "PENDING"
  | "PROCESSING"
  | "INFO";

interface PaymentStatusProps {
  status: PaymentStatusType;
  message: string;
}

const statusConfig = {
  SUCCESS: {
    title: "Payment Successful",
    icon: CheckCircle2,
    className: "border-green-200 bg-green-50 text-green-700",
  },
  FAILED: {
    title: "Payment Failed",
    icon: XCircle,
    className: "border-red-200 bg-red-50 text-red-700",
  },
  PENDING: {
    title: "Payment Pending",
    icon: Clock,
    className: "border-yellow-200 bg-yellow-50 text-yellow-700",
  },
  PROCESSING: {
    title: "Processing Payment",
    icon: LoaderCircle,
    className: "border-blue-200 bg-blue-50 text-blue-700",
  },
  INFO: {
    title: "Payment Information",
    icon: Info,
    className: "border-gray-200 bg-gray-50 text-gray-700",
  },
};

export default function PaymentStatus({ status, message }: PaymentStatusProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div
      className={`flex items-start gap-3 rounded-xl border p-4 ${config.className}`}
    >
      <Icon size={22} className="mt-0.5 shrink-0" />

      <div>
        <h3 className="text-sm font-bold">{config.title}</h3>
        <p className="mt-1 text-sm">{message}</p>
      </div>
    </div>
  );
}
