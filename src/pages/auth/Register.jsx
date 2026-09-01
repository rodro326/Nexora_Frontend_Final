import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    type: "error",
    title: "",
    message: "",
  });

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Show toast
  const showPopup = (type, title, message) => {
    setPopup({
      show: true,
      type,
      title,
      message,
    });
  };

  // Close toast
  const closePopup = () => {
    setPopup((prev) => ({
      ...prev,
      show: false,
    }));
  };

  // Register
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showPopup(
        "error",
        "Name Required",
        "Please enter your full name."
      );
      return;
    }

    if (!formData.email.trim()) {
      showPopup(
        "error",
        "Email Required",
        "Please enter your email address."
      );
      return;
    }

    if (!formData.password) {
      showPopup(
        "error",
        "Password Required",
        "Please enter your password."
      );
      return;
    }

    if (formData.password.length < 8) {
      showPopup(
        "error",
        "Weak Password",
        "Password must be at least 8 characters long."
      );
      return;
    }

    if (
      formData.password !==
      formData.password_confirmation
    ) {
      showPopup(
        "error",
        "Password Mismatch",
        "Password and confirm password do not match."
      );
      return;
    }

    if (!agreed) {
      showPopup(
        "warning",
        "Terms Required",
        "Please agree to the Terms & Conditions before creating your account."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await api.post(
        "/register",
        formData
      );

      console.log(
        "REGISTER RESPONSE:",
        response.data
      );

      // Save email for OTP
      localStorage.setItem(
        "verify_email",
        formData.email
      );

      showPopup(
        "success",
        "Registration Successful",
        "Your OTP has been sent to your email address."
      );
    } catch (error) {
      console.log(
        "REGISTER ERROR:",
        error
      );

      const errors =
        error.response?.data?.errors;

      if (errors?.email) {
        showPopup(
          "error",
          "Email Error",
          errors.email[0]
        );
      } else if (errors?.password) {
        showPopup(
          "error",
          "Password Error",
          errors.password[0]
        );
      } else if (errors?.name) {
        showPopup(
          "error",
          "Name Error",
          errors.name[0]
        );
      } else {
        showPopup(
          "error",
          "Registration Failed",
          error.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // Toast action
  const handlePopupAction = () => {
    const isSuccess =
      popup.type === "success";

    closePopup();

    if (isSuccess) {
      navigate("/verify-otp");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 px-4 sm:px-6 py-10 sm:py-14">

      {/* Background */}
      <div className="pointer-events-none absolute -top-40 -left-32 w-[28rem] h-[28rem] rounded-full bg-blue-200/50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-32 w-[28rem] h-[28rem] rounded-full bg-indigo-200/50 blur-3xl" />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Register */}
      <div className="relative w-full max-w-xl">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8 sm:mb-10">

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 mb-4">
            ⚡
          </div>

          <span className="font-semibold text-gray-500 text-sm tracking-wide uppercase mb-2">
            Molla IPS & Solar
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Create your account
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Join Molla IPS & Solar — free forever for customers.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-blue-900/5 p-6 sm:p-10"
        >

          {/* Name */}
          <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full mt-2 mb-6 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />

          {/* Email */}
          <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full mt-2 mb-6 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />

          {/* Password */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 mb-6">

            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Min. 8 characters"
                value={formData.password}
                onChange={handleChange}
                className="w-full mt-2 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                Confirm Password
              </label>

              <input
                type="password"
                name="password_confirmation"
                placeholder="Re-enter password"
                value={
                  formData.password_confirmation
                }
                onChange={handleChange}
                className="w-full mt-2 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

          </div>

          {/* Terms */}
          <label className="flex gap-3 items-center mb-8 cursor-pointer select-none">

            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) =>
                setAgreed(e.target.checked)
              }
              className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />

            <span className="text-base text-gray-600">
              I agree to Terms & Conditions
            </span>

          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white py-4 sm:py-5 rounded-2xl font-semibold text-lg sm:text-xl shadow-lg shadow-blue-500/25 transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] cursor-pointer"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">

                <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />

                Creating Account...

              </span>
            ) : (
              "Create Account →"
            )}
          </button>

          {/* Login */}
          <p className="text-center mt-7 text-gray-600 text-base">

            Already have an account?

            <span
              onClick={() =>
                navigate("/login")
              }
              className="text-blue-600 font-semibold ml-2 cursor-pointer hover:text-blue-700"
            >
              Sign in
            </span>

          </p>

        </form>
      </div>

      {/* Top-right toast */}
      {popup.show && (
        <div className="fixed top-5 right-5 z-[9999] w-[calc(100%-40px)] max-w-[440px]">

          <div
            className={`relative flex items-start gap-4 rounded-2xl border bg-white p-4 shadow-xl ${
              popup.type === "success"
                ? "border-green-200"
                : popup.type === "warning"
                ? "border-yellow-200"
                : "border-red-200"
            }`}
          >

            {/* Icon */}
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                popup.type === "success"
                  ? "bg-green-100"
                  : popup.type === "warning"
                  ? "bg-yellow-100"
                  : "bg-red-100"
              }`}
            >

              {popup.type === "success" && (
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}

              {popup.type === "warning" && (
                <svg
                  className="h-6 w-6 text-yellow-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3m0 4h.01M10.29 3.86l-7.82 14a2 2 0 001.74 3h15.58a2 2 0 001.74-3l-7.82-14a2 2 0 00-3.48 0z"
                  />
                </svg>
              )}

              {popup.type === "error" && (
                <svg
                  className="h-6 w-6 text-red-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v4m0 4h.01M10.29 3.86l-7.82 14a2 2 0 001.74 3h15.58a2 2 0 001.74-3l-7.82-14a2 2 0 00-3.48 0z"
                  />
                </svg>
              )}

            </div>

            {/* Content */}
            <div className="min-w-0 flex-1 pr-6">

              <h3 className="text-base font-bold text-slate-900">
                {popup.title}
              </h3>

              <p className="mt-1 text-sm leading-5 text-slate-500">
                {popup.message}
              </p>

            </div>

            {/* Close */}
            <button
              type="button"
              onClick={closePopup}
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Success action */}
            {popup.type === "success" && (
              <button
                type="button"
                onClick={handlePopupAction}
                className="absolute bottom-3 right-4 text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Continue →
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default Register;