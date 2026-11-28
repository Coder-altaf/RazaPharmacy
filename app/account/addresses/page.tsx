"use client";

import { useState } from "react";
import { Plus, MapPin } from "lucide-react";
import toast from "react-hot-toast";

import AddressCard, {
  type CustomerAddress,
} from "@/components/account/AddressCard";

import {
  useLocationContext,
  type DeliveryAddress,
} from "@/context/LocationContext";

export default function AddressesPage() {
  const { addresses, addAddress, removeAddress, selectedAddress, isLoaded } =
    useLocationContext();

  const [showForm, setShowForm] = useState(false);

  const [editingAddress, setEditingAddress] = useState<CustomerAddress | null>(
    null,
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    type: "Home" as "Home" | "Work",
  });

  // Convert context addresses into AddressCard format
  const accountAddresses: CustomerAddress[] = addresses.map((item) => ({
    id: item.id,
    name: item.name,
    phone: item.phone,
    address: item.address,
    city: item.city,
    state: item.state,
    pincode: item.pincode,
    type: item.label === "Office" ? "Work" : "Home",
    isDefault: selectedAddress?.id === item.id,
  }));

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      type: "Home",
    });

    setEditingAddress(null);
    setShowForm(false);
  };

  // Open add form
  const handleAdd = () => {
    setEditingAddress(null);

    setFormData({
      name: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      type: "Home",
    });

    setShowForm(true);
  };

  // Open edit form
  const handleEdit = (address: CustomerAddress) => {
    const originalAddress = addresses.find(
      (item) => String(item.id) === String(address.id),
    );

    if (!originalAddress) {
      toast.error("Address not found.");
      return;
    }

    setEditingAddress(address);

    setFormData({
      name: originalAddress.name,
      phone: originalAddress.phone,
      address: originalAddress.address,
      city: originalAddress.city,
      state: originalAddress.state,
      pincode: originalAddress.pincode,
      type: originalAddress.label === "Office" ? "Work" : "Home",
    });

    setShowForm(true);
  };

  // Delete address
  const handleDelete = (id: string | number) => {
    const originalAddress = addresses.find(
      (item) => String(item.id) === String(id),
    );

    if (!originalAddress) {
      toast.error("Address not found.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this address?",
    );

    if (!confirmed) return;

    removeAddress(originalAddress.id);

    toast.success("Address deleted successfully!");
  };

  // Save or update address
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.state.trim() ||
      !formData.pincode.trim()
    ) {
      toast.error("Please fill all fields.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      toast.error("Please enter a valid 6-digit pincode.");
      return;
    }

    const newAddress: DeliveryAddress = {
      id: editingAddress ? String(editingAddress.id) : crypto.randomUUID(),

      name: formData.name.trim(),
      phone: formData.phone.trim(),

      label: formData.type === "Work" ? "Office" : "Home",

      address: formData.address.trim(),
      city: formData.city.trim(),
      state: formData.state.trim(),
      pincode: formData.pincode.trim(),
    };

    addAddress(newAddress);

    if (editingAddress) {
      toast.success("Address updated successfully!");
    } else {
      toast.success("Address added successfully!");
    }

    resetForm();
  };

  // Wait until saved addresses are loaded
  if (!isLoaded) {
    return (
      <div className="flex justify-center py-12">
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-green-700 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">
            Saved Addresses
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your delivery addresses.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-800"
        >
          <Plus size={18} />
          Add Address
        </button>
      </div>

      {/* Address Form */}
      {showForm && (
        <div className="mb-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3 text-green-700">
              <MapPin size={22} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                {editingAddress ? "Edit Address" : "Add New Address"}
              </h3>

              <p className="text-xs text-gray-500">
                Enter your delivery information.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  name: "name",
                  label: "Full Name",
                  placeholder: "Enter full name",
                },
                {
                  name: "phone",
                  label: "Mobile Number",
                  placeholder: "10-digit mobile number",
                },
                {
                  name: "city",
                  label: "City",
                  placeholder: "Enter city",
                },
                {
                  name: "state",
                  label: "State",
                  placeholder: "Enter state",
                },
                {
                  name: "pincode",
                  label: "Pincode",
                  placeholder: "6-digit pincode",
                },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    {field.label}
                  </label>

                  <input
                    type="text"
                    required
                    maxLength={
                      field.name === "phone"
                        ? 10
                        : field.name === "pincode"
                          ? 6
                          : undefined
                    }
                    inputMode={
                      field.name === "phone" || field.name === "pincode"
                        ? "numeric"
                        : "text"
                    }
                    value={formData[field.name as keyof typeof formData]}
                    onChange={(e) => {
                      const value =
                        field.name === "phone" || field.name === "pincode"
                          ? e.target.value.replace(/\D/g, "")
                          : e.target.value;

                      setFormData((previous) => ({
                        ...previous,
                        [field.name]:
                          field.name === "phone"
                            ? value.slice(0, 10)
                            : field.name === "pincode"
                              ? value.slice(0, 6)
                              : value,
                      }));
                    }}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-100"
                  />
                </div>
              ))}

              {/* Address Type */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Address Type
                </label>

                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData((previous) => ({
                      ...previous,
                      type: e.target.value as "Home" | "Work",
                    }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-600"
                >
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                </select>
              </div>
            </div>

            {/* Complete Address */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Complete Address
              </label>

              <textarea
                required
                rows={3}
                value={formData.address}
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    address: e.target.value,
                  }))
                }
                placeholder="House number, street, area, landmark..."
                className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
              />
            </div>

            {/* Form Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="submit"
                className="rounded-xl bg-green-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-800"
              >
                {editingAddress ? "Update Address" : "Save Address"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Address List */}
      {accountAddresses.length > 0 ? (
        <div className="grid gap-4 xl:grid-cols-2">
          {accountAddresses.map((address) => (
            <AddressCard
              key={String(address.id)}
              address={address}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-700">
            <MapPin size={28} />
          </div>

          <h3 className="mt-4 font-bold text-gray-900">No Saved Addresses</h3>

          <p className="mt-2 text-sm text-gray-500">
            Add your delivery address to make checkout easier.
          </p>

          <button
            type="button"
            onClick={handleAdd}
            className="mt-5 rounded-xl bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
          >
            Add Your First Address
          </button>
        </div>
      )}
    </div>
  );
}
