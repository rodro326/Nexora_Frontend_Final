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

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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

  // Show popup
  const showPopup = (type, title, message) => {
    setPopup({
      show: true,
      type,
      title,
      message,
    });
  };

  // Close popup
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
      showPopup("error", "Name Required", "Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      showPopup("error", "Email Required", "Please enter your email address.");
      return;
    }

    if (!formData.password) {
      showPopup("error", "Password Required", "Please enter your password.");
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

    if (formData.password !== formData.password_confirmation) {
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
      const response = await api.post("/register", formData);

      console.log("REGISTER RESPONSE:", response.data);

      // Save email for OTP verification
      localStorage.setItem("verify_email", formData.email);

      showPopup(
        "success",
        "Registration Successful",
        "Your OTP has been sent to your email address."
      );

      // Automatically open OTP verification page
      setTimeout(() => {
        navigate("/verify-otp");
      }, 800);
    } catch (error) {
      console.log("REGISTER ERROR:", error);

      const errors = error.response?.data?.errors;

      if (errors?.email) {
        showPopup("error", "Email Error", errors.email[0]);
      } else if (errors?.password) {
        showPopup("error", "Password Error", errors.password[0]);
      } else if (errors?.name) {
        showPopup("error", "Name Error", errors.name[0]);
      } else {
        showPopup(
          "error",
          "Registration Failed",
          error.response?.data?.message || "Something went wrong. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rg-page">
      <Styles />

      {/* Background */}
      <div className="rg-blob rg-blob--tl" />
      <div className="rg-blob rg-blob--br" />
      <div className="rg-dots" />
      <div className="rg-dotgrid rg-dotgrid--tr" />
      <div className="rg-dotgrid rg-dotgrid--bl" />

      {/* Register */}
      <div className="rg-wrap">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rg-backbtn"
        >
          <ArrowLeft size={17} />
          Back
        </button>

        <div className="rg-card">
          {/* Header */}
          <div className="rg-headerwrap">
            <div className="rg-logo">⚡</div>

            <span className="rg-brand">Molla IPS &amp; Solar</span>
            <span className="rg-tagline">Reliable Power, Brighter Lives</span>

            <h1 className="rg-title">
              Create your <span className="rg-title__accent">account</span>
            </h1>

            <p className="rg-subtitle">
              Join Molla IPS &amp; Solar — free forever for customers.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="rg-form">
            {/* Name */}
            <label className="rg-label">Full Name</label>
            <div className="rg-inputwrap">
              <User size={19} className="rg-inputicon" />
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="rg-input rg-input--icon"
              />
            </div>

            {/* Email */}
            <label className="rg-label">Email Address</label>
            <div className="rg-inputwrap">
              <Mail size={19} className="rg-inputicon" />
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                className="rg-input rg-input--icon"
              />
            </div>

            {/* Password */}
            <div className="rg-passwordgrid">
              <div>
                <label className="rg-label">Password</label>
                <div className="rg-inputwrap">
                  <Lock size={19} className="rg-inputicon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Min. 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    className="rg-input rg-input--icon rg-input--eye"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="rg-eyebtn"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="rg-label">Confirm Password</label>
                <div className="rg-inputwrap">
                  <Lock size={19} className="rg-inputicon" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="password_confirmation"
                    placeholder="Re-enter password"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    className="rg-input rg-input--icon rg-input--eye"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    className="rg-eyebtn"
                    tabIndex={-1}
                  >
                    {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Terms */}
            <label className="rg-checkboxrow">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="rg-checkbox"
              />
              <span className="rg-checkboxlabel">
                I agree to the <span className="rg-termslink">Terms &amp; Conditions</span>
              </span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className={`rg-submitbtn ${loading ? "rg-submitbtn--disabled" : ""}`}
            >
              {loading ? (
                <span className="rg-submitbtn__loading">
                  <span className="rg-spinner" />
                  Creating Account...
                </span>
              ) : (
                "Create Account →"
              )}
            </button>

            {/* Divider */}
            <div className="rg-divider">
              <span className="rg-divider__line" />
              <span className="rg-divider__text">OR</span>
              <span className="rg-divider__line" />
            </div>

            {/* Login */}
            <p className="rg-loginrow">
              Already have an account?{" "}
              <span onClick={() => navigate("/login")} className="rg-loginlink">
                Sign in
              </span>
            </p>
          </form>
        </div>
      </div>

      {/* Top-right popup */}
      {popup.show && (
        <div className="rg-popupwrap">
          <div className={`rg-popup rg-popup--${popup.type}`}>
            {/* Icon */}
            <div className={`rg-popup__iconwrap rg-popup__iconwrap--${popup.type}`}>
              {popup.type === "success" && (
                <svg
                  className="rg-popup__svg rg-popup__svg--success"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}

              {popup.type === "warning" && (
                <svg
                  className="rg-popup__svg rg-popup__svg--warning"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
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
                  className="rg-popup__svg rg-popup__svg--error"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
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
            <div className="rg-popup__content">
              <h3 className="rg-popup__title">{popup.title}</h3>
              <p className="rg-popup__message">{popup.message}</p>
            </div>

            {/* Close */}
            <button type="button" onClick={closePopup} className="rg-popup__close">
              <svg
                className="rg-popup__closeicon"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;

// =====================================================
// Minimal inline icon components (no external icon lib needed)
// =====================================================

function ArrowLeft({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  );
}

function User({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function Mail({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function Lock({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function Eye({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOff({ size = 20, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 11 7 11 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 1 12s4 7 11 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" y1="2" x2="22" y2="22" />
    </svg>
  );
}

// =====================================================
// RAW CSS
// =====================================================

function Styles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      .rg-page {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      }

      .rg-page {
        position: relative;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: #f8fafc;
        padding: 16px;
      }
      @media (min-width: 640px) { .rg-page { padding: 20px 24px; } }

      .rg-blob {
        position: absolute;
        pointer-events: none;
        width: 28rem; height: 28rem;
        border-radius: 999px;
        filter: blur(64px);
      }
      .rg-blob--tl { top: -10rem; left: -8rem; background: rgba(191,219,254,0.5); }
      .rg-blob--br { bottom: -10rem; right: -8rem; background: rgba(199,210,254,0.5); }

      .rg-dots {
        position: absolute;
        inset: 0;
        pointer-events: none;
        opacity: 0.4;
        background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
        background-size: 26px 26px;
      }

      .rg-dotgrid {
        position: absolute;
        pointer-events: none;
        display: none;
        width: 140px;
        height: 140px;
        background-image: radial-gradient(#94a3b8 1.5px, transparent 1.5px);
        background-size: 18px 18px;
        opacity: 0.5;
      }
      @media (min-width: 1024px) { .rg-dotgrid { display: block; } }
      .rg-dotgrid--tr { top: 8%; right: 8%; }
      .rg-dotgrid--bl { bottom: 8%; left: 8%; }

      .rg-wrap {
        position: relative;
        width: 100%;
        max-width: 580px;
        max-height: 100%;
        display: flex;
        flex-direction: column;
      }

      .rg-backbtn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border: 1px solid #e2e8f0;
        background: #fff;
        border-radius: 12px;
        padding: 10px 16px;
        margin-bottom: 12px;
        flex: none;
        align-self: flex-start;
        font-size: 14px;
        font-weight: 700;
        color: #475569;
        box-shadow: 0 1px 2px rgba(0,0,0,0.04);
        transition: all 0.15s ease;
      }
      .rg-backbtn:hover {
        border-color: #cbd5e1;
        background: #f8fafc;
        color: #0f172a;
      }

      .rg-card {
        border-radius: 28px;
        background: #fff;
        border: 1px solid #f1f5f9;
        box-shadow: 0 25px 50px -12px rgba(30,58,138,0.12);
        padding: 24px 20px;
        overflow-y: auto;
        min-height: 0;
        flex: 1 1 auto;
      }
      @media (min-width: 640px) { .rg-card { padding: 28px 40px; } }

      /* HEADER */
      .rg-headerwrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        margin-bottom: 16px;
      }

      .rg-logo {
        width: 44px; height: 44px;
        border-radius: 14px;
        background: linear-gradient(to bottom right, #2563eb, #4f46e5);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        box-shadow: 0 10px 25px -5px rgba(59,130,246,0.35);
        margin-bottom: 10px;
      }

      .rg-brand {
        font-weight: 800;
        font-size: 15px;
        letter-spacing: 0.02em;
        color: #0f172a;
        text-transform: uppercase;
      }
      .rg-tagline { margin-top: 2px; font-size: 12px; color: #94a3b8; }

      .rg-title {
        margin: 10px 0 0;
        font-size: 24px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #0f172a;
      }
      @media (min-width: 640px) { .rg-title { font-size: 28px; } }
      .rg-title__accent {
        background: linear-gradient(to right, #2563eb, #4f46e5);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .rg-subtitle { margin: 6px 0 0; font-size: 13px; color: #64748b; }

      /* FORM */
      .rg-form { }

      .rg-label {
        display: block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #64748b;
        margin-bottom: 6px;
      }

      .rg-inputwrap { position: relative; margin-bottom: 14px; }
      .rg-inputicon {
        position: absolute;
        left: 16px;
        top: 50%;
        transform: translateY(-50%);
        color: #94a3b8;
        pointer-events: none;
      }
      .rg-input {
        width: 100%;
        padding: 12px 18px;
        font-size: 15px;
        border-radius: 14px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        color: #0f172a;
        outline: none;
        transition: all 0.15s ease;
      }
      .rg-input::placeholder { color: #94a3b8; }
      .rg-input:focus {
        background: #fff;
        border-color: #3b82f6;
        box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
      }
      .rg-input--icon { padding-left: 44px; }
      .rg-input--eye { padding-right: 44px; }

      .rg-eyebtn {
        position: absolute;
        right: 14px;
        top: 50%;
        transform: translateY(-50%);
        border: none;
        background: transparent;
        cursor: pointer;
        color: #94a3b8;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }
      .rg-eyebtn:hover { color: #64748b; }

      .rg-passwordgrid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 14px;
        margin-bottom: 0;
      }
      @media (min-width: 640px) { .rg-passwordgrid { grid-template-columns: 1fr 1fr; gap: 16px; } }

      .rg-checkboxrow {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 14px 0 16px;
        cursor: pointer;
        user-select: none;
      }
      .rg-checkbox {
        width: 18px; height: 18px;
        border-radius: 5px;
        border: 1px solid #cbd5e1;
        accent-color: #2563eb;
      }
      .rg-checkboxlabel { font-size: 14px; color: #475569; }
      .rg-termslink { color: #2563eb; font-weight: 600; text-decoration: underline; }

      .rg-submitbtn {
        width: 100%;
        color: #fff;
        padding: 13px;
        border-radius: 14px;
        border: none;
        font-weight: 700;
        font-size: 15px;
        cursor: pointer;
        background: linear-gradient(to right, #2563eb, #4f46e5);
        box-shadow: 0 10px 20px -5px rgba(59,130,246,0.3);
        transition: all 0.15s ease;
      }
      @media (min-width: 640px) { .rg-submitbtn { padding: 15px; font-size: 16px; } }
      .rg-submitbtn:hover { background: linear-gradient(to right, #1d4ed8, #4338ca); }
      .rg-submitbtn:active { transform: scale(0.99); }
      .rg-submitbtn--disabled {
        background: #94a3b8;
        cursor: not-allowed;
        box-shadow: none;
      }
      .rg-submitbtn--disabled:hover { background: #94a3b8; }

      .rg-submitbtn__loading { display: flex; align-items: center; justify-content: center; gap: 10px; }
      .rg-spinner {
        width: 18px; height: 18px;
        border-radius: 999px;
        border: 2px solid rgba(255,255,255,0.4);
        border-top-color: #fff;
        animation: rg-spin 0.8s linear infinite;
      }
      @keyframes rg-spin { to { transform: rotate(360deg); } }

      .rg-divider {
        display: flex;
        align-items: center;
        gap: 12px;
        margin: 14px 0 10px;
      }
      .rg-divider__line { flex: 1; height: 1px; background: #e2e8f0; }
      .rg-divider__text { font-size: 11px; font-weight: 700; letter-spacing: 0.05em; color: #94a3b8; }

      .rg-loginrow { text-align: center; margin: 0; font-size: 14px; color: #475569; }
      .rg-loginlink { color: #2563eb; font-weight: 700; margin-left: 6px; cursor: pointer; }
      .rg-loginlink:hover { color: #1d4ed8; }

      /* POPUP */
      .rg-popupwrap {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        width: calc(100% - 40px);
        max-width: 440px;
      }

      .rg-popup {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 16px;
        border-radius: 16px;
        background: #fff;
        padding: 16px;
        border: 1px solid;
        box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
      }
      .rg-popup--success { border-color: #bbf7d0; }
      .rg-popup--warning { border-color: #fef08a; }
      .rg-popup--error { border-color: #fecaca; }

      .rg-popup__iconwrap {
        flex: none;
        width: 48px; height: 48px;
        border-radius: 12px;
        display: flex; align-items: center; justify-content: center;
      }
      .rg-popup__iconwrap--success { background: #dcfce7; }
      .rg-popup__iconwrap--warning { background: #fef9c3; }
      .rg-popup__iconwrap--error { background: #fee2e2; }

      .rg-popup__svg { width: 24px; height: 24px; }
      .rg-popup__svg--success { color: #16a34a; }
      .rg-popup__svg--warning { color: #ca8a04; }
      .rg-popup__svg--error { color: #dc2626; }

      .rg-popup__content { min-width: 0; flex: 1; padding-right: 24px; }
      .rg-popup__title { margin: 0; font-size: 16px; font-weight: 800; color: #0f172a; }
      .rg-popup__message { margin: 4px 0 0; font-size: 14px; line-height: 1.4; color: #64748b; }

      .rg-popup__close {
        position: absolute;
        right: 12px;
        top: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px; height: 28px;
        border-radius: 999px;
        border: none;
        background: transparent;
        color: #94a3b8;
        cursor: pointer;
        transition: all 0.15s ease;
      }
      .rg-popup__close:hover { background: #f1f5f9; color: #475569; }
      .rg-popup__closeicon { width: 20px; height: 20px; }
    `}</style>
  );
}