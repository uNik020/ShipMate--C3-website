import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-200 mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
        
        {/* About */}
        <div>
          <h3 className="text-lg font-semibold text-brand-orange mb-3">Shipmate</h3>
          <p className="text-sm">
            Compare courier rates and services with ease. Find the best shipping option instantly.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-brand-orange">Home</Link></li>
            <li><Link to="/compare" className="hover:text-brand-orange">Compare</Link></li>
            <li><Link to="/about" className="hover:text-brand-orange">About</Link></li>
            <li><Link to="/contact" className="hover:text-brand-orange">Contact</Link></li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex justify-center sm:justify-start space-x-4">
            <a href="#" className="hover:text-brand-orange">🌐</a>
            <a href="#" className="hover:text-brand-orange">🐦</a>
            <a href="#" className="hover:text-brand-orange">📘</a>
            <a href="#" className="hover:text-brand-orange">📸</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-300 dark:border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Shipmate — All Rights Reserved.
      </div>
    </footer>
  );
}
