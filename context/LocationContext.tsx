"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { useAuth } from "@/context/AuthContext";

export interface UserLocation {
  city: string;
  state: string;
  pincode: string;
}

export interface DeliveryAddress {
  id: string;
  name: string;
  phone: string;
  label: "Home" | "Office" | "Other";
  address: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
}

interface LocationContextType {
  location: UserLocation | null;
  setLocation: (location: UserLocation) => void;

  addresses: DeliveryAddress[];
  addAddress: (address: DeliveryAddress) => void;

  selectedAddress: DeliveryAddress | null;
  selectAddress: (id: string) => void;
  removeAddress: (id: string) => void;

  isLoaded: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(
  undefined,
);

export function LocationProvider({ children }: { children: ReactNode }) {
  const { user, isLoading: authLoading } = useAuth();

  // Har user ki alag storage key
  const userKey = user ? String(user.id) : "guest";

  const STORAGE_KEYS = {
    location: `mediheal-location-${userKey}`,
    addresses: `mediheal-addresses-${userKey}`,
    selectedAddress: `mediheal-selected-address-${userKey}`,
  };

  const [location, setLocationState] = useState<UserLocation | null>(null);

  const [addresses, setAddresses] = useState<DeliveryAddress[]>([]);

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );

  // Data kis user ke liye load hua hai
  const [loadedUserKey, setLoadedUserKey] = useState<string | null>(null);

  const isLoaded = !authLoading && loadedUserKey === userKey;

  // Validate saved address
  const isValidAddress = (item: unknown): item is DeliveryAddress => {
    if (!item || typeof item !== "object") return false;

    const address = item as DeliveryAddress;

    return (
      typeof address.id === "string" &&
      typeof address.name === "string" &&
      typeof address.phone === "string" &&
      ["Home", "Office", "Other"].includes(address.label) &&
      typeof address.address === "string" &&
      typeof address.city === "string" &&
      typeof address.state === "string" &&
      typeof address.pincode === "string"
    );
  };

  // Load current user's data
  useEffect(() => {
    if (authLoading) return;

    setLoadedUserKey(null);

    try {
      const savedLocation = localStorage.getItem(STORAGE_KEYS.location);
      const savedAddresses = localStorage.getItem(STORAGE_KEYS.addresses);
      const savedSelectedId = localStorage.getItem(
        STORAGE_KEYS.selectedAddress,
      );

      let parsedAddresses: DeliveryAddress[] = [];

      if (savedAddresses) {
        const parsed: unknown = JSON.parse(savedAddresses);

        if (Array.isArray(parsed)) {
          parsedAddresses = parsed.filter(isValidAddress);
        }
      }

      let parsedLocation: UserLocation | null = null;

      if (savedLocation) {
        const parsed: unknown = JSON.parse(savedLocation);

        if (
          parsed &&
          typeof parsed === "object" &&
          "city" in parsed &&
          "state" in parsed &&
          "pincode" in parsed &&
          typeof parsed.city === "string" &&
          typeof parsed.state === "string" &&
          typeof parsed.pincode === "string"
        ) {
          parsedLocation = parsed as UserLocation;
        }
      }

      setAddresses(parsedAddresses);
      setLocationState(parsedLocation);

      const validSelectedId =
        savedSelectedId &&
        parsedAddresses.some((address) => address.id === savedSelectedId)
          ? savedSelectedId
          : (parsedAddresses[0]?.id ?? null);

      setSelectedAddressId(validSelectedId);

      // Data load complete
      setLoadedUserKey(userKey);
    } catch (error) {
      console.error("Unable to load saved address data:", error);

      setAddresses([]);
      setLocationState(null);
      setSelectedAddressId(null);
      setLoadedUserKey(userKey);
    }
  }, [authLoading, userKey]);

  // Automatically sync location with selected address
  useEffect(() => {
    if (!isLoaded) return;

    const selected = addresses.find(
      (address) => address.id === selectedAddressId,
    );

    if (selected) {
      setLocationState({
        city: selected.city,
        state: selected.state,
        pincode: selected.pincode,
      });
    } else if (addresses.length === 0) {
      setLocationState(null);
    }
  }, [isLoaded, addresses, selectedAddressId]);

  // Save data only for the currently loaded user
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));

      if (selectedAddressId) {
        localStorage.setItem(STORAGE_KEYS.selectedAddress, selectedAddressId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.selectedAddress);
      }

      if (location) {
        localStorage.setItem(STORAGE_KEYS.location, JSON.stringify(location));
      } else {
        localStorage.removeItem(STORAGE_KEYS.location);
      }
    } catch (error) {
      console.error("Unable to save address data:", error);
    }
  }, [isLoaded, addresses, selectedAddressId, location, userKey]);

  // Update delivery location
  const setLocation = (newLocation: UserLocation) => {
    if (!isLoaded) return;

    setLocationState(newLocation);
  };

  // Add or update address
  const addAddress = (newAddress: DeliveryAddress) => {
    if (!isLoaded) return;

    setAddresses((previousAddresses) => {
      const exists = previousAddresses.some(
        (item) => item.id === newAddress.id,
      );

      if (exists) {
        return previousAddresses.map((item) =>
          item.id === newAddress.id ? newAddress : item,
        );
      }

      return [newAddress, ...previousAddresses];
    });

    setSelectedAddressId(newAddress.id);

    setLocationState({
      city: newAddress.city,
      state: newAddress.state,
      pincode: newAddress.pincode,
    });
  };

  // Select address
  const selectAddress = (id: string) => {
    if (!isLoaded) return;

    const address = addresses.find((item) => item.id === id);

    if (!address) return;

    setSelectedAddressId(id);

    setLocationState({
      city: address.city,
      state: address.state,
      pincode: address.pincode,
    });
  };

  // Remove address
  const removeAddress = (id: string) => {
    if (!isLoaded) return;

    const remainingAddresses = addresses.filter((item) => item.id !== id);

    setAddresses(remainingAddresses);

    if (selectedAddressId === id) {
      const nextAddress = remainingAddresses[0] ?? null;

      setSelectedAddressId(nextAddress?.id ?? null);

      if (nextAddress) {
        setLocationState({
          city: nextAddress.city,
          state: nextAddress.state,
          pincode: nextAddress.pincode,
        });
      } else {
        setLocationState(null);
      }
    }
  };

  const selectedAddress =
    addresses.find((item) => item.id === selectedAddressId) ?? null;

  return (
    <LocationContext.Provider
      value={{
        location,
        setLocation,
        addresses,
        addAddress,
        selectedAddress,
        selectAddress,
        removeAddress,
        isLoaded,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const context = useContext(LocationContext);

  if (!context) {
    throw new Error("useLocationContext must be used inside LocationProvider");
  }

  return context;
}
