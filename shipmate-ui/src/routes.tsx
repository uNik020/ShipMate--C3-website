import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Compare from "./pages/Compare";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/auth/Login";
import RegisterPage from "./pages/auth/Register";
import ProfilePage from "./pages/profile/ProfilePage";
import ChangePasswordPage from "./pages/profile/ChangePasswordPage";
import UserDashboard from "./pages/dashboard/UserDashboard";
import OrdersPage from "./pages/orders/OrdersPage";
import TrackShipmentPage from "./pages/orders/TrackShipmentPage";
import BookPickupPage from "./pages/pickup/BookPickupPage";
import HelpCenterPage from "./pages/support/HelpCenterPage";
import AboutPage from "./pages/About";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="*" element={<NotFound />} />
      <Route path="/" element={<Home />} />
      <Route path="/compare" element={<Compare />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/change-password" element={<ChangePasswordPage />} />
      <Route path="/dashboard" element={<UserDashboard />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/track/:id" element={<TrackShipmentPage />} />
      <Route path="/book-pickup" element={<BookPickupPage />} />
      <Route path="/help" element={<HelpCenterPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}
