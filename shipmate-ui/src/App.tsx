import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import AppRoutes from "./routes";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white transition-colors duration-300">
      <Navbar />
      <main className="pt-16 pb-10 px-4">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}
