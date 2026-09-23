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
    <div className="fp-page">
      <style>{FORGOT_PASSWORD_STYLES}</style>

      <div className="fp-blob fp-blob-top" />
      <div className="fp-blob fp-blob-bottom" />
      <div className="fp-dots" />

      <div className="fp-wrapper">
        <div className="fp-header">
          <div className="fp-logo">⚡</div>

          <span className="fp-brand">Molla IPS &amp; Solar</span>

          <h1 className="fp-title">Forgot Password?</h1>

          <p className="fp-subtitle">
            Enter your registered email address and
            we&apos;ll send you an OTP to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="fp-card">
          {message && (
            <div className="fp-alert fp-alert-success">{message}</div>
          )}

          {error && (
            <div className="fp-alert fp-alert-error">{error}</div>
          )}

          <label htmlFor="email" className="fp-label">
            Email Address
          </label>

          <div className="fp-input-wrap">
            <span className="fp-input-icon">✉️</span>

            <input
              id="email"
              type="email"
              name="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              autoComplete="email"
              className="fp-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="fp-submit-btn"
          >
            {loading ? "Sending OTP..." : "Send OTP →"}
          </button>

          <p className="fp-signin-row">
            Remember your password?
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="fp-signin-btn"
            >
              Sign in
            </button>
          </p>

          <div className="fp-secure-row">
            <span>🔒</span>
            <span>Your account information is secure</span>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;

// =====================================================
// RAW CSS (no Tailwind) — matches provided design, responsive, fits one viewport
// =====================================================

const FORGOT_PASSWORD_STYLES = `
  * {
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
  }

  .fp-page {
    position: relative;
    height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fafbfd;
    padding: 12px 16px;
    overflow: hidden;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  }

  .fp-blob {
    position: absolute;
    width: 420px;
    height: 420px;
    border-radius: 9999px;
    filter: blur(70px);
    pointer-events: none;
  }

  .fp-blob-top {
    top: -220px;
    left: -180px;
    background: rgba(191, 219, 254, 0.5);
  }

  .fp-blob-bottom {
    bottom: -220px;
    right: -180px;
    background: rgba(199, 210, 254, 0.5);
  }

  .fp-dots {
    position: absolute;
    inset: 0;
    opacity: 0.4;
    background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
    background-size: 26px 26px;
    pointer-events: none;
  }

  .fp-wrapper {
    position: relative;
    z-index: 1;
    width: 100%;
    max-width: 448px;
    max-height: 100%;
    overflow-y: auto;
  }

  .fp-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    margin-bottom: 14px;
  }

  .fp-logo {
    width: 48px;
    height: 48px;
    border-radius: 16px;
    background: linear-gradient(135deg, #2563eb, #4f46e5);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3);
    margin-bottom: 10px;
  }

  .fp-brand {
    font-weight: 700;
    color: #6b7280;
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .fp-title {
    margin: 0;
    font-size: 24px;
    font-weight: 800;
    color: #111827;
    letter-spacing: -0.01em;
  }

  @media (min-width: 640px) {
    .fp-title {
      font-size: 28px;
    }
  }

  .fp-subtitle {
    color: #6b7280;
    margin-top: 6px;
    font-size: 13px;
    line-height: 1.45;
  }

  .fp-card {
    background: #fff;
    border: 1px solid #f3f4f6;
    border-radius: 24px;
    box-shadow: 0 25px 60px rgba(30, 58, 138, 0.06);
    padding: 16px 20px;
  }

  @media (min-width: 640px) {
    .fp-card {
      padding: 20px 28px;
    }
  }

  .fp-alert {
    margin-bottom: 12px;
    border-radius: 14px;
    padding: 10px 14px;
    font-size: 13px;
    border: 1px solid;
  }

  .fp-alert-success {
    border-color: #bbf7d0;
    background: #f0fdf4;
    color: #15803d;
  }

  .fp-alert-error {
    border-color: #fecaca;
    background: #fef2f2;
    color: #dc2626;
  }

  .fp-label {
    display: block;
    font-size: 11px;
    font-weight: 700;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .fp-input-wrap {
    position: relative;
    margin-top: 6px;
  }

  .fp-input-icon {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 15px;
    opacity: 0.7;
  }

  .fp-input {
    width: 100%;
    padding: 12px 16px 12px 42px;
    font-size: 15px;
    border-radius: 14px;
    border: 1px solid #e5e7eb;
    background: #f9fafb;
    color: #111827;
    outline: none;
    transition: background-color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }

  .fp-input::placeholder {
    color: #9ca3af;
  }

  .fp-input:focus {
    background: #fff;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.35);
  }

  .fp-input:disabled {
    opacity: 0.6;
  }

  .fp-submit-btn {
    width: 100%;
    margin-top: 16px;
    cursor: pointer;
    border: none;
    border-radius: 14px;
    padding: 12px;
    font-size: 15px;
    font-weight: 700;
    color: #fff;
    background: linear-gradient(90deg, #2563eb, #4f46e5);
    box-shadow: 0 15px 30px rgba(59, 130, 246, 0.25);
    transition: filter 0.2s ease, transform 0.1s ease;
  }

  .fp-submit-btn:hover:not(:disabled) {
    filter: brightness(1.05);
  }

  .fp-submit-btn:active:not(:disabled) {
    transform: scale(0.99);
  }

  .fp-submit-btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .fp-signin-row {
    text-align: center;
    margin-top: 16px;
    color: #4b5563;
    font-size: 14px;
  }

  .fp-signin-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    color: #2563eb;
    font-weight: 700;
    margin-left: 6px;
    font-size: 14px;
  }

  .fp-signin-btn:hover {
    color: #1d4ed8;
  }

  .fp-secure-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-top: 12px;
    color: #9ca3af;
    font-size: 12px;
  }
`;