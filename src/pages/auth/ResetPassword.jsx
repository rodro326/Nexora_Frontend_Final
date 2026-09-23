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
    <div className="rp-page">
      <style>{RESET_PASSWORD_STYLES}</style>

      {/* DECORATIVE ARCS */}
      <div className="rp-arc rp-arc-top-left" />
      <div className="rp-arc rp-arc-bottom-right" />

      <div className="rp-wrapper">
        <div className="rp-header">
          <div className="rp-logo">⚡</div>

          <div className="rp-brand">Molla IPS &amp; Solar</div>

          <h1 className="rp-title">Reset Password</h1>

          <p className="rp-subtitle">
            Enter the OTP sent to your email and
            create a new password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rp-card">
          {message && (
            <div className="rp-alert rp-alert-success">{message}</div>
          )}

          {error && (
            <div className="rp-alert rp-alert-error">{error}</div>
          )}

          {/* EMAIL */}
          <div className="rp-field">
            <label className="rp-label">Email</label>

            <input
              type="email"
              value={email}
              disabled
              className="rp-input rp-input-disabled"
            />
          </div>

          {/* OTP */}
          <div className="rp-field">
            <label className="rp-label">OTP</label>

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
              className="rp-input rp-input-otp"
            />
          </div>

          {/* NEW PASSWORD */}
          <div className="rp-field">
            <label className="rp-label">New Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter new password"
              disabled={loading}
              className="rp-input"
            />
          </div>

          {/* CONFIRM PASSWORD */}
          <div className="rp-field rp-field-last">
            <label className="rp-label">Confirm Password</label>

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
              className="rp-input"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="rp-submit-btn"
          >
            {loading
              ? "Resetting Password..."
              : "Reset Password →"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="rp-back-btn"
          >
            Back to Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;

// =====================================================
// RAW CSS (no Tailwind) — matches provided design, responsive
// =====================================================

const RESET_PASSWORD_STYLES = `
  * {
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
  }

  .rp-page {
    position: relative;
    height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
    padding: 12px 16px;
    overflow: hidden;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  }

  .rp-arc {
    position: absolute;
    border-radius: 9999px;
    border: 60px solid rgba(191, 219, 254, 0.35);
    pointer-events: none;
  }

  .rp-arc-top-left {
    width: 620px;
    height: 620px;
    top: -320px;
    left: -320px;
  }

  .rp-arc-bottom-right {
    width: 620px;
    height: 620px;
    bottom: -320px;
    right: -320px;
  }

  .rp-wrapper {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 448px;
    max-height: 100%;
    overflow-y: auto;
  }

  .rp-header {
    text-align: center;
    margin-bottom: 14px;
  }

  .rp-logo {
    width: 46px;
    height: 46px;
    margin: 0 auto 10px;
    border-radius: 16px;
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
  }

  .rp-brand {
    font-size: 12px;
    font-weight: 700;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 4px;
  }

  .rp-title {
    margin: 0;
    font-size: 22px;
    font-weight: 800;
    color: #111827;
  }

  .rp-subtitle {
    margin-top: 6px;
    color: #6b7280;
    font-size: 13px;
    line-height: 1.4;
  }

  .rp-card {
    background: #fff;
    border: 1px solid #f3f4f6;
    border-radius: 24px;
    box-shadow: 0 25px 60px rgba(15, 23, 42, 0.12);
    padding: 16px 20px;
  }

  @media (min-width: 640px) {
    .rp-card {
      padding: 20px 28px;
    }
  }

  .rp-alert {
    margin-bottom: 12px;
    border-radius: 14px;
    padding: 10px 14px;
    font-size: 13px;
    border: 1px solid;
  }

  .rp-alert-success {
    border-color: #bbf7d0;
    background: #f0fdf4;
    color: #15803d;
  }

  .rp-alert-error {
    border-color: #fecaca;
    background: #fef2f2;
    color: #dc2626;
  }

  .rp-field {
    margin-bottom: 10px;
  }

  .rp-field-last {
    margin-bottom: 14px;
  }

  .rp-label {
    display: block;
    font-size: 11px;
    font-weight: 700;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .rp-input {
    width: 100%;
    margin-top: 5px;
    padding: 11px 16px;
    border-radius: 14px;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    outline: none;
    font-size: 14px;
    color: #111827;
    transition: background-color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .rp-input::placeholder {
    color: #9ca3af;
  }

  .rp-input:focus {
    background: #fff;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.35);
  }

  .rp-input-disabled {
    background: #f3f4f6;
    color: #6b7280;
    cursor: not-allowed;
  }

  .rp-input-otp {
    text-align: center;
    font-size: 16px;
    letter-spacing: 0.4em;
  }

  .rp-submit-btn {
    width: 100%;
    cursor: pointer;
    border: none;
    border-radius: 14px;
    padding: 12px;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(90deg, #2563eb, #4f46e5);
    box-shadow: 0 15px 30px rgba(59, 130, 246, 0.25);
    transition: opacity 0.2s ease, filter 0.2s ease;
  }

  .rp-submit-btn:hover:not(:disabled) {
    filter: brightness(1.05);
  }

  .rp-submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .rp-back-btn {
    width: 100%;
    margin-top: 10px;
    background: transparent;
    border: none;
    cursor: pointer;
    color: #2563eb;
    font-weight: 700;
    font-size: 14px;
  }

  .rp-back-btn:hover {
    text-decoration: underline;
  }
`;