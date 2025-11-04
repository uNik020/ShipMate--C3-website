import { useState } from "react";

export default function FiltersSidebar({
  onApply,
}: {
  onApply?: (filters: any) => void;
}) {
  const [collapsed, setCollapsed] = useState(true);
  const [filters, setFilters] = useState({
    location: "",
    length: "",
    unit: "cm",
    weight: "",
    sortBy: "price",
    serviceOptions: {
      dropOff: true,
      collection: false,
      locker: false,
    },
  });

  const setField = (k: string, v: any) => setFilters((p) => ({ ...p, [k]: v }));

  return (
    <aside className="w-full md:w-72">
      {/* Mobile toggler */}
      <div className="md:hidden mb-3 flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Filter</h3>
        <button onClick={() => setCollapsed(!collapsed)} className="text-sm px-3 py-1 rounded bg-gray-100 dark:bg-gray-700">
          {collapsed ? "Show" : "Hide"}
        </button>
      </div>

      <div className={`${collapsed ? "hidden md:block" : "block"} bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4`}>
        <div className="text-sm mb-3">
          <label className="block mb-1 text-gray-700 dark:text-gray-200">From / To</label>
          <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700" value={filters.location} onChange={(e) => setField("location", e.target.value)}>
            <option value="">Select city</option>
            <option value="mumbai">Mumbai</option>
            <option value="pune">Pune</option>
            <option value="bangalore">Bengaluru</option>
            <option value="delhi">Delhi</option>
          </select>
        </div>

        <div className="text-sm mb-3">
          <label className="block mb-1 text-gray-700 dark:text-gray-200">Length</label>
          <div className="flex gap-2">
            <input type="number" className="flex-1 p-2 border rounded-md bg-white dark:bg-gray-700" placeholder="length" value={filters.length} onChange={(e) => setField("length", e.target.value)} />
            <select value={filters.unit} onChange={(e) => setField("unit", e.target.value)} className="w-24 p-2 border rounded-md bg-white dark:bg-gray-700">
              <option value="cm">cm</option>
              <option value="m">m</option>
            </select>
          </div>
        </div>

        <div className="text-sm mb-3">
          <label className="block mb-1 text-gray-700 dark:text-gray-200">Weight (kg)</label>
          <input type="number" className="w-full p-2 border rounded-md bg-white dark:bg-gray-700" value={filters.weight} onChange={(e) => setField("weight", e.target.value)} />
        </div>

        <div className="text-sm mb-3">
          <label className="block mb-1 text-gray-700 dark:text-gray-200">Sort By</label>
          <select className="w-full p-2 border rounded-md bg-white dark:bg-gray-700" value={filters.sortBy} onChange={(e) => setField("sortBy", e.target.value)}>
            <option value="price">Price</option>
            <option value="time">Delivery Time</option>
            <option value="rating">Rating</option>
          </select>
        </div>

        <div className="text-sm mb-4">
          <div className="font-medium mb-2 text-gray-700 dark:text-gray-200">Service Options</div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={filters.serviceOptions.dropOff} onChange={(e) => setField("serviceOptions", { ...filters.serviceOptions, dropOff: e.target.checked })} />
            Drop Off
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={filters.serviceOptions.collection} onChange={(e) => setField("serviceOptions", { ...filters.serviceOptions, collection: e.target.checked })} />
            Collection
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={filters.serviceOptions.locker} onChange={(e) => setField("serviceOptions", { ...filters.serviceOptions, locker: e.target.checked })} />
            Locker
          </label>
        </div>

        <div className="flex gap-2">
          <button className="flex-1 px-4 py-2 rounded bg-orange-500 text-white font-semibold" onClick={() => onApply?.(filters)}>Apply</button>
          <button className="px-4 py-2 rounded border border-gray-200 dark:border-gray-700" onClick={() => setField("location", "")}>Reset</button>
        </div>
      </div>
    </aside>
  );
}
