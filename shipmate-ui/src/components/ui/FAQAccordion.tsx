// src/components/ui/FAQAccordion.tsx
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FAQItem = { question: string; answer: string };

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((faq, idx) => {
        const open = openIndex === idx;
        return (
          <div
            key={idx}
            className="border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-800"
          >
            <button
              onClick={() => setOpenIndex(open ? null : idx)}
              className="w-full flex items-center justify-between px-4 py-3 text-left"
            >
              <span className="font-semibold">{faq.question}</span>
              <ChevronDown
                className={`transition-transform ${open ? "rotate-180" : ""}`}
                size={18}
              />
            </button>

            {open && (
              <div className="px-4 pb-4 text-sm text-gray-700 dark:text-gray-300">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
