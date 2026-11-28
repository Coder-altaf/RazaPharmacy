"use client";
import { MapPin, Pencil, Trash2 } from "lucide-react";

export interface CustomerAddress {
  id: string | number;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  type: "Home" | "Work" | "Other";
  isDefault: boolean;
}

interface AddressCardProps {
  address: CustomerAddress;
  onEdit: (address: CustomerAddress) => void;
  onDelete: (id: string | number) => void;
}

export default function AddressCard({
  address,
  onEdit,
  onDelete,
}: AddressCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-3 text-green-700">
            <MapPin size={21} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-bold text-gray-900">{address.name}</h3>

              <span className="rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600">
                {address.type}
              </span>

              {address.isDefault && (
                <span className="rounded-md bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                  Default
                </span>
              )}
            </div>

            <p className="mt-1 text-sm text-gray-500">{address.phone}</p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-gray-600">
        {address.address}, {address.city}, {address.state} - {address.pincode}
      </p>

      <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">
        <button
          type="button"
          onClick={() => onEdit(address)}
          className="flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
        >
          <Pencil size={16} />
          Edit
        </button>

        <button
          type="button"
          onClick={() => onDelete(address.id)}
          className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
