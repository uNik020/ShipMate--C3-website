import type { CourierDemo } from "../../data/demoCouriers";

export default function CourierListItem({ item }: { item: CourierDemo }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 flex flex-col md:flex-row md:items-center gap-4">
      <div className="flex items-center gap-3 w-full md:w-2/5">
        <div className="w-14 h-14 rounded-md flex items-center justify-center font-bold" style={{ background: item.logoColor || "#e5e7eb" }}>
          {item.logoText}
        </div>
        <div>
          <div className="text-lg font-semibold text-gray-800 dark:text-gray-100">{item.name}</div>
          <div className="text-sm text-gray-500 dark:text-gray-300">{item.serviceTag}</div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-between w-full">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          <div className="font-medium">{item.deliveryTime}</div>
          <div className="text-xs">{item.estDelivery}</div>
        </div>

        <div className="text-right">
          <div className="text-lg font-bold text-gray-900 dark:text-gray-100">£{item.priceExcl.toFixed(2)}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Exc VAT</div>
        </div>

        <div className="flex items-center gap-2">
          <button className="px-3 py-2 rounded-md bg-orange-500 text-white font-semibold">Book</button>
        </div>
      </div>
    </div>
  );
}
