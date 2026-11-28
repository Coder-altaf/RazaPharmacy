import { CheckCircle2, Clock3, Package, Truck, XCircle } from "lucide-react";

export type OrderStatusType =
  | "PLACED"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "OUT_FOR_DELIVERY"
  | "DELIVERED"
  | "CANCELLED";

interface OrderStatusProps {
  status: OrderStatusType;
  className?: string;
}

const statusConfig = {
  PLACED: {
    label: "Order Placed",
    className: "bg-blue-50 text-blue-700",
    icon: Clock3,
  },
  CONFIRMED: {
    label: "Confirmed",
    className: "bg-indigo-50 text-indigo-700",
    icon: CheckCircle2,
  },
  PROCESSING: {
    label: "Processing",
    className: "bg-amber-50 text-amber-700",
    icon: Package,
  },
  SHIPPED: {
    label: "Shipped",
    className: "bg-purple-50 text-purple-700",
    icon: Truck,
  },
  OUT_FOR_DELIVERY: {
    label: "Out for Delivery",
    className: "bg-orange-50 text-orange-700",
    icon: Truck,
  },
  DELIVERED: {
    label: "Delivered",
    className: "bg-emerald-50 text-emerald-700",
    icon: CheckCircle2,
  },
  CANCELLED: {
    label: "Cancelled",
    className: "bg-red-50 text-red-700",
    icon: XCircle,
  },
};

export default function OrderStatus({
  status,
  className = "",
}: OrderStatusProps) {
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${config.className} ${className}`}
    >
      <Icon size={14} />
      {config.label}
    </span>
  );
}
