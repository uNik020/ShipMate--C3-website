// src/pages/support/HelpCenterPage.tsx
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FAQAccordion, {type FAQItem } from "../../components/ui/FAQAccordion";
import { Mail, Phone, MessageCircle, LifeBuoy, Search } from "lucide-react";

const FAQS: FAQItem[] = [
  {
    question: "How do I track my shipment?",
    answer:
      "Go to Orders → choose your order → View Details, or visit /track/:id if you know the ID. You’ll see a live status timeline.",
  },
  {
    question: "How does the price comparison work?",
    answer:
      "Enter origin/destination + weight/dimensions on the Home page. We fetch rates & ETAs from providers and show you the best options.",
  },
  {
    question: "Can I reschedule or cancel a pickup?",
    answer:
      "Yes. Open your order → Manage Pickup. Policies differ by courier; some may charge a fee close to the pickup time.",
  },
  {
    question: "How are delivery estimates calculated?",
    answer:
      "ETAs are from carriers based on route, service level, and time of day. They’re estimates and can vary due to traffic, weather, or customs.",
  },
  {
    question: "Which couriers are supported?",
    answer:
      "We integrate with major carriers (e.g., FedEx, Bluedart, etc.). Availability varies by region and service type.",
  },
];

export default function HelpCenterPage() {
  const [query, setQuery] = useState("");

  const filteredFaqs = useMemo(() => {
    if (!query.trim()) return FAQS;
    const q = query.toLowerCase();
    return FAQS.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    );
  }, [query]);

  // Demo support ticket form state
  const [ticket, setTicket] = useState({
    subject: "",
    email: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const submitTicket = () => {
    if (!ticket.subject || !ticket.email || !ticket.message) {
      alert("Please fill subject, email, and message.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setTicket({ subject: "", email: "", message: "" });
      alert("Support ticket submitted (demo). Connect API later.");
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 px-4 py-10 transition">
      <div className="max-w-6xl mx-auto">

        {/* Hero */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md p-8 mb-8">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-xl bg-orange-500/10 text-orange-600">
              <LifeBuoy size={28} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Help Center</h1>
              <p className="text-gray-600 dark:text-gray-300">
                Find answers fast or contact our support team.
              </p>
            </div>
          </div>

          {/* Search */}
          <div className="mt-6 relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FAQs: tracking, pickup, cancellation..."
              className="placeholder:text-gray-400 w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:ring-2 focus:ring-orange-500"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-70" size={18} />
          </div>
        </div>

        {/* Grid: FAQs + Contact */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* FAQs */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-3">Frequently Asked Questions</h2>
            <FAQAccordion items={filteredFaqs} />

            {filteredFaqs.length === 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                No results. Try a different search term.
              </p>
            )}

            {/* Quick Links */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <Link
                  to="/orders"
                  className="text-center p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Your Orders
                </Link>
                <Link
                  to="/track/S1002"
                  className="text-center p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Track Shipment
                </Link>
                <Link
                  to="/book-pickup"
                  className="text-center p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Book Pickup
                </Link>
                <Link
                  to="/compare"
                  className="text-center p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  Compare Couriers
                </Link>
              </div>
            </div>
          </div>

          {/* Contact + Ticket */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <div className="space-y-3">
                <a
                  href="mailto:support@shipmate.example"
                  className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <Mail size={18} />
                  <span>support@shipmate.example</span>
                </a>
                <a
                  href="https://wa.me/910000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <MessageCircle size={18} />
                  <span>WhatsApp Support</span>
                </a>
                <a
                  href="tel:+910000000000"
                  className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                >
                  <Phone size={18} />
                  <span>+91 00000 00000</span>
                </a>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                Support hours: 9:00–18:00 IST, Mon–Sat
              </p>
            </div>

            {/* Create Ticket */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Create Support Ticket</h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Subject</label>
                  <input
                    type="text"
                    value={ticket.subject}
                    onChange={(e) => setTicket({ ...ticket, subject: e.target.value })}
                    placeholder="e.g. Unable to track my shipment"
                    className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Email</label>
                  <input
                    type="email"
                    value={ticket.email}
                    onChange={(e) => setTicket({ ...ticket, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Message</label>
                  <textarea
                    rows={4}
                    value={ticket.message}
                    onChange={(e) => setTicket({ ...ticket, message: e.target.value })}
                    placeholder="Describe your issue or question..."
                    className="w-full p-3 rounded-xl bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button
                  onClick={submitTicket}
                  disabled={submitting}
                  className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Submit Ticket"}
                </button>

                <p className="text-xs text-gray-500 dark:text-gray-400">
                  This is a demo form. Hook it to your backend or helpdesk (e.g., Freshdesk, Zendesk) later.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
