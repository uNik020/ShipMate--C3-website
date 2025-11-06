// src/components/auth/AuthCard.tsx
import type { ReactNode } from "react";

export default function AuthCard({ title, subtitle, children }: { title?: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg p-6">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-orange-500">🚚 Shipmate</h1>
          {title && <h2 className="mt-3 text-xl font-semibold text-gray-800 dark:text-gray-100">{title}</h2>}
          {subtitle && <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">{subtitle}</p>}
        </div>

        <div>{children}</div>

        <div className="mt-6 text-xs text-center text-gray-500 dark:text-gray-400">
          By continuing you agree to our <span className="text-orange-500">Terms</span> and <span className="text-orange-500">Privacy Policy</span>.
        </div>
      </div>
    </div>
  );
}
