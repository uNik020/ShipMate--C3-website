import type { CourierDemo } from "../../data/demoCouriers";

const Star = ({ filled }: { filled?: boolean }) => (
  <svg className="w-4 h-4 inline-block" viewBox="0 0 20 20" fill={filled ? "currentColor" : "none"} xmlns="http://www.w3.org/2000/svg">
    <path d="M10 1.5l2.6 5.27 5.82.84-4.21 4.1.99 5.79L10 15.9 4.8 18.5l.99-5.79L1.58 8.6l5.82-.84L10 1.5z" stroke="currentColor" strokeWidth="0.5"/>
  </svg>
);

export default function WideCourierCard({ item }: { item: CourierDemo }) {
  return (
    <div className="min-w-[280px] md:min-w-[320px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md overflow-hidden">
      {/* Header with brand band */}
      <div className="px-4 py-3 flex items-center justify-between" style={{ background: `${item.logoColor || "#f3f4f6"}` }}>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-md flex items-center justify-center text-black font-bold" style={{ background: "rgba(255,255,255,0.85)" }}>
            {item.logoText}
          </div>
          <div>
            <div className="text-sm font-semibold text-black">{item.serviceTag}</div>
            <div className="text-xs text-black/80">{item.deliveryTime}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-black">£{item.priceExcl.toFixed(2)}</div>
          <div className="text-xs text-black/70">Exc VAT</div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{item.name}</h3>
            <div className="text-sm text-gray-500 dark:text-gray-300">{item.estDelivery}</div>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-600 dark:text-gray-300">Rating</div>
            <div className="flex items-center justify-end gap-1 text-orange-500 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={i < Math.round(item.rating) ? "" : "opacity-40"}>
                  <Star filled={i < Math.round(item.rating)} />
                </span>
              ))}
              <span className="text-sm text-gray-600 dark:text-gray-300 ml-2">({item.reviews})</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-gray-600 dark:text-gray-300">
            <span className="inline-block bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 text-xs mr-2">{item.features?.[0]}</span>
            {item.features?.slice(1).map((f, idx) => <span key={idx} className="inline-block bg-gray-100 dark:bg-gray-700 rounded-full px-3 py-1 text-xs mr-2">{f}</span>)}
          </div>

          <div className="flex items-center space-x-2">
            <button className="px-4 py-2 rounded-md bg-orange-500 text-white font-semibold hover:bg-orange-700">Book</button>
            <button className="px-3 py-2 rounded-md border border-gray-200 dark:border-gray-700 text-sm">More</button>
          </div>
        </div>
      </div>
    </div>
  );
}
