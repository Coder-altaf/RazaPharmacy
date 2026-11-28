"use client";
import React, { useState } from "react";

export interface ShippingAddress {
  fullName: string;
  phone: string;
  pincode: string;
  addressLine: string;
  landmark?: string;
  city: string;
  state: string;
  addressType: "Home" | "Work" | "Other";
}

interface AddressFormProps {
  initialData?: Partial<ShippingAddress>;
  onSubmit: (address: ShippingAddress) => void;
}

export const AddressForm: React.FC<AddressFormProps> = ({
  initialData = {},
  onSubmit,
}) => {
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: initialData.fullName || "",
    phone: initialData.phone || "",
    pincode: initialData.pincode || "",
    addressLine: initialData.addressLine || "",
    landmark: initialData.landmark || "",
    city: initialData.city || "",
    state: initialData.state || "",
    addressType: initialData.addressType || "Home",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof ShippingAddress, string>>
  >({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ShippingAddress, string>> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!/^[6-9]\d{9}$/.test(formData.phone))
      newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    if (!/^\d{6}$/.test(formData.pincode))
      newErrors.pincode = "Enter a valid 6-digit Pincode";
    if (!formData.addressLine.trim())
      newErrors.addressLine = "House/Flat no. and street are required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ShippingAddress]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4"
    >
      <h2 className="text-lg font-bold text-gray-800 border-b pb-3">
        Delivery Address
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Patient / Receiver Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Rahul Sharma"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.fullName && (
            <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Mobile Number *
          </label>
          <input
            type="tel"
            name="phone"
            maxLength={10}
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      {/* Address Line */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Flat, House No., Building, Street *
        </label>
        <input
          type="text"
          name="addressLine"
          value={formData.addressLine}
          onChange={handleChange}
          placeholder="House No. 42, Green Park Colony"
          className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        {errors.addressLine && (
          <p className="text-xs text-red-600 mt-1">{errors.addressLine}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Pincode */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pincode *
          </label>
          <input
            type="text"
            name="pincode"
            maxLength={6}
            value={formData.pincode}
            onChange={handleChange}
            placeholder="e.g. 800001"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.pincode && (
            <p className="text-xs text-red-600 mt-1">{errors.pincode}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            City *
          </label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.city && (
            <p className="text-xs text-red-600 mt-1">{errors.city}</p>
          )}
        </div>

        {/* State */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            State *
          </label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="State"
            className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          {errors.state && (
            <p className="text-xs text-red-600 mt-1">{errors.state}</p>
          )}
        </div>
      </div>

      {/* Address Type */}
      <div>
        <span className="block text-sm font-medium text-gray-700 mb-2">
          Save Address As
        </span>
        <div className="flex gap-3">
          {(["Home", "Work", "Other"] as const).map((type) => (
            <button
              type="button"
              key={type}
              onClick={() =>
                setFormData((prev) => ({ ...prev, addressType: type }))
              }
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                formData.addressType === type
                  ? "bg-emerald-50 border-emerald-600 text-emerald-700"
                  : "border-gray-300 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="w-full sm:w-auto px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-lg transition"
        >
          Deliver to this Address
        </button>
      </div>
    </form>
  );
};
