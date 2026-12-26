
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
  X,
  AlertTriangle,
  Zap,
} from "lucide-react";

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

  // INPUT CHANGE - ORIGINAL FUNCTIONALITY
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SHOW POPUP
  const showPopup = (type, title, message) => {
    setPopup({
      show: true,
      type,
      title,
      message,
    });
  };

  // CLOSE POPUP
  const closePopup = () => {
    setPopup((prev) => ({
      ...prev,
      show: false,
    }));
  };

  // PASSWORD STRENGTH - VISUAL ONLY
  const getPasswordStrength = () => {
    const password = formData.password;

    if (!password) {
      return {
        score: 0,
        label: "Enter a password",
        color: "#cbd5e1",
      };
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) {
      return {
        score,
        label: "Weak password",
        color: "#ef4444",
      };
    }

    if (score === 2) {
      return {
        score,
        label: "Fair password",
        color: "#f59e0b",
      };
    }

    if (score === 3) {
      return {
        score,
        label: "Good password",
        color: "#0d9488",
      };
    }

    return {
      score,
      label: "Strong password",
      color: "#059669",
    };
  };

  const passwordStrength = getPasswordStrength();

  const passwordsMatch =
    formData.password_confirmation.length > 0 &&
    formData.password === formData.password_confirmation;

  // REGISTER - ORIGINAL FUNCTIONALITY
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

      // SAVE EMAIL FOR OTP VERIFICATION
      localStorage.setItem("verify_email", formData.email);

      showPopup(
        "success",
        "Registration Successful",
        "Your OTP has been sent to your email address."
      );

      // AUTOMATICALLY OPEN OTP VERIFICATION PAGE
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
          error.response?.data?.message ||
            "Something went wrong. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <style>{`

        .register-page,
        .register-page * {
          box-sizing: border-box;
        }

        .register-page {
          min-height: 100vh;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #f8fafc;
          font-family: Inter, system-ui, sans-serif;
          overflow: hidden;
          position: relative;
        }

        /* LEFT PANEL */

        .register-left {
          min-height: 100vh;
          padding: 48px 60px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          overflow: hidden;
          color: white;

          background:
            radial-gradient(
              circle at 85% 15%,
              rgba(16,185,129,.28),
              transparent 35%
            ),
            linear-gradient(
              145deg,
              #064e3b,
              #022c22
            );
        }

        .register-left::before {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -180px;
          bottom: -150px;
          pointer-events: none;
        }

        .register-left::after {
          content: "";
          position: absolute;
          width: 290px;
          height: 290px;
          border: 1px solid rgba(255,255,255,.10);
          border-radius: 50%;
          right: -115px;
          bottom: -85px;
          pointer-events: none;
        }

        /* ANIMATED GLOW */

        .register-glow {
          position: absolute;
          width: 230px;
          height: 230px;
          border-radius: 50%;
          background: rgba(52,211,153,.18);
          filter: blur(65px);
          top: 35%;
          left: 20%;
          pointer-events: none;
          animation: registerGlow 7s ease-in-out infinite alternate;
        }

        @keyframes registerGlow {
          from {
            transform: translate(0, 0);
            opacity: .45;
          }

          to {
            transform: translate(50px, -35px);
            opacity: 1;
          }
        }

        .register-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 26px;
          font-weight: 800;
          letter-spacing: -1px;
          position: relative;
          z-index: 2;
        }

        .register-brand-icon {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          color: #064e3b;
          background: #d1fae5;
        }

        .register-left-content {
          max-width: 510px;
          position: relative;
          z-index: 2;
        }

        .register-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 15px;
          border-radius: 30px;
          color: #a7f3d0;
          background: rgba(255,255,255,.08);
          border: 1px solid rgba(255,255,255,.15);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: .5px;
          margin-bottom: 25px;
        }

        .register-left-content h1 {
          font-size: clamp(38px, 4vw, 58px);
          line-height: 1.15;
          letter-spacing: -2px;
          margin: 0;
          font-weight: 800;
        }

        .register-left-content h1 span {
          color: #6ee7b7;
        }

        .register-left-content p {
          color: #d1fae5;
          font-size: 15px;
          line-height: 1.8;
          margin-top: 22px;
          max-width: 420px;
        }

        .register-benefits {
          display: grid;
          gap: 18px;
          margin-top: 35px;
        }

        .register-benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #ecfdf5;
          font-size: 14px;
        }

        .register-benefit-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6ee7b7;
          background: rgba(255,255,255,.1);
        }

        .register-left-footer {
          color: #a7f3d0;
          font-size: 12px;
          position: relative;
          z-index: 2;
        }

        /* RIGHT PANEL */

        .register-right {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 30px 35px;
          background: #f8fafc;
          overflow-y: auto;
        }

        .register-container {
          width: 100%;
          max-width: 470px;
          padding: 12px 0;
        }

        .register-mobile-brand {
          display: none;
        }

        .register-back {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          border: none;
          background: transparent;
          color: #64748b;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
          margin-bottom: 25px;
          transition: .2s ease;
        }

        .register-back:hover {
          color: #059669;
          transform: translateX(-3px);
        }

        .register-secure {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #059669;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .register-heading {
          margin-bottom: 24px;
        }

        .register-heading h2 {
          font-size: 34px;
          font-weight: 800;
          letter-spacing: -1.3px;
          color: #0f172a;
          margin: 0 0 9px;
        }

        .register-heading h2 span {
          color: #059669;
        }

        .register-heading p {
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
          margin: 0;
        }

        /* FORM CARD */

        .register-form-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 25px;
          box-shadow: 0 15px 45px rgba(15,23,42,.05);
        }

        .register-field {
          margin-bottom: 17px;
        }

        .register-label {
          display: block;
          color: #1e293b;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .register-input-wrap {
          position: relative;
        }

        .register-input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          width: 18px;
          height: 18px;
          pointer-events: none;
        }

        .register-input {
          width: 100%;
          height: 48px;
          padding: 0 42px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          background: #fff;
          color: #334155;
          font-size: 13px;
          outline: none;
          transition: border-color .2s ease, box-shadow .2s ease;
        }

        .register-input::placeholder {
          color: #a0aec0;
        }

        .register-input:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 4px rgba(16,185,129,.10);
        }

        .register-eye {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 5px;
          border: none;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
        }

        .register-eye:hover {
          color: #059669;
        }

        /* PASSWORD STRENGTH */

        .register-strength {
          margin-top: 10px;
        }

        .register-strength-bars {
          display: flex;
          gap: 5px;
          margin-bottom: 6px;
        }

        .register-strength-bar {
          height: 4px;
          flex: 1;
          border-radius: 10px;
          background: #e2e8f0;
          transition: background .25s ease;
        }

        .register-strength-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11px;
          color: #94a3b8;
        }

        .register-strength-info strong {
          font-weight: 700;
        }

        /* PASSWORD MATCH */

        .register-match {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 8px;
          font-size: 11px;
          font-weight: 600;
        }

        /* TERMS */

        .register-checkbox-row {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin: 19px 0;
          cursor: pointer;
        }

        .register-checkbox {
          width: 17px;
          height: 17px;
          margin: 1px 0 0;
          flex-shrink: 0;
          accent-color: #059669;
          cursor: pointer;
        }

        .register-checkbox-text {
          color: #64748b;
          font-size: 12px;
          line-height: 1.6;
        }

        .register-terms-link {
          color: #059669;
          font-weight: 700;
          text-decoration: none;
          cursor: pointer;
        }

        .register-terms-link:hover {
          text-decoration: underline;
        }

        /* SUBMIT BUTTON */

        .register-submit {
          width: 100%;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: none;
          border-radius: 10px;
          color: white;
          background: #059669;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease, box-shadow .2s ease;
          box-shadow: 0 8px 20px rgba(5,150,105,.15);
        }

        .register-submit:hover:not(:disabled) {
          background: #047857;
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(5,150,105,.25);
        }

        .register-submit:active:not(:disabled) {
          transform: translateY(0);
        }

        .register-submit:disabled {
          opacity: .7;
          cursor: not-allowed;
        }

        .register-spinner {
          width: 17px;
          height: 17px;
          border: 2px solid rgba(255,255,255,.35);
          border-top-color: white;
          border-radius: 50%;
          animation: registerSpin .7s linear infinite;
        }

        @keyframes registerSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* LOGIN LINK */

        .register-login-row {
          text-align: center;
          color: #64748b;
          font-size: 13px;
          margin-top: 22px;
        }

        .register-login-link {
          color: #059669;
          font-weight: 700;
          margin-left: 5px;
          cursor: pointer;
          text-decoration: none;
        }

        .register-login-link:hover {
          text-decoration: underline;
        }

        .register-security {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          color: #94a3b8;
          font-size: 11px;
          margin-top: 23px;
        }

        /* POPUP NOTIFICATION */

        .register-popup-wrap {
          position: fixed;
          top: 22px;
          right: 22px;
          z-index: 99999;
          width: min(420px, calc(100vw - 32px));
          animation: registerPopupIn .3s ease;
        }

        @keyframes registerPopupIn {
          from {
            opacity: 0;
            transform: translateY(-12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .register-popup {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px;
          border: 1px solid;
          border-radius: 15px;
          background: white;
          box-shadow: 0 20px 45px rgba(15,23,42,.15);
        }

        .register-popup--success {
          border-color: #bbf7d0;
        }

        .register-popup--error {
          border-color: #fecaca;
        }

        .register-popup--warning {
          border-color: #fde68a;
        }

        .register-popup-icon {
          width: 43px;
          height: 43px;
          min-width: 43px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
        }

        .register-popup-content {
          flex: 1;
          min-width: 0;
        }

        .register-popup-content h3 {
          margin: 0 0 4px;
          color: #0f172a;
          font-size: 14px;
          font-weight: 700;
        }

        .register-popup-content p {
          margin: 0;
          color: #64748b;
          font-size: 12px;
          line-height: 1.5;
        }

        .register-popup-close {
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: #94a3b8;
          cursor: pointer;
          padding: 5px;
        }

        .register-popup-close:hover {
          color: #334155;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .register-page {
            grid-template-columns: 1fr;
          }

          .register-left {
            display: none;
          }

          .register-right {
            min-height: 100vh;
            padding: 30px 20px;
          }
        }

        @media (max-width: 520px) {
          .register-right {
            padding: 22px 16px;
          }

          .register-container {
            max-width: 440px;
          }

          .register-mobile-brand {
            display: flex;
            align-items: center;
            gap: 9px;
            margin-bottom: 25px;
            color: #064e3b;
            font-size: 21px;
            font-weight: 800;
          }

          .register-mobile-brand-icon {
            width: 38px;
            height: 38px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 11px;
            background: #d1fae5;
            color: #047857;
          }

          .register-heading h2 {
            font-size: 29px;
          }

          .register-form-card {
            padding: 21px 17px;
          }

          .register-back {
            margin-bottom: 20px;
          }

          .register-popup-wrap {
            top: 12px;
            right: 12px;
            width: calc(100vw - 24px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .register-page *,
          .register-page *::before,
          .register-page *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }

      `}</style>

      {/* ANIMATED BACKGROUND */}

      <div className="register-left">

        <div className="register-glow" />

        {/* BRAND */}

        <div className="register-brand">
          <div className="register-brand-icon">
            <ShoppingBag size={25} />
          </div>

          NEXORA
        </div>

        {/* PROMOTIONAL CONTENT */}

        <div className="register-left-content">

          <div className="register-tag">
            <Sparkles size={15} />
            JOIN THE NEXORA COMMUNITY
          </div>

          <h1>
            Start Your
            <br />
            Journey with
            <br />
            <span>Nexora.</span>
          </h1>

          <p>
            Create your account and discover a smarter
            way to shop. Explore technology, manage your
            orders and enjoy a seamless experience.
          </p>

          <div className="register-benefits">

            <div className="register-benefit">
              <div className="register-benefit-icon">
                <CheckCircle2 size={17} />
              </div>

              Quick and easy registration
            </div>

            <div className="register-benefit">
              <div className="register-benefit-icon">
                <ShieldCheck size={17} />
              </div>

              Secure account protection
            </div>

            <div className="register-benefit">
              <div className="register-benefit-icon">
                <Zap size={17} />
              </div>

              A better shopping experience
            </div>

          </div>

        </div>

        <div className="register-left-footer">
          © {new Date().getFullYear()} Nexora. All rights reserved.
        </div>

      </div>

      {/* RIGHT REGISTER SECTION */}

      <div className="register-right">

        <div className="register-container">

          {/* MOBILE BRAND */}

          <div className="register-mobile-brand">
            <div className="register-mobile-brand-icon">
              <ShoppingBag size={21} />
            </div>

            NEXORA
          </div>

          {/* BACK BUTTON */}

          <button
            type="button"
            className="register-back"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} />
            Back
          </button>

          {/* HEADER */}

          <div className="register-heading">

            <div className="register-secure">
              <ShieldCheck size={16} />
              CREATE YOUR ACCOUNT
            </div>

            <h2>
              Create your <span>account</span>
            </h2>

            <p>
              Join Nexora today. It only takes a few minutes.
            </p>

          </div>

          {/* REGISTER FORM */}

          <div className="register-form-card">

            <form onSubmit={handleSubmit}>

              {/* FULL NAME */}

              <div className="register-field">

                <label className="register-label">
                  Full Name
                </label>

                <div className="register-input-wrap">

                  <User className="register-input-icon" />

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="register-input"
                    autoComplete="name"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div className="register-field">

                <label className="register-label">
                  Email Address
                </label>

                <div className="register-input-wrap">

                  <Mail className="register-input-icon" />

                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="register-input"
                    autoComplete="email"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div className="register-field">

                <label className="register-label">
                  Password
                </label>

                <div className="register-input-wrap">

                  <Lock className="register-input-icon" />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Minimum 8 characters"
                    value={formData.password}
                    onChange={handleChange}
                    className="register-input"
                    style={{ paddingRight: "43px" }}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="register-eye"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                {/* DYNAMIC PASSWORD STRENGTH */}

                {formData.password.length > 0 && (
                  <div className="register-strength">

                    <div className="register-strength-bars">

                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className="register-strength-bar"
                          style={{
                            background:
                              passwordStrength.score >= level
                                ? passwordStrength.color
                                : "#e2e8f0",
                          }}
                        />
                      ))}

                    </div>

                    <div className="register-strength-info">

                      <span>Password strength</span>

                      <strong
                        style={{
                          color: passwordStrength.color,
                        }}
                      >
                        {passwordStrength.label}
                      </strong>

                    </div>

                  </div>
                )}

              </div>

              {/* CONFIRM PASSWORD */}

              <div className="register-field">

                <label className="register-label">
                  Confirm Password
                </label>

                <div className="register-input-wrap">

                  <Lock className="register-input-icon" />

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    name="password_confirmation"
                    placeholder="Re-enter your password"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    className="register-input"
                    style={{ paddingRight: "43px" }}
                    autoComplete="new-password"
                  />

                  <button
                    type="button"
                    className="register-eye"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                {/* DYNAMIC PASSWORD MATCH */}

                {formData.password_confirmation.length > 0 && (

                  <div
                    className="register-match"
                    style={{
                      color: passwordsMatch
                        ? "#059669"
                        : "#dc2626",
                    }}
                  >

                    {passwordsMatch ? (
                      <>
                        <CheckCircle2 size={14} />
                        Passwords match
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={14} />
                        Passwords do not match
                      </>
                    )}

                  </div>

                )}

              </div>

              {/* TERMS */}

              <label className="register-checkbox-row">

                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="register-checkbox"
                />

                <span className="register-checkbox-text">

                  I agree to the{" "}

                  <span
                    className="register-terms-link"
                    onClick={() => navigate("/terms-conditions")}
                  >
                    Terms & Conditions
                  </span>

                </span>

              </label>

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={loading}
                className="register-submit"
              >

                {loading ? (
                  <>
                    <span className="register-spinner" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight size={18} />
                  </>
                )}

              </button>

            </form>

          </div>

          {/* LOGIN LINK */}

          <p className="register-login-row">

            Already have an account?

            <a
              href="/login"
              className="register-login-link"
            >
              Sign in
            </a>

          </p>

          {/* SECURITY */}

          <div className="register-security">
            <ShieldCheck size={15} />
            Your information is protected and secure
          </div>

        </div>

      </div>

      {/* POPUP NOTIFICATION */}

      {popup.show && (

        <div className="register-popup-wrap">

          <div className={`register-popup register-popup--${popup.type}`}>

            <div
              className="register-popup-icon"
              style={{
                background:
                  popup.type === "success"
                    ? "#dcfce7"
                    : popup.type === "warning"
                    ? "#fef9c3"
                    : "#fee2e2",

                color:
                  popup.type === "success"
                    ? "#16a34a"
                    : popup.type === "warning"
                    ? "#ca8a04"
                    : "#dc2626",
              }}
            >

              {popup.type === "success" ? (
                <CheckCircle2 size={23} />
              ) : popup.type === "warning" ? (
                <AlertTriangle size={23} />
              ) : (
                <ShieldCheck size={23} />
              )}

            </div>

            <div className="register-popup-content">

              <h3>{popup.title}</h3>

              <p>{popup.message}</p>

            </div>

            <button
              type="button"
              className="register-popup-close"
              onClick={closePopup}
              aria-label="Close notification"
            >
              <X size={18} />
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Register;
