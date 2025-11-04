import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    location: "",
    length: "",
    unit: "cm",
    weight: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/compare"); // Later we’ll pass state or query params here
  };

  return (
    <section className="flex flex-col justify-center items-center min-h-96 bg-white dark:bg-gray-900 transition-colors duration-300 px-4">
      <div className="max-w-4xl w-full text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-4">
          Welcome to Shipmate
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Compare courier services instantly. Save time, money, and effort.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-50 dark:bg-gray-800 shadow-md rounded-2xl p-6 w-full max-w-4xl flex flex-col md:flex-row gap-4 md:gap-3"
      >
        {/* Location Dropdown */}
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">
            Pickup / Destination
          </label>
          <select
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="">Select City</option>
            <option value="mumbai">Mumbai</option>
            <option value="pune">Pune</option>
            <option value="bangalore">Bangalore</option>
            <option value="delhi">Delhi</option>
          </select>
        </div>

        {/* Parcel Length + Unit */}
        <div className="flex flex-1 gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">
              Length
            </label>
            <input
              type="number"
              name="length"
              placeholder="Enter length"
              value={form.length}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">
              Unit
            </label>
            <select
              name="unit"
              value={form.unit}
              onChange={handleChange}
              className="border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="cm">cm</option>
              <option value="m">m</option>
            </select>
          </div>
        </div>

        {/* Weight */}
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-200">
            Weight (kg)
          </label>
          <input
            type="number"
            name="weight"
            placeholder="e.g. 2.5"
            value={form.weight}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 dark:border-gray-600 rounded-lg p-2.5 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Submit Button */}
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full md:w-auto px-6 py-3 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            Get a Quote
          </button>
        </div>
      </form>
    </section>
  );
}
