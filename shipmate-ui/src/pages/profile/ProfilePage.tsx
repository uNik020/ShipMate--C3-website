import React, { useEffect, useState } from "react";
import { authservice,type UserProfile } from "../../services/auth/authservice";

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [saving, setSaving] = useState(false);

  // form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    avatarColor: "#F97316",
  });

  useEffect(() => {
    const p = authservice.getProfile();
    if (p) {
      setProfile(p);
      setForm({
        name: p.name,
        email: p.email,
        phone: "",
        address: "",
        avatarColor: p.avatarColor || "#F97316",
      });
    }
  }, []);

  if (!profile) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 dark:text-gray-300">
        Please sign in to view your profile.
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      const updated: UserProfile = {
        ...profile,
        name: form.name,
        email: form.email,
        avatarColor: form.avatarColor,
      };
      localStorage.setItem("shipmate_user", JSON.stringify(updated));
      setProfile(updated);
      setSaving(false);
      alert("Profile updated (demo). Replace with API request.");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition px-4 py-10">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-8">
        
        {/* Header */}
        <div className="flex items-center gap-6 mb-8">
          {/* Avatar */}
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white"
            style={{ background: form.avatarColor }}
          >
            {profile.name.split(" ").map((n) => n[0]).join("")}
          </div>

          <div>
            <h2 className="text-2xl font-bold">Your Profile</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Manage your personal information
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="space-y-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              disabled
              value={form.email}
              className="w-full p-3 rounded-lg bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 cursor-not-allowed text-gray-500"
            />
            <p className="text-xs text-gray-400 mt-1">Email cannot be changed</p>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold mb-1">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Optional"
              value={form.phone}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold mb-1">Address</label>
            <textarea
              name="address"
              rows={3}
              value={form.address}
              placeholder="Optional"
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* Avatar color */}
          <div>
            <label className="block text-sm font-semibold mb-1">Avatar Color</label>
            <input
              type="color"
              name="avatarColor"
              value={form.avatarColor}
              onChange={handleChange}
              className="w-16 h-10 rounded-md cursor-pointer border border-gray-300 dark:border-gray-600"
            />
          </div>

          {/* Role (readonly) */}
          <div>
            <label className="block text-sm font-semibold mb-1">Account Role</label>
            <input
              type="text"
              value={profile.role.toUpperCase()}
              disabled
              className="w-full p-3 rounded-lg bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 cursor-not-allowed text-gray-500"
            />
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 mt-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
