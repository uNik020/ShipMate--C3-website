// src/pages/misc/AboutPage.tsx
import { Package, TrendingUp, Globe, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition px-4 py-10 text-gray-900 dark:text-gray-100">
      
      <div className="max-w-6xl mx-auto">

        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">About Shipmate</h1>
          <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg">
            Your trusted partner for comparing courier prices, booking pickups,
            tracking shipments, and managing deliveries — all in one place.
          </p>
        </div>

        {/* Mission + Vision */}
        <div className="grid lg:grid-cols-2 gap-8 mb-14">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-3 text-orange-500">Our Mission</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              To simplify logistics for everyone — individuals, businesses, and
              e-commerce sellers — by providing fair, transparent, and reliable
              courier comparison and tracking tools powered by technology.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold mb-3 text-orange-500">Our Vision</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              To become the most trusted logistics companion globally by helping
              users find the fastest, cheapest, and most reliable shipping options,
              no matter where they are.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center mb-14">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border shadow-md dark:border-gray-700">
            <p className="text-3xl font-bold text-orange-500">50K+</p>
            <p className="mt-1 text-gray-600 dark:text-gray-300">Shipments Compared</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border shadow-md dark:border-gray-700">
            <p className="text-3xl font-bold text-orange-500">10K+</p>
            <p className="mt-1 text-gray-600 dark:text-gray-300">Active Users</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border shadow-md dark:border-gray-700">
            <p className="text-3xl font-bold text-orange-500">25+</p>
            <p className="mt-1 text-gray-600 dark:text-gray-300">Courier Partners</p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border shadow-md dark:border-gray-700">
            <p className="text-3xl font-bold text-orange-500">4.8★</p>
            <p className="mt-1 text-gray-600 dark:text-gray-300">User Satisfaction</p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-14">
          <h2 className="text-3xl font-bold text-center mb-8">Why Choose Shipmate?</h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border dark:border-gray-700 shadow-md">
              <Package className="text-orange-500 mb-3" size={32} />
              <h3 className="font-semibold text-lg mb-2">All-in-One Shipping</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Compare prices, book pickups, track parcels — everything in one app.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border dark:border-gray-700 shadow-md">
              <TrendingUp className="text-orange-500 mb-3" size={32} />
              <h3 className="font-semibold text-lg mb-2">Real-Time Tracking</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Track your parcel with live location updates and detailed checkpoints.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border dark:border-gray-700 shadow-md">
              <Globe className="text-orange-500 mb-3" size={32} />
              <h3 className="font-semibold text-lg mb-2">World-Class Couriers</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                We partner with trusted couriers globally to ensure fast and secure delivery.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border dark:border-gray-700 shadow-md">
              <ShieldCheck className="text-orange-500 mb-3" size={32} />
              <h3 className="font-semibold text-lg mb-2">Secure & Transparent</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Your data and shipments are protected with our robust security systems.
              </p>
            </div>

          </div>
        </div>

        {/* About Story / Company Info */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border dark:border-gray-700 shadow-md mb-14">
          <h2 className="text-3xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Shipmate was founded with a simple idea — shipping shouldn’t be complicated.
            For years, customers struggled with unclear pricing, long wait times, and 
            poor tracking visibility. We set out to solve this by building a platform 
            that brings all couriers together, compares them instantly, and provides 
            transparent details so users can make quick, informed decisions.
          </p>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
            Today, thousands of users trust Shipmate to handle their shipments with 
            confidence. Whether it’s a small parcel or a high-value item, Shipmate helps 
            ensure the best courier is chosen every time.
          </p>
        </div>

        {/* Team Section (Optional Placeholder) */}
        <div className="mb-10 text-center text-gray-500 dark:text-gray-400">
          <p className="text-sm">
            *Team section coming soon — add founders, photos & story.*
          </p>
        </div>

      </div>
    </div>
  );
}
