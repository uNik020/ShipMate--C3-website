// src/pages/pickup/BookPickupPage.tsx
import React, { useState } from "react";

export default function BookPickupPage() {
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    senderName: "",
    senderPhone: "",
    pickupAddress: "",
    weight: "",
    length: "",
    width: "",
    height: "",
    instructions: "",
    pickupDate: "",
    pickupTime: "",
    courier: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!form.senderName || !form.senderPhone || !form.pickupAddress) {
      alert("Please fill all required fields.");
      return;
    }

    setSaving(true);
    setTimeout(() => {
      alert("Pickup request submitted (Demo). Connect API later.");
      setSaving(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4 py-10 transition">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 shadow-md rounded-xl p-8 border border-gray-200 dark:border-gray-700">

        <h1 className="text-3xl font-bold mb-2">Book a Pickup</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Schedule a courier to pick up your package.
        </p>

        <div className="space-y-8">

          {/* Sender Details */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Sender Details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input
                  type="text"
                  name="senderName"
                  placeholder="John Doe"
                  value={form.senderName}
                  onChange={handleChange}
                  className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone Number *</label>
                <input
                  type="tel"
                  name="senderPhone"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.senderPhone}
                  onChange={handleChange}
                  className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Pickup Address *</label>
                <textarea
                  name="pickupAddress"
                  rows={3}
                  placeholder="Your full pickup location"
                  value={form.pickupAddress}
                  onChange={handleChange}
                  className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Package Details */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Package Details</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  placeholder="e.g. 2.5"
                  value={form.weight}
                  onChange={handleChange}
                  className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Dimensions grouped */}
              <div>
                <label className="block text-sm font-medium mb-1">Dimensions (cm)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="length"
                    placeholder="L"
                    value={form.length}
                    onChange={handleChange}
                    className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="number"
                    name="width"
                    placeholder="W"
                    value={form.width}
                    onChange={handleChange}
                    className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="number"
                    name="height"
                    placeholder="H"
                    value={form.height}
                    onChange={handleChange}
                    className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Special Instructions</label>
              <textarea
                name="instructions"
                rows={3}
                placeholder="Optional notes for courier"
                value={form.instructions}
                onChange={handleChange}
                className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          {/* Pickup Timing */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Pickup Schedule</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Date *</label>
                <input
                  type="date"
                  name="pickupDate"
                  value={form.pickupDate}
                  onChange={handleChange}
                  className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Pickup Time *</label>
                <input
                  type="time"
                  name="pickupTime"
                  value={form.pickupTime}
                  onChange={handleChange}
                  className="placeholder-gray-400 w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>

          {/* Courier Selection */}
          <div>
            <h2 className="text-xl font-semibold mb-3">Select Courier</h2>
            <select
              name="courier"
              value={form.courier}
              onChange={handleChange}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Choose a courier</option>
              <option value="FedEx">FedEx</option>
              <option value="EVRi">EVRi</option>
              <option value="InPost">InPost</option>
              <option value="Bluedart">Bluedart</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition disabled:opacity-60"
          >
            {saving ? "Submitting..." : "Confirm Pickup"}
          </button>

        </div>
      </div>
    </div>
  );
}
