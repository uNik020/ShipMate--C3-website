// src/pages/profile/ChangePasswordPage.tsx
import React, { useState } from "react";
import { authservice } from "../../services/auth/authservice";

export default function ChangePasswordPage() {
  const profile = authservice.getProfile();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  if (!profile) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 dark:text-gray-300">
        Please sign in to change your password.
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (form.newPassword !== form.confirmNewPassword) {
      alert("New password and confirmation do not match.");
      return;
    }

    if (form.newPassword.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // Demo password update
    setSaving(true);
    setTimeout(() => {
      alert("Password successfully updated (demo).\nReplace this with a real API request.");
      setForm({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      setSaving(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition px-4 py-10">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-8">
        
        {/* Header */}
        <h2 className="text-2xl font-bold mb-2">Change Password</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
          For your security, choose a strong new password.
        </p>

        {/* Form */}
        <div className="space-y-6">
          {/* Current Password */}
          <div>
            <label className="block text-sm font-semibold mb-1">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              placeholder="Enter current password"
              value={form.currentPassword}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-700 
                         border border-gray-300 dark:border-gray-600
                         focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-semibold mb-1">New Password</label>
            <input
              type="password"
              name="newPassword"
              placeholder="Enter new password"
              value={form.newPassword}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-700 
                         border border-gray-300 dark:border-gray-600
                         focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* Confirm New Password */}
          <div>
            <label className="block text-sm font-semibold mb-1">Confirm New Password</label>
            <input
              type="password"
              name="confirmNewPassword"
              placeholder="Re-enter new password"
              value={form.confirmNewPassword}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-gray-50 dark:bg-gray-700 
                         border border-gray-300 dark:border-gray-600
                         focus:ring-2 focus:ring-orange-500 outline-none"
            />
          </div>

          {/* Save Changes */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-3 mt-3 bg-orange-500 hover:bg-orange-600 text-white 
                       font-semibold rounded-lg transition disabled:opacity-60"
          >
            {saving ? "Updating..." : "Update Password"}
          </button>
        </div>
      </div>
    </div>
  );
}
