import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../../components/ui/ThemeContext";
import ProfileMenu from "../../components/ui/ProfileMenu";
import { Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <nav className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-brand-orange">🚚 Shipmate</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-brand-orange transition">Home</Link>
          <Link to="/compare" className="hover:text-brand-orange transition">Compare</Link>
          <Link to="/about" className="hover:text-brand-orange transition">About</Link>
          <Link to="/help" className="hover:text-brand-orange transition">Contact</Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="ml-1 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {resolvedTheme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* ✅ Profile Menu Added Here */}
          <ProfileMenu />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ✅ Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700">
          <div className="flex flex-col px-4 py-3 space-y-3">
            <Link to="/" onClick={() => setMobileOpen(false)} className="hover:text-brand-orange">Home</Link>
            <Link to="/compare" onClick={() => setMobileOpen(false)} className="hover:text-brand-orange">Compare</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="hover:text-brand-orange">About</Link>
            <Link to="/help" onClick={() => setMobileOpen(false)} className="hover:text-brand-orange">Contact</Link>

            {/* Theme toggle (mobile) */}
            <button
              onClick={() => {
                toggleTheme();
                setMobileOpen(false);
              }}
              className="mt-3 p-2 rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {resolvedTheme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>

            {/* ✅ Profile (inside mobile drawer) */}
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <ProfileMenu />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
