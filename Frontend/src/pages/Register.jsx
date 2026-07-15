import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUserApi, verifyOtpApi } from "../api/auth.api";
// Added Redux imports to automatically log the user in after registration
import { useDispatch } from "react-redux";
import { loginSuccess } from "../features/auth.slice";
import { toast, Bounce, Zoom } from "react-toastify";

const Register = () => {
  
  const navigate = useNavigate();
  const dispatch = useDispatch(); // Initialize dispatch

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState("");
  const [showOtpBox, setShowOtpBox] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Edge Cases & Validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
      toast.warn("Please fill in all required fields.", {
        position: "top-right", autoClose: 3000, theme: "dark", transition: Zoom,
      });
      return;
    }

    if (formData.password.length < 6) {
      toast.warn("Password must be at least 6 characters long.", {
        position: "top-right", autoClose: 3000, theme: "dark", transition: Zoom,
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.", {
        position: "top-right", autoClose: 3000, theme: "dark", transition: Zoom,
      });
      return;
    }

    try {
      setLoading(true);
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };

      const response = await registerUserApi(payload);
      setShowOtpBox(true);

      toast.success(response?.message || "OTP sent successfully! Please check your email.", {
        position: "top-right", autoClose: 3000, theme: "dark", transition: Zoom,
      });

    } catch (error) {
      console.error("Registration Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        (error?.response?.status === 409 ? "Email already exists." : null) ||
        (error?.response?.status >= 500 ? "Server error. Please try again later." : null) ||
        error?.message ||
        "Failed to send OTP. Please try again.";

      toast.error(errorMessage, {
        position: "top-right", autoClose: 4000, theme: "dark", transition: Zoom,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    const cleanOtp = otp.trim();
    if (!cleanOtp || cleanOtp.length < 4) {
      toast.warn("Please enter a valid OTP.", {
        position: "top-right", autoClose: 3000, theme: "dark", transition: Zoom,
      });
      return;
    }

    try {
      setLoading(true);

      const response = await verifyOtpApi(cleanOtp);

      // --- AUTO-LOGIN UPDATE ---
      // Use the actual backend response field for the verified user
      if (response && response.userDetails) {
        dispatch(loginSuccess(response.userDetails));
        setShowOtpBox(false);
      }

      toast.success(response?.message || "Registration Successful! Welcome to QwikCart", {
        position: "top-right", autoClose: 2000, theme: "dark", transition: Zoom,
      });

      // --- IMMEDIATE REDIRECT ---
      // Removed the setTimeout so it navigates instantly
      navigate("/");

    } catch (error) {
      console.error("OTP Verification Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        (error?.response?.status === 400 ? "Invalid or expired OTP." : null) ||
        (error?.response?.status >= 500 ? "Server error. Please try again later." : null) ||
        error?.message ||
        "OTP Verification failed. Please try again.";

      toast.error(errorMessage, {
        position: "top-right", autoClose: 4000, theme: "dark", transition: Bounce,
      });
    } finally {
      setLoading(false);
    }
  };

  const Spinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">

      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="/Register.png"
          alt="E-commerce shopping"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/20"></div>
      </div>

      {/* Right Side - Form */}
      {/* Optimized padding and centering for all devices exactly like Login */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-16 overflow-y-auto">

        {/* Removed 'space-y-8' wrapper to have explicit control over margins */}
        <div className="w-full max-w-md">
          
          {/* Header Section */}
          <div className="text-center lg:text-left mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              {showOtpBox ? "Verify Your Email" : "Create an Account"}
            </h1>
            <p className="text-slate-500 mt-2 text-sm sm:text-base">
              {showOtpBox
                ? "We've sent a verification code to your email."
                : "Get started by filling in the details below."}
            </p>
          </div>

          {!showOtpBox ? (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">

              <div>
                <label className="block mb-1.5 text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-sm"
                />
              </div>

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
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-sm"
                />
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-medium text-slate-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  autoComplete="new-password"
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-70 disabled:cursor-not-allowed mt-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Spinner /> Creating Account...
                  </>
                ) : (
                  "Register Account"
                )}
              </button>

            </form>
          ) : (
            /* OTP Verification Section */
            <div className="space-y-6">

              <div className="text-center lg:text-left">
                <p className="font-medium text-blue-600 bg-blue-50 py-2 px-4 rounded-full inline-block border border-blue-100 mb-2">
                  {formData.email}
                </p>
              </div>

              <div>
                <input
                  type="text"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  autoComplete="one-time-code"
                  className="w-full px-4 py-3 text-center text-2xl tracking-[0.5em] font-bold bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-300 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-200 shadow-sm uppercase"
                />
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleVerifyOtp}
                  disabled={loading}
                  className="w-full flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white py-3 px-4 rounded-lg font-semibold transition-colors duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Spinner /> Verifying...
                    </>
                  ) : (
                    "Complete Registration"
                  )}
                </button>

                <button
                  onClick={() => setShowOtpBox(false)}
                  className="w-full text-slate-500 hover:text-slate-800 font-medium py-2 transition-colors text-sm"
                >
                  Entered the wrong email? Go back
                </button>
              </div>

            </div>
          )}

          {/* Footer Link - Tightened up exactly like the Login screen */}
          <div className="mt-6 pt-5 border-t border-slate-200 text-center lg:text-left">
            <p className="text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-semibold hover:text-blue-800 transition-colors"
              >
                Log in here
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;