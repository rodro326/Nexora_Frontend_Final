import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function ForgotPassword() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/forgot-password", {
        email: email.trim(),
      });

      localStorage.setItem("reset_email", email.trim());

      setMessage(
        response.data?.message ||
          "OTP has been sent to your email."
      );

      setTimeout(() => {
        navigate("/reset-password");
      }, 1200);
    } catch (error) {
      console.log("FORGOT PASSWORD ERROR:", error);

      const responseData = error.response?.data;
      const errors = responseData?.errors;

      if (errors?.email) {
        setError(errors.email[0]);
      } else {
        setError(
          responseData?.message ||
            "Unable to send OTP. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 px-4 py-10">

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

      <div className="relative w-full max-w-md">

        <div className="flex flex-col items-center text-center mb-8">

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 mb-4">
            ⚡
          </div>

          <span className="font-semibold text-gray-500 text-sm tracking-wide uppercase mb-2">
            Molla IPS & Solar
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Forgot Password?
          </h1>

          <p className="text-gray-500 mt-3 text-base leading-relaxed">
            Enter your registered email address and
            we'll send you an OTP to reset your password.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-blue-900/5 p-6 sm:p-8"
        >

          {message && (
            <div className="mb-5 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {message}
            </div>
          )}

          {error && (
            <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <label
            htmlFor="email"
            className="text-sm font-semibold text-gray-500 uppercase tracking-wide"
          >
            Email Address
          </label>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            autoComplete="email"
            className="w-full mt-2 px-5 py-4 text-lg rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition disabled:opacity-60"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-500/25 cursor-pointer transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? "Sending OTP..." : "Send OTP →"}
          </button>

          <p className="text-center mt-7 text-gray-600 text-base">
            Remember your password?

            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-blue-600 font-semibold ml-2 cursor-pointer hover:text-blue-700 bg-transparent border-none"
            >
              Sign in
            </button>
          </p>

        </form>

        <div className="flex items-center justify-center gap-2 mt-5 text-sm text-gray-400">
          <span>🔒</span>
          <span>Your account information is secure</span>
        </div>

      </div>
    </div>
  );
}

export default ForgotPassword;