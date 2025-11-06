import { useParams } from "react-router-dom";

type Checkpoint = {
  id: number;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
};

type TrackingInfo = {
  orderId: string;
  courier: string;
  trackingId: string;
  status: "Pending" | "In Transit" | "Delivered" | "Cancelled";
  date: string;
  amount: number;
  origin: string;
  destination: string;
  timeline: Checkpoint[];
};

// DEMO TRACKING DATA — replace with API later
const demoTrackingData: Record<string, TrackingInfo> = {
  S1001: {
    orderId: "S1001",
    courier: "FedEx",
    trackingId: "FDX-2943812",
    status: "Delivered",
    date: "Nov 3, 2025",
    amount: 4.44,
    origin: "Mumbai",
    destination: "New Delhi",
    timeline: [
      { id: 1, title: "Package Delivered", description: "Delivered to destination address", timestamp: "Nov 5, 9:45 AM", completed: true },
      { id: 2, title: "Out for Delivery", description: "Courier is on the way", timestamp: "Nov 5, 7:15 AM", completed: true },
      { id: 3, title: "Arrived at Local Facility", description: "Mumbai Distribution Center", timestamp: "Nov 4, 6:10 PM", completed: true },
      { id: 4, title: "In Transit", description: "Moving through network", timestamp: "Nov 4, 1:30 PM", completed: true },
      { id: 5, title: "Order Accepted", description: "Shipment confirmed", timestamp: "Nov 3, 10:20 AM", completed: true },
    ]
  },
  S1002: {
    orderId: "S1002",
    courier: "EVRi",
    trackingId: "EVR-8821743",
    status: "In Transit",
    date: "Nov 5, 2025",
    amount: 2.94,
    origin: "Bengaluru",
    destination: "Delhi",
    timeline: [
      { id: 1, title: "In Transit", description: "Moving through EVRi Network", timestamp: "Nov 6, 11:20 AM", completed: true },
      { id: 2, title: "Departed Facility", description: "EVRi Bengaluru Hub", timestamp: "Nov 6, 5:40 AM", completed: true },
      { id: 3, title: "Order Accepted", description: "Shipment created", timestamp: "Nov 5, 2:10 PM", completed: true },
    ]
  }
};

export default function TrackShipmentPage() {
  const { id } = useParams();
  const data = id ? demoTrackingData[id] : null;

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-600 dark:text-gray-300">
        Tracking details not found.
      </div>
    );
  }

  const statusColor = {
    Pending: "text-yellow-500",
    "In Transit": "text-blue-500",
    Delivered: "text-green-600",
    Cancelled: "text-red-500",
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4 py-10 transition">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <h1 className="text-3xl font-bold mb-2">Track Shipment</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Track your order’s progress in real time
        </p>

        <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 border border-gray-200 dark:border-gray-700 mb-8">
          <div className="flex justify-between items-start flex-col md:flex-row gap-4">
            
            {/* Shipment Overview */}
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Order ID</p>
              <p className="text-lg font-semibold">{data.orderId}</p>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">Courier</p>
              <p className="text-lg font-semibold">{data.courier}</p>

              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">Tracking ID</p>
              <p className="text-lg font-semibold">{data.trackingId}</p>
            </div>

            {/* Status */}
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
              <p className={`text-2xl font-bold ${statusColor[data.status]}`}>{data.status}</p>
            </div>
          </div>

          {/* Shipment Info */}
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-4 mt-6">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Shipped On</p>
              <p className="text-base font-semibold">{data.date}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Amount Paid</p>
              <p className="text-base font-semibold text-orange-500">£{data.amount.toFixed(2)}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Origin</p>
              <p className="text-base font-semibold">{data.origin}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">Destination</p>
              <p className="text-base font-semibold">{data.destination}</p>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <h2 className="text-2xl font-bold mb-4">Tracking Timeline</h2>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm">
          <div className="flex flex-col gap-8">

            {data.timeline.map((step, idx) => (
              <div key={step.id} className="relative pl-10">
                
                {/* Vertical line */}
                {idx !== data.timeline.length - 1 && (
                  <div className="absolute left-3 top-7 h-full w-0.5 bg-gray-300 dark:bg-gray-600"></div>
                )}

                {/* Circle Indicator */}
                <div
                  className={`absolute left-0 w-6 h-6 rounded-full flex items-center justify-center ${
                    step.completed
                      ? "bg-green-600 text-white"
                      : "bg-gray-300 dark:bg-gray-600"
                  }`}
                >
                  ✅
                </div>

                {/* Text */}
                <div>
                  <p className="font-semibold text-lg">{step.title}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{step.timestamp}</p>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}
