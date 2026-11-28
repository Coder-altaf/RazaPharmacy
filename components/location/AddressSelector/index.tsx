"use client";

import { useState } from "react";
import {
  MapPin,
  Plus,
  Trash2,
  Check,
  Home,
  BriefcaseBusiness,
  MapPinned,
} from "lucide-react";

import {
  useLocationContext,
  type DeliveryAddress,
} from "@/context/LocationContext";

export default function AddressSelector() {
  const {
    addresses,
    selectedAddress,
    selectAddress,
    addAddress,
    removeAddress,
    isLoaded,
  } = useLocationContext();

  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    label: "Home" as DeliveryAddress["label"],
    address: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [error, setError] = useState("");

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]:
        field === "pincode" ? value.replace(/\D/g, "").slice(0, 6) : value,
    }));
  };

  const handleAddAddress = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !/^[6-9]\d{9}$/.test(form.phone) ||
      !form.address.trim() ||
      !form.city.trim() ||
      !form.state.trim() ||
      !/^\d{6}$/.test(form.pincode)
    ) {
      setError(
        "Please enter valid name, 10-digit mobile, address and pincode.",
      );
      return;
    }

    const newAddress: DeliveryAddress = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      phone: form.phone,
      label: form.label,
      address: form.address.trim(),
      landmark: form.landmark.trim(),
      city: form.city.trim(),
      state: form.state.trim(),
      pincode: form.pincode,
    };

    addAddress(newAddress);

    setForm({
      name: "",
      phone: "",
      label: "Home",
      address: "",
      landmark: "",
      city: "",
      state: "",
      pincode: "",
    });

    setShowForm(false);
  };

  const getAddressIcon = (label: DeliveryAddress["label"]) => {
    if (label === "Home") return Home;
    if (label === "Office") return BriefcaseBusiness;
    return MapPinned;
  };

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center gap-2 py-10 text-sm text-gray-500">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
        Loading saved addresses...
      </div>
    );
  }

  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Delivery Address</h2>

          <p className="mt-1 text-sm text-gray-500">
            Select where you want your order delivered.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowForm(!showForm);
            setError("");
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
        >
          <Plus size={16} />
          Add Address
        </button>
      </div>

      {addresses.length === 0 && !showForm && (
        <div className="rounded-xl bg-gray-50 px-4 py-8 text-center">
          <MapPin className="mx-auto text-gray-400" size={30} />

          <p className="mt-3 text-sm font-semibold text-gray-700">
            No saved address
          </p>

          <p className="mt-1 text-xs text-gray-500">
            Add your delivery address to continue.
          </p>
        </div>
      )}

      <div className="space-y-3">
        {addresses.map((address) => {
          const selected = selectedAddress?.id === address.id;
          const Icon = getAddressIcon(address.label);

          return (
            <div
              key={address.id}
              className={`relative rounded-xl border p-4 transition ${
                selected
                  ? "border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-100"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <button
                type="button"
                onClick={() => selectAddress(address.id)}
                aria-pressed={selected}
                className="flex w-full gap-3 text-left"
              >
                <div
                  className={`mt-0.5 rounded-lg p-2 ${
                    selected
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1 pr-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      {address.name}
                    </span>

                    <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-600">
                      {address.label}
                    </span>

                    {selected && (
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                        Selected
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-xs text-gray-600">{address.phone}</p>

                  <p className="mt-2 text-sm leading-5 text-gray-600">
                    {address.address}
                    {address.landmark ? `, ${address.landmark}` : ""},{" "}
                    {address.city}, {address.state} - {address.pincode}
                  </p>
                </div>

                <div
                  className={`absolute right-4 top-4 flex h-5 w-5 items-center justify-center rounded-full border ${
                    selected
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-gray-300"
                  }`}
                >
                  {selected && <Check size={13} />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => removeAddress(address.id)}
                aria-label={`Delete ${address.label} address`}
                className="mt-3 ml-12 inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
              >
                <Trash2 size={14} />
                Remove Address
              </button>
            </div>
          );
        })}
      </div>

      {showForm && (
        <form
          onSubmit={handleAddAddress}
          className="mt-5 space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-4"
        >
          <h3 className="font-bold text-gray-900">Add New Address</h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={form.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Full name"
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
            />

            <input
              required
              value={form.phone}
              onChange={(e) =>
                handleChange(
                  "phone",
                  e.target.value.replace(/\D/g, "").slice(0, 10),
                )
              }
              placeholder="Mobile number"
              inputMode="numeric"
              maxLength={10}
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Address Type
            </label>

            <div className="grid grid-cols-3 gap-2">
              {(["Home", "Office", "Other"] as const).map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleChange("label", label)}
                  className={`rounded-xl border px-3 py-2 text-sm font-semibold ${
                    form.label === label
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-gray-200 bg-white text-gray-600"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            required
            value={form.address}
            onChange={(e) => handleChange("address", e.target.value)}
            placeholder="House number, street, area"
            rows={2}
            className="w-full resize-none rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
          />

          <input
            value={form.landmark}
            onChange={(e) => handleChange("landmark", e.target.value)}
            placeholder="Landmark (optional)"
            className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={form.city}
              onChange={(e) => handleChange("city", e.target.value)}
              placeholder="City"
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
            />

            <input
              required
              value={form.state}
              onChange={(e) => handleChange("state", e.target.value)}
              placeholder="State"
              className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
            />
          </div>

          <input
            required
            value={form.pincode}
            onChange={(e) => handleChange("pincode", e.target.value)}
            placeholder="6-digit pincode"
            inputMode="numeric"
            maxLength={6}
            className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-emerald-500"
          />

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-xs text-red-600">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setError("");
              }}
              className="flex-1 rounded-xl border border-gray-200 bg-white py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-emerald-600 py-2.5 text-sm font-bold text-white hover:bg-emerald-700"
            >
              Save Address
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
