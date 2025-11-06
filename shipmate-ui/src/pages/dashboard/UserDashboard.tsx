import { useEffect, useState } from "react";
import { authservice,type UserProfile } from "../../services/auth/authservice";
import { Link } from "react-router-dom";

type Shipment = {
  id: string;
  courier: string;
  status: "Pending" | "In Transit" | "Delivered" | "Cancelled";
  date: string;
  trackingId: string;
};

const demoShipments: Shipment[] = [
  {
    id: "S1001",
    courier: "FedEx",
    status: "Delivered",
    date: "Nov 3, 2025",
    trackingId: "FDX-2943812",
  },
  {
    id: "S1002",
    courier: "EVRi",
    status: "In Transit",
    date: "Nov 5, 2025",
    trackingId: "EVR-8821743",
  },
  {
    id: "S1003",
    courier: "InPost",
    status: "Pending",
    date: "Nov 6, 2025",
    trackingId: "INP-5538294",
  },
];

export default function UserDashboard() {
  const [profile, setProfile] = useState<UserProfile | null>(authservice.getProfile());

  useEffect(() => {
    setProfile(authservice.getProfile());
  }, []);

  if (!profile) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 dark:text-gray-300">
        Please sign in to view your dashboard.
      </div>
    );
  }

  const stats = {
    total: demoShipments.length,
    pending: demoShipments.filter((s) => s.status === "Pending").length,
    delivered: demoShipments.filter((s) => s.status === "Delivered").length,
    cancelled: demoShipments.filter((s) => s.status === "Cancelled").length,
  };

  const statusColor = {
    Pending: "text-yellow-500",
    "In Transit": "text-blue-500",
    Delivered: "text-green-600",
    Cancelled: "text-red-500",
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition px-4 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Hi, {profile.name.split(" ")[0]} 👋</h1>
          <p className="text-gray-600 dark:text-gray-300">
            Here’s a quick overview of your shipments
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold text-orange-500">{stats.total}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-yellow-500">{stats.pending}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500">Delivered</p>
            <p className="text-2xl font-bold text-green-600">{stats.delivered}</p>
          </div>

          <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500">Cancelled</p>
            <p className="text-2xl font-bold text-red-500">{stats.cancelled}</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <Link
            to="/compare"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold p-4 rounded-xl shadow-md text-center transition"
          >
            Compare Prices
          </Link>
          <Link
            to="/track"
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 p-4 rounded-xl shadow-md text-center transition"
          >
            Track Shipment
          </Link>
          <Link
            to="/book-pickup"
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 p-4 rounded-xl shadow-md text-center transition"
          >
            Book Pickup
          </Link>
          <Link
            to="/profile"
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 p-4 rounded-xl shadow-md text-center transition"
          >
            Profile Settings
          </Link>
        </div>

        {/* Recent Shipments */}
        <h2 className="text-2xl font-bold mb-4">Recent Shipments</h2>

        <div className="space-y-4">
          {demoShipments.map((s) => (
            <div
              key={s.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 border shadow-sm border-gray-200 dark:border-gray-700"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-lg font-semibold">{s.courier}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-300">{s.date}</p>
                </div>

                <span className={`font-semibold ${statusColor[s.status]}`}>
                  {s.status}
                </span>
              </div>

              <p className="text-sm text-gray-500 mt-2 dark:text-gray-400">
                Tracking ID: <span className="font-medium text-gray-700 dark:text-gray-200">{s.trackingId}</span>
              </p>

              <Link
                to={`/track/${s.id}`}
                className="inline-block mt-3 text-sm text-orange-500 font-semibold hover:underline"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
