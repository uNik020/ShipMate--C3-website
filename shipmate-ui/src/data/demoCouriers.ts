export type CourierDemo = {
  id: string;
  name: string;
  logoText?: string;
  logoColor?: string; // hex or tailwind color
  rating: number; // 0-5
  reviews: number;
  serviceTag?: string;
  deliveryTime: string; // "2-3 Days"
  estDelivery: string; // "Nov 6 - Nov 7"
  priceExcl: number; // e.g. 2.4
  priceIncl?: number;
  protection?: number; // optional insurance price
  features?: string[]; // e.g. ["Drop Off","Printer Not Needed"]
};

export const demoCouriers: CourierDemo[] = [
  {
    id: "c1",
    name: "InPost",
    logoText: "InPost",
    logoColor: "#FFD166",
    rating: 4.6,
    reviews: 284,
    serviceTag: "Best Value",
    deliveryTime: "2+ Day Delivery",
    estDelivery: "Nov 8 - Nov 10",
    priceExcl: 2.19,
    priceIncl: 2.61,
    protection: 0,
    features: ["Drop Off", "2+ Day"],
  },
  {
    id: "c2",
    name: "EVRi",
    logoText: "EVRi",
    logoColor: "#0EA5E9",
    rating: 4.4,
    reviews: 187,
    serviceTag: "New Lower Prices",
    deliveryTime: "2-3 Day Delivery",
    estDelivery: "Nov 9 - Nov 11",
    priceExcl: 2.45,
    priceIncl: 2.94,
    protection: 2.5,
    features: ["Drop Off", "Trackable"],
  },
  {
    id: "c3",
    name: "FedEx",
    logoText: "FedEx",
    logoColor: "#6D28D9",
    rating: 4.7,
    reviews: 332,
    serviceTag: "Shipmate Recommended",
    deliveryTime: "2 Day Delivery",
    estDelivery: "Nov 7 - Nov 9",
    priceExcl: 3.7,
    priceIncl: 4.44,
    protection: 25,
    features: ["Drop Off", "Fast"],
  },
  {
    id: "c4",
    name: "ParcelX",
    logoText: "ParcelX",
    logoColor: "#34D399",
    rating: 4.2,
    reviews: 98,
    serviceTag: "Economy",
    deliveryTime: "3-5 Day Delivery",
    estDelivery: "Nov 10 - Nov 15",
    priceExcl: 1.95,
    priceIncl: 2.34,
    protection: 0,
    features: ["Locker", "Cheap"],
  },
];
