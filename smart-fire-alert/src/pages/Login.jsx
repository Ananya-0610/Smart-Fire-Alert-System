import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Flame } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  getDemoAccounts,
  isDemoAccountConfigured,
} from "../config/demoAccounts";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const demoAccounts = getDemoAccounts();

  const redirectForRole = (user) => {
    navigate(user.role === "admin" ? "/" : "/user-dashboard", { replace: true });
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setError("Please enter both email and password.");
      return;
    }

    setError("");
    setSubmitting(true);

    try {
      const user = await login(email.trim(), password);
      redirectForRole(user);
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async (account) => {
    if (!isDemoAccountConfigured(account)) {
      setError(
        "Demo credentials are not configured. Set DEMO_USER_EMAIL / DEMO_USER_PASSWORD and DEMO_ADMIN_EMAIL / DEMO_ADMIN_PASSWORD in the frontend environment."
      );
      return;
    }

    setError("");
    setEmail(account.email);
    setPassword(account.password);
    setSubmitting(true);

    try {
      const user = await login(account.email, account.password);
      redirectForRole(user);
    } catch (err) {
      setError(err.message || "Demo login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-100 p-4 rounded-full">
            <Flame className="text-red-600 w-10 h-10" />
          </div>

          <h1 className="text-3xl font-bold mt-4">
            Smart Fire Alert
          </h1>

          <p className="text-gray-500 mt-2">
            Sign in as User or Admin
          </p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-5">
            <label className="block text-sm font-medium mb-2">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
              autoComplete="email"
            />
          </div>

          <div className="mb-2">
            <label className="block text-sm font-medium mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-red-500"
                autoComplete="current-password"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="text-right mb-6">
            <span className="text-sm text-gray-400">
              Role is assigned by the system
            </span>
          </div>

          {error && (
            <div className="mb-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white py-3 rounded-lg font-semibold transition"
          >
            {submitting ? "Signing in..." : "Login"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800 mb-1">
            Demo Accounts
          </h2>
          <p className="text-xs text-gray-500 mb-4">
            Use configured demo credentials for a quick walkthrough.
          </p>

          <div className="space-y-3 mb-4">
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <p className="text-sm font-medium text-gray-800">Demo User</p>
              <p className="text-xs text-gray-500 mt-1 break-all">
                {demoAccounts.user.email || "Email not configured"}
              </p>
            </div>
            <div className="rounded-lg bg-gray-50 px-4 py-3">
              <p className="text-sm font-medium text-gray-800">Demo Admin</p>
              <p className="text-xs text-gray-500 mt-1 break-all">
                {demoAccounts.admin.email || "Email not configured"}
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleDemoLogin(demoAccounts.user)}
              className="w-full border border-gray-300 hover:bg-gray-50 disabled:opacity-60 text-gray-800 py-2.5 rounded-lg text-sm font-semibold transition"
            >
              Login as Demo User
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleDemoLogin(demoAccounts.admin)}
              className="w-full border border-red-200 hover:bg-red-50 disabled:opacity-60 text-red-700 py-2.5 rounded-lg text-sm font-semibold transition"
            >
              Login as Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
