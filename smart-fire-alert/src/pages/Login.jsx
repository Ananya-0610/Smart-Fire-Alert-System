import { useState } from "react";
import { Eye, EyeOff, Flame } from "lucide-react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleLogin = () => {
  if (email.trim() === "" || password.trim() === "") {
    setError("Please enter both email and password.");
    return;
  }

  setError("");

  console.log("Email:", email);
  console.log("Password:", password);
};
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-red-100 p-4 rounded-full">
            <Flame className="text-red-600 w-10 h-10" />
          </div>

          <h1 className="text-3xl font-bold mt-4">
            Smart Fire Alert
          </h1>

          <p className="text-gray-500 mt-2">
            User Login
          </p>
        </div>

        {/* Email */}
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
          />
        </div>

        {/* Password */}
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

        {/* Forgot Password */}
        <div className="text-right mb-6">
          <button className="text-red-600 text-sm hover:underline">
            Forgot Password?
          </button>
        </div>

        {/* Error Message */}
       {error && (
  <div className="mb-4 bg-red-100 text-red-700 px-4 py-2 rounded-lg">
    {error}
  </div>
)}

        {/* Login Button */}
       <button
  onClick={handleLogin}
  className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
>
  Login
</button>

      </div>
    </div>
  );
}

export default Login;