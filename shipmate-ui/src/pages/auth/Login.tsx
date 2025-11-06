// src/pages/auth/Login.tsx
import { useForm } from "react-hook-form";
import AuthCard from "../../components/auth/Authcard";
import { authservice,type UserRole } from "../../services/auth/authservice";
import { useNavigate, useLocation } from "react-router-dom";

type FormValues = {
  email: string;
  password: string;
  role: UserRole;
};

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, handleSubmit, formState } = useForm<FormValues>({
    defaultValues: { email: "", password: "", role: "user" },
  });
  const { errors, isSubmitting } = formState;

  async function onSubmit(values: FormValues) {
    try {
      const res = await authservice.login(values);
      // demo: redirect after login. You can read `location.state?.from`
      if (res.profile.role === "admin") navigate("/admin/dashboard");
      else if (res.profile.role === "provider") navigate("/provider/dashboard");
      else navigate("/dashboard");
    } catch (err: any) {
      alert(err.message || "Login failed (demo)");
    }
    console.log("Location: for removing location warning!", location);
  }

  return (
    <AuthCard title="Sign in to Shipmate" subtitle="Access your dashboard, manage orders, and compare couriers">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200 mb-2 block">Login as</label>
          <div className="flex gap-2">
            {(["user", "admin", "provider"] as UserRole[]).map((r) => (
              <label key={r} className="flex-1">
                <input
                  {...register("role")}
                  type="radio"
                  value={r}
                  className="hidden peer"
                  defaultChecked={r === "user"}
                />
                <div className="w-full text-center px-3 py-2 border rounded-md cursor-pointer peer-checked:bg-orange-500 peer-checked:text-white peer-checked:border-orange-500">
                  {r === "user" ? "User" : r === "admin" ? "Admin" : "Provider"}
                </div>
              </label>
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Email</label>
          <input
            {...register("email", { required: "Email required" })}
            type="email"
            placeholder="you@example.com"
            className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Password</label>
          <input
            {...register("password", { required: "Password required" })}
            type="password"
            placeholder="••••••••"
            className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm">
            <a href="/forgot" className="text-sm text-orange-500">Forgot?</a>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 rounded-md bg-orange-500 text-white font-semibold hover:bg-orange-600"
          >
            {isSubmitting ? "Signing..." : "Sign in"}
          </button>
        </div>

        <div className="pt-3 text-center">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            New to Shipmate?{" "}
            <a href="/register" className="text-orange-500 font-medium">Create account</a>
          </div>
        </div>
      </form>
    </AuthCard>
  );
}
