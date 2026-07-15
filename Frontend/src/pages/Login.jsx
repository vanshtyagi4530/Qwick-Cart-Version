import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUserApi } from "../api/auth.api";
import { loginSuccess } from "../features/auth.slice";
import { useDispatch } from "react-redux";
import { toast, Zoom } from "react-toastify";
import { getCart } from "../features/cart.slice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      toast.warn("Please enter both email and password.", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
        transition: Zoom,
      });
      return;
    }

    try {
      setLoading(true);

      const payload = {
        email: formData.email,
        password: formData.password,
      };

      // Login API
      const response = await loginUserApi(payload);

      if (!response || !response.user) {
        throw new Error("Invalid response structure from server");
      }

      // Save user in Redux
      dispatch(loginSuccess(response.user));

      // Fetch user's cart and wait until it is stored in Redux
      await dispatch(getCart());

      const userRole = response.user.role?.toLowerCase();
      const userName = response.user.name || "User";

      if (userRole === "admin") {
        navigate("/admin/dashboard");

        toast.success("Welcome back to the Admin Panel", {
          position: "top-right",
          autoClose: 2500,
          theme: "dark",
          transition: Zoom,
        });
      } else {
        navigate("/");

        toast.success(`Welcome back, ${userName}!`, {
          position: "top-right",
          autoClose: 2000,
          theme: "dark",
          transition: Zoom,
        });
      }
    } catch (error) {
      console.error("Login Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        (error?.response?.status === 401
          ? "Invalid email or password."
          : null) ||
        (error?.response?.status === 404
          ? "User account not found."
          : null) ||
        (error?.response?.status >= 500
          ? "Server error. Please try again later."
          : null) ||
        error?.message ||
        "Network error or unexpected issue occurred.";

      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 2000,
        theme: "dark",
        transition: Zoom,
      });
    } finally {
      setLoading(false);
    }
  };

  // SVG Loading Spinner component
  const Spinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="/Login.png"
          alt="E-commerce shopping checkout"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay to make it look premium */}
        <div className="absolute inset-0 bg-slate-900/30"></div>
      </div>

      {/* Right Side - Form */}
      {/* Optimized padding and centering for all devices */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 overflow-y-auto">

        {/* Removed 'space-y-8' wrapper to have explicit control over margins */}
        <div className="w-full max-w-md">

          {/* Header Section */}
          <div className="text-center lg:text-left mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Sign In
            </h1>
            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              Enter your credentials to access your account.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
            <div>
              <label className="block mb-1.5 text-sm font-medium text-slate-700">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="off"
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-sm"
              />
            </div>

            <div>
              <label className="block mb-1.5 text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-sm"
              />
            </div>

            <div className="flex items-center justify-between mt-2">
              <div className="text-sm">
                <Link
                  to="/forgot-password"
                  className="font-medium text-blue-600 hover:text-blue-800 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed mt-4 cursor-pointer"
            >
              {loading ? (
                <>
                  <Spinner /> Logging In...
                </>
              ) : (
                "Log In"
              )}
            </button>
          </form>

          {/* Footer Link - Spacing properly adjusted here */}
          <div className="mt-6 pt-5 border-t border-slate-200 text-center lg:text-left">
            <p className="text-sm text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                Create one now
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;