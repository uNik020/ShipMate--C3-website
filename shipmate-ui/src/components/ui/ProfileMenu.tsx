import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authservice, type UserProfile } from "../../services/auth/authservice";

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(authservice.getProfile());
  const menuRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // Close menu when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const logout = () => {
    authservice.logout();
    setProfile(null);
    setOpen(false);
    navigate("/login");
  };

  // If NOT logged in, show button
  if (!profile) {
    return (
      <button
        onClick={() => navigate("/login")}
        className="px-3 py-1.5 rounded-md border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
      >
        Sign In
      </button>
    );
  }

  // Logged IN view
  return (
    <div className="relative" ref={menuRef}>
      <button
        className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
        onClick={() => setOpen((v) => !v)}
      >
        <div
          className="w-9 h-9 flex items-center justify-center rounded-full font-bold text-white"
          style={{ background: profile.avatarColor || "#EF7423" }}
        >
          {profile.name.split(" ").map((n) => n[0]).slice(0, 2)}
        </div>

        <span className="hidden sm:block text-sm font-medium">{profile.name}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-52 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md shadow-lg overflow-hidden z-50">
          <button
            onClick={() => {
              navigate("/profile");
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Edit Profile
          </button>

          <button
            onClick={() => {
              navigate("/change-password");
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Change Password
          </button>

          <button
            onClick={() => {
              if (profile.role === "admin") navigate("/admin/dashboard");
              else if (profile.role === "provider") navigate("/provider/dashboard");
              else navigate("/dashboard");
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Dashboard
          </button>

          <button
            onClick={() => {
              navigate("/orders");
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Your Orders
          </button>

          <div className="border-t border-gray-200 dark:border-gray-700"></div>

          <button
            onClick={logout}
            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
