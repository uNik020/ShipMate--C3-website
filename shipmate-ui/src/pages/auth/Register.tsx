import { useForm } from "react-hook-form";
import AuthCard from "../../components/auth/Authcard";
import { authservice,type UserRole } from "../../services/auth/authservice";
import { useNavigate } from "react-router-dom";

type FormValues = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "user",
    },
  });

  const { errors, isSubmitting } = formState;
  const password = watch("password");

  async function onSubmit(values: FormValues) {
    try {
      if (values.password !== values.confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      const res = await authservice.register({
        name: values.name,
        email: values.email,
        password: values.password,
        role: values.role,
      });

      // Redirect based on role
      if (res.profile.role === "admin") navigate("/admin/dashboard");
      else if (res.profile.role === "provider") navigate("/provider/dashboard");
      else navigate("/dashboard");

    } catch (err: any) {
      alert(err.message || "Registration failed (demo)");
    }
  }

  return (
    <AuthCard
      title="Create Your Account"
      subtitle="Join Shipmate to compare couriers, track orders and manage shipments."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Full Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            placeholder="John Doe"
            className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-md 
                       bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Email</label>
          <input
            {...register("email", { required: "Email is required" })}
            type="email"
            placeholder="you@example.com"
            className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-md 
                       bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Password</label>
          <input
            {...register("password", { required: "Password is required" })}
            type="password"
            placeholder="••••••••"
            className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-md 
                       bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">Confirm Password</label>
          <input
            {...register("confirmPassword", {
              required: "Confirm your password",
              validate: (value) => value === password || "Passwords do not match",
            })}
            type="password"
            placeholder="••••••••"
            className="w-full p-2.5 border border-gray-300 dark:border-gray-600 rounded-md 
                       bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</p>}
        </div>

        {/* Role selection */}
        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200 mb-2 block">Register as</label>
          <div className="flex gap-2">
            {(["user", "admin", "provider"] as UserRole[]).map((r) => (
              <label key={r} className="flex-1 cursor-pointer">
                <input
                  {...register("role")}
                  type="radio"
                  value={r}
                  className="hidden peer"
                />
                <div className="w-full text-center px-3 py-2 border rounded-md 
                                cursor-pointer select-none
                                peer-checked:bg-orange-500 peer-checked:text-white
                                peer-checked:border-orange-500">
                  {r === "user" ? "User" : r === "admin" ? "Admin" : "Provider"}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-4 px-5 py-2.5 rounded-md bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
        >
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>

        {/* Login Link */}
        <p className="text-center text-sm pt-2 text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <a href="/auth/login" className="text-orange-500 font-medium">Sign in</a>
        </p>
      </form>
    </AuthCard>
  );
}
