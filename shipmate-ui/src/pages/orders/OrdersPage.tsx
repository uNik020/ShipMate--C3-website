// src/pages/orders/OrdersPage.tsx
import { useState } from "react";
import { Link } from "react-router-dom";

type Order = {
  id: string;
  courier: string;
  status: "Pending" | "In Transit" | "Delivered" | "Cancelled";
  date: string;
  trackingId: string;
  amount: number;
};

// DEMO DATA — replace with API later
const demoOrders: Order[] = [
  {
    id: "S1001",
    courier: "FedEx",
    status: "Delivered",
    date: "Nov 3, 2025",
    trackingId: "FDX-2943812",
    amount: 4.44,
  },
  {
    id: "S1002",
    courier: "EVRi",
    status: "In Transit",
    date: "Nov 5, 2025",
    trackingId: "EVR-8821743",
    amount: 2.94,
  },
  {
    id: "S1003",
    courier: "InPost",
    status: "Pending",
    date: "Nov 6, 2025",
    trackingId: "INP-5538294",
    amount: 2.61,
  },
  {
    id: "S1004",
    courier: "Bluedart",
    status: "Cancelled",
    date: "Nov 8, 2025",
    trackingId: "BLU-9823721",
    amount: 3.91,
  },
];

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | Order["status"]>("All");

  const statusColor = {
    Pending: "text-yellow-500",
    "In Transit": "text-blue-500",
    Delivered: "text-green-600",
    Cancelled: "text-red-500",
  };

  const filtered = demoOrders.filter((o) => {
    const matchesSearch =
      o.courier.toLowerCase().includes(search.toLowerCase()) ||
      o.trackingId.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = statusFilter === "All" || o.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4 py-10 transition">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-bold mb-2">Your Orders</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Track and manage all your shipments in one place.
        </p>

        {/* Search + Filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          {/* Search Bar */}
          <input
            type="text"
            placeholder="Search by courier, tracking ID, or order ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="placeholder:text-gray-400 w-full md:w-1/2 p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-orange-500 outline-none"
          />

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 cursor-pointer focus:ring-2 focus:ring-orange-500 outline-none"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Transit">In Transit</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

        {/* Order List */}
        <div className="space-y-5">
          {filtered.map((o) => (
            <div
              key={o.id}
              className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{o.courier}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{o.date}</p>

                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                    Tracking ID:{" "}
                    <span className="font-medium text-gray-800 dark:text-gray-100">{o.trackingId}</span>
                  </p>

                  <p className="text-sm mt-1">
                    Amount Paid:{" "}
                    <span className="font-semibold text-orange-500">£{o.amount.toFixed(2)}</span>
                  </p>
                </div>

                {/* Status */}
                <span
                  className={`font-semibold text-sm ${statusColor[o.status]}`}
                >
                  {o.status}
                </span>
              </div>

              {/* View Details */}
              <Link
                to={`/track/${o.id}`}
                className="inline-block mt-4 text-orange-500 font-semibold text-sm hover:underline"
              >
                View Details →
              </Link>
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-300 mt-10">
              No orders found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
