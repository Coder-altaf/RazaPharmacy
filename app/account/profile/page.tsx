"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ProfileForm, {
  type CustomerProfile,
} from "@/components/account/ProfileForm";

import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user, updateUser, isLoading } = useAuth();

  const [profile, setProfile] = useState<CustomerProfile>({
    fullName: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleSave = (data: CustomerProfile) => {
    if (!user) {
      toast.error("Please login first.");
      return;
    }

    try {
      updateUser({
        name: data.fullName.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
      });

      setProfile(data);

      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Unable to update profile.");
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[250px] items-center justify-center">
        <p className="text-sm text-gray-500">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
        <h2 className="text-lg font-bold text-gray-900">Login Required</h2>

        <p className="mt-2 text-sm text-gray-500">
          Please login to view and update your profile.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-extrabold text-gray-900">My Profile</h2>

        <p className="mt-1 text-sm text-gray-500">
          Update your personal details.
        </p>
      </div>

      <ProfileForm initialData={profile} onSave={handleSave} />
    </div>
  );
}
