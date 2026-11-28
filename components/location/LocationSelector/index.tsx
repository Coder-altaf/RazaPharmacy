"use client";

import { useState } from "react";
import { MapPin, Navigation, ChevronDown, X, Loader2 } from "lucide-react";

import { useLocationContext } from "@/context/LocationContext";

export default function LocationSelector() {
  const { location, setLocation } = useLocationContext();

  const [open, setOpen] = useState(false);
  const [city, setCity] = useState(location?.city ?? "");
  const [state, setState] = useState(location?.state ?? "");
  const [pincode, setPincode] = useState(location?.pincode ?? "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = () => {
    setError("");

    if (!city.trim() || !state.trim() || !/^\d{6}$/.test(pincode)) {
      setError("Please enter valid city, state and 6-digit pincode.");
      return;
    }

    setLocation({
      city: city.trim(),
      state: state.trim(),
      pincode,
    });

    setOpen(false);
  };

  const handleCurrentLocation = () => {
    setError("");

    if (!navigator.geolocation) {
      setError("Location is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;

          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`,
          );

          if (!response.ok) {
            throw new Error("Unable to detect your location.");
          }

          const data = await response.json();
          const address = data.address || {};

          const detectedCity =
            address.city ||
            address.town ||
            address.village ||
            address.county ||
            "";

          const detectedState = address.state || "";
          const detectedPincode = address.postcode || "";

          setCity(detectedCity);
          setState(detectedState);
          setPincode(detectedPincode);

          if (
            detectedCity &&
            detectedState &&
            /^\d{6}$/.test(detectedPincode)
          ) {
            setLocation({
              city: detectedCity,
              state: detectedState,
              pincode: detectedPincode,
            });

            setOpen(false);
          } else {
            setError(
              "Location detected, but address details are incomplete. Please enter them manually.",
            );
          }
        } catch {
          setError("Unable to fetch address. Please enter it manually.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        setError("Location permission denied or unavailable.");
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
      },
    );
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-gray-100"
      >
        <MapPin size={19} className="text-emerald-600" />

        <div className="hidden sm:block">
          <p className="text-[10px] text-gray-500">Deliver to</p>

          <p className="max-w-[150px] truncate text-xs font-bold text-gray-800">
            {location
              ? `${location.city}, ${location.pincode}`
              : "Select Location"}
          </p>
        </div>

        <ChevronDown size={15} className="text-gray-500" />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close location popup"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-black/20"
          />

          <div className="absolute left-0 top-full z-50 mt-3 w-[min(340px,calc(100vw-24px))] rounded-2xl border border-gray-100 bg-white p-5 shadow-2xl sm:left-auto sm:right-0">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Select Delivery Location
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  Check product availability in your area.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-gray-500 hover:bg-gray-100"
              >
                <X size={18} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleCurrentLocation}
              disabled={loading}
              className="mb-4 flex w-full items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-left transition hover:bg-emerald-100 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={19} className="animate-spin text-emerald-600" />
              ) : (
                <Navigation size={19} className="text-emerald-600" />
              )}

              <div>
                <p className="text-sm font-bold text-emerald-800">
                  {loading
                    ? "Detecting location..."
                    : "Use my current location"}
                </p>

                <p className="mt-0.5 text-xs text-emerald-700">
                  Allow browser location access
                </p>
              </div>
            </button>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-600">
                  City
                </label>

                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Enter city"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-600">
                  State
                </label>

                <input
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  placeholder="Enter state"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-gray-600">
                  Pincode
                </label>

                <input
                  value={pincode}
                  onChange={(e) =>
                    setPincode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="6-digit pincode"
                  inputMode="numeric"
                  maxLength={6}
                  className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>
            </div>

            {error && (
              <p className="mt-3 rounded-lg bg-red-50 p-2.5 text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={handleSave}
              disabled={loading}
              className="mt-4 w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-50"
            >
              Save Location
            </button>
          </div>
        </>
      )}
    </div>
  );
}
