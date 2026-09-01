import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function ResetPassword() {
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] =
    useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const email = localStorage.getItem("reset_email") || "";

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!email) {
      setError(
        "Reset email not found. Please request a new OTP."
      );
      return;
    }

    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    if (otp.trim().length !== 6) {
      setError("OTP must be 6 digits.");
      return;
    }

    if (!password) {
      setError("Please enter your new password.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must be at least 8 characters."
      );
      return;
    }

    if (password !== passwordConfirmation) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post("/reset-password", {
        email,
        otp: otp.trim(),
        password,
        password_confirmation: passwordConfirmation,
      });

      setMessage(
        response.data?.message ||
          "Password reset successful."
      );

      localStorage.removeItem("reset_email");

      setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1500);
    } catch (error) {
      console.error(
        "RESET PASSWORD ERROR:",
        error
      );

      const responseData =
        error.response?.data;

      const errors =
        responseData?.errors;

      if (errors?.otp) {
        setError(errors.otp[0]);
      } else if (errors?.password) {
        setError(errors.password[0]);
      } else {
        setError(
          responseData?.message ||
            "Unable to reset password. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">

      <div className="w-full max-w-md">

        <div className="text-center mb-8">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-3xl shadow-lg shadow-blue-500/30 mb-4">
            ⚡
          </div>

          <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Molla IPS & Solar
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Reset Password
          </h1>

          <p className="text-gray-500 mt-3">
            Enter the OTP sent to your email and
            create a new password.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-100 rounded-3xl shadow-xl p-6 sm:p-8"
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

          {/* EMAIL */}

          <div className="mb-5">

            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Email
            </label>

            <input
              type="email"
              value={email}
              disabled
              className="w-full mt-2 px-5 py-4 rounded-2xl border border-gray-200 bg-gray-100 text-gray-500 outline-none"
            />

          </div>

          {/* OTP */}

          <div className="mb-5">

            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              OTP
            </label>

            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(
                  e.target.value.replace(
                    /\D/g,
                    ""
                  )
                )
              }
              placeholder="Enter 6 digit OTP"
              disabled={loading}
              className="w-full mt-2 px-5 py-4 text-lg text-center tracking-[0.5em] rounded-2xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* NEW PASSWORD */}

          <div className="mb-5">

            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              New Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter new password"
              disabled={loading}
              className="w-full mt-2 px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* CONFIRM PASSWORD */}

          <div className="mb-6">

            <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Confirm Password
            </label>

            <input
              type="password"
              value={passwordConfirmation}
              onChange={(e) =>
                setPasswordConfirmation(
                  e.target.value
                )
              }
              placeholder="Confirm new password"
              disabled={loading}
              className="w-full mt-2 px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg shadow-blue-500/25 transition disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading
              ? "Resetting Password..."
              : "Reset Password →"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full mt-4 text-blue-600 font-semibold"
          >
            Back to Login
          </button>

        </form>

      </div>
    </div>
  );
}

export default ResetPassword;