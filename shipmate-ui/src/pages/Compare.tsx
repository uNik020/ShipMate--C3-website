import { useMemo, useState } from "react";
import FiltersSidebar from "../components/filters/FiltersSidebar";
import WideCourierCard from "../components/cards/WideCourierCard";
import CourierListItem from "../components/cards/CourierListItem";
import { demoCouriers } from "../data/demoCouriers";

export default function Compare() {
  const [filters, setFilters] = useState<any>(null);

  // demo: sort / filter logic (very simple for design)
  const filtered = useMemo(() => {
    let arr = demoCouriers.slice();
    if (filters?.sortBy === "price") arr = arr.sort((a,b) => a.priceExcl - b.priceExcl);
    if (filters?.sortBy === "rating") arr = arr.sort((a,b) => b.rating - a.rating);
    if (filters?.location) arr = arr.filter(c => c.name.toLowerCase().includes(filters.location.toLowerCase()) || true);
    return arr;
  }, [filters]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6">
          {/* Filters */}
          <div>
            <FiltersSidebar onApply={(f) => setFilters(f)} />
          </div>

          {/* Main content */}
          <div>
            {/* Top: Popular wide cards (horizontal scroll on small screens) */}
            <section className="mb-6 px-6">
              <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">Popular Services</h2>
              <div className="flex gap-4 overflow-x-auto pb-2">
                {demoCouriers.slice(0,3).map((d) => (
                  <WideCourierCard key={d.id} item={d} />
                ))}
              </div>
            </section>

            {/* Featured single wide highlighted row (like EVRi bar) */}
            <section className="mb-6 px-6">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-md flex items-center justify-center font-bold bg-blue-400 text-white">EVRi</div>
                    <div>
                      <div className="text-lg font-semibold">Evri ParcelShop</div>
                      <div className="text-sm text-gray-500 dark:text-gray-300">Drop Off — Est: Nov 6 - Nov 7</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-lg font-bold">£2.40</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Exc VAT</div>
                    </div>
                    <button className="px-4 py-2 rounded bg-orange-500 text-white font-semibold">Book</button>
                  </div>
                </div>
              </div>
            </section>

            {/* Services list header */}
            <section className="mb-4 px-6">
              <h3 className="text-xl font-bold">Services from £{Math.min(...demoCouriers.map(d => d.priceExcl)).toFixed(2)} Exc VAT</h3>
            </section>

            {/* List of courier items */}
            <section className="space-y-4 px-6">
              {filtered.map((c) => (
                <CourierListItem key={c.id} item={c} />
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
