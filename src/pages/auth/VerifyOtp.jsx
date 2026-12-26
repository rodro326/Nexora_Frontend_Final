
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  ArrowRight,
  Mail,
  CheckCircle2,
  X,
  Sparkles,
} from "lucide-react";
import api from "../../services/api";

function VerifyOtp() {
  const navigate = useNavigate();

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const [toast, setToast] = useState({
    show: false,
    type: "success",
    title: "",
    message: "",
  });

  const email = localStorage.getItem("verify_email");
  const otp = digits.join("");

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const showToast = (type, title, message) => {
    setToast({ show: true, type, title, message });
  };

  const closeToast = () => {
    setToast((prev) => ({ ...prev, show: false }));
  };

  useEffect(() => {
    if (!toast.show) return;

    const timer = setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast.show]);

  const handleDigitChange = (index, value) => {
    const clean = value.replace(/[^0-9]/g, "").slice(-1);

    const nextDigits = [...digits];
    nextDigits[index] = clean;
    setDigits(nextDigits);

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^0-9]/g, "")
      .slice(0, 6);

    if (!pasted) return;

    e.preventDefault();

    const nextDigits = ["", "", "", "", "", ""];

    pasted.split("").forEach((char, i) => {
      nextDigits[i] = char;
    });

    setDigits(nextDigits);

    const lastIndex = Math.min(pasted.length, 6) - 1;
    inputRefs.current[lastIndex]?.focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    if (!email) {
      showToast(
        "error",
        "Email Not Found",
        "Please register again to continue."
      );

      setTimeout(() => navigate("/register"), 1200);
      return;
    }

    try {
      const response = await api.post("/verify-otp", {
        email,
        otp,
      });

      console.log(response.data);

      showToast(
        "success",
        "Email Verified!",
        "Your account is ready. Redirecting to login."
      );

      localStorage.removeItem("verify_email");

      setTimeout(() => navigate("/login"), 1200);
    } catch (error) {
      console.log("ERROR:", error);
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);
      console.log("ERRORS:", error.response?.data?.errors);

      showToast(
        "error",
        "Verification Failed",
        error.response?.data?.message || "OTP Verification Failed"
      );
    }
  };

  return (
    <div className="vo-page">
      {/* Background */}
      <div className="vo-bg-glow vo-bg-glow-one" />
      <div className="vo-bg-glow vo-bg-glow-two" />

      <div className="vo-dot-pattern vo-dot-pattern-one" />
      <div className="vo-dot-pattern vo-dot-pattern-two" />

      <div className="vo-wrap">
        {/* Brand */}
        <div className="vo-brand">
          <div className="vo-brand-icon">
            <Mail size={21} />
          </div>
          <span>NEXORA</span>
        </div>

        {/* Main Card */}
        <div className="vo-card">
          <div className="vo-card-decoration" />

          <div className="vo-iconrow">
            <div className="vo-iconbadge">
              <ShieldCheck size={34} strokeWidth={1.7} />
              <div className="vo-icon-sparkle">
                <Sparkles size={15} />
              </div>
            </div>
          </div>

          <div className="vo-heading">
            <span className="vo-eyebrow">
              <span className="vo-eyebrow-dot" />
              ACCOUNT SECURITY
            </span>

            <h2 className="vo-title">Verify your email</h2>

            <p className="vo-subtitle">
              You're almost there! Enter the verification SKU
              we sent to your email address.
            </p>
          </div>

          <form onSubmit={handleVerify}>
            {/* Email Box */}
            <div className="vo-emailbox">
              <div className="vo-email-icon">
                <Mail size={19} />
              </div>

              <div className="vo-email-content">
                <p className="vo-email-label">Verification email sent to</p>
                <p className="vo-email-value">{email}</p>
              </div>

              <CheckCircle2
                size={20}
                className="vo-email-check"
              />
            </div>

            {/* OTP Inputs */}
            <div className="vo-SKU-heading">
              <label>Enter 6-digit SKU</label>
              <span>6 DIGITS</span>
            </div>

            <div className="vo-otprow" onPaste={handlePaste}>
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-SKU"
                  maxLength={1}
                  value={digit}
                  onChange={(e) =>
                    handleDigitChange(index, e.target.value)
                  }
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={`vo-otpbox ${
                    digit ? "vo-otpbox-filled" : ""
                  }`}
                  aria-label={`OTP digit ${index + 1}`}
                />
              ))}
            </div>

            <button type="submit" className="vo-submitbtn">
              <span>Verify OTP</span>
              <ArrowRight size={19} />
            </button>
          </form>

          <div className="vo-security-note">
            <ShieldCheck size={16} />
            <span>Your verification is secure and protected.</span>
          </div>
        </div>

        <p className="vo-footnote">
          Didn't receive the email? Check your spam folder.
        </p>

        <p className="vo-copyright">
          © {new Date().getFullYear()} Nexora. All rights reserved.
        </p>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <div className={`vo-toast vo-toast-${toast.type}`}>
          <div className={`vo-toast-icon vo-toast-icon-${toast.type}`}>
            {toast.type === "success" ? (
              <CheckCircle2 size={21} />
            ) : (
              <X size={21} />
            )}
          </div>

          <div className="vo-toast-content">
            <p className="vo-toast-title">{toast.title}</p>
            <p className="vo-toast-message">{toast.message}</p>
          </div>

          <button
            type="button"
            onClick={closeToast}
            className="vo-toast-close"
            aria-label="Close notification"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <Styles />
    </div>
  );
}

export default VerifyOtp;

function Styles() {
  return (
    <style>{`
      * {
        box-sizing: border-box;
      }

      .vo-page {
        min-height: 100vh;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: #f0fdf8;
        padding: 28px 16px;
        font-family: Inter, -apple-system, BlinkMacSystemFont,
          "Segoe UI", sans-serif;
      }

      .vo-bg-glow {
        position: absolute;
        width: 390px;
        height: 390px;
        border-radius: 50%;
        filter: blur(85px);
        pointer-events: none;
      }

      .vo-bg-glow-one {
        top: -190px;
        left: -120px;
        background: rgba(16, 185, 129, 0.17);
      }

      .vo-bg-glow-two {
        bottom: -190px;
        right: -120px;
        background: rgba(5, 150, 105, 0.14);
      }

      .vo-dot-pattern {
        position: absolute;
        width: 140px;
        height: 140px;
        background-image: radial-gradient(
          #10b981 1.4px,
          transparent 1.4px
        );
        background-size: 17px 17px;
        opacity: 0.2;
        pointer-events: none;
      }

      .vo-dot-pattern-one {
        top: 10%;
        right: 9%;
      }

      .vo-dot-pattern-two {
        bottom: 9%;
        left: 8%;
      }

      .vo-wrap {
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 470px;
      }

      .vo-brand {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
        margin-bottom: 25px;
        color: #064e3b;
        font-size: 21px;
        font-weight: 850;
        letter-spacing: 2px;
      }

      .vo-brand-icon {
        width: 38px;
        height: 38px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        background: linear-gradient(135deg, #059669, #047857);
        box-shadow: 0 5px 14px rgba(5, 150, 105, 0.22);
      }

      .vo-card {
        position: relative;
        overflow: hidden;
        background: #ffffff;
        border: 1px solid #d1fae5;
        border-radius: 26px;
        padding: 38px 36px;
        box-shadow:
          0 25px 60px rgba(6, 78, 59, 0.08),
          0 4px 12px rgba(6, 78, 59, 0.03);
        animation: vo-card-in 0.6s ease both;
      }

      @keyframes vo-card-in {
        from {
          opacity: 0;
          transform: translateY(18px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .vo-card-decoration {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: linear-gradient(
          90deg,
          #059669,
          #34d399,
          #047857
        );
      }

      .vo-iconrow {
        display: flex;
        justify-content: center;
        margin-bottom: 23px;
      }

      .vo-iconbadge {
        width: 76px;
        height: 76px;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        border-radius: 23px;
        background: linear-gradient(135deg, #059669, #047857);
        box-shadow: 0 12px 25px rgba(5, 150, 105, 0.25);
        animation: vo-float 3s ease-in-out infinite;
      }

      @keyframes vo-float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }

      .vo-icon-sparkle {
        position: absolute;
        top: -7px;
        right: -7px;
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #047857;
        background: #d1fae5;
        border: 3px solid white;
        border-radius: 50%;
      }

      .vo-heading {
        text-align: center;
      }

      .vo-eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        color: #059669;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1.5px;
        margin-bottom: 10px;
      }

      .vo-eyebrow-dot {
        width: 7px;
        height: 7px;
        background: #10b981;
        border-radius: 50%;
        box-shadow: 0 0 0 4px #d1fae5;
      }

      .vo-title {
        margin: 0;
        color: #064e3b;
        font-size: 29px;
        font-weight: 850;
        letter-spacing: -0.8px;
      }

      .vo-subtitle {
        max-width: 330px;
        margin: 11px auto 27px;
        color: #64748b;
        font-size: 13px;
        line-height: 1.7;
      }

      .vo-emailbox {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 13px 14px;
        margin-bottom: 27px;
        border: 1px solid #d1fae5;
        border-radius: 14px;
        background: #f0fdf8;
      }

      .vo-email-icon {
        flex-shrink: 0;
        width: 39px;
        height: 39px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #059669;
        background: #d1fae5;
        border-radius: 11px;
      }

      .vo-email-content {
        min-width: 0;
        flex: 1;
      }

      .vo-email-label {
        margin: 0 0 4px;
        color: #64748b;
        font-size: 10px;
        font-weight: 600;
      }

      .vo-email-value {
        margin: 0;
        color: #065f46;
        font-size: 12px;
        font-weight: 750;
        word-break: break-all;
      }

      .vo-email-check {
        flex-shrink: 0;
        color: #10b981;
      }

      .vo-SKU-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 12px;
      }

      .vo-SKU-heading label {
        color: #334155;
        font-size: 12px;
        font-weight: 750;
      }

      .vo-SKU-heading span {
        color: #059669;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1px;
      }

      .vo-otprow {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-bottom: 27px;
      }

      .vo-otpbox {
        width: 49px;
        height: 57px;
        border: 1.5px solid #d1d5db;
        border-radius: 13px;
        outline: none;
        background: #f8fafc;
        text-align: center;
        font-size: 23px;
        font-weight: 800;
        color: #065f46;
        transition: all 0.2s ease;
        caret-color: #059669;
      }

      .vo-otpbox:focus {
        background: #ffffff;
        border-color: #059669;
        box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.12);
        transform: translateY(-2px);
      }

      .vo-otpbox-filled {
        background: #ecfdf5;
        border-color: #6ee7b7;
      }

      .vo-submitbtn {
        width: 100%;
        min-height: 52px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        border: none;
        border-radius: 14px;
        color: #ffffff;
        background: linear-gradient(110deg, #059669, #047857);
        box-shadow: 0 8px 18px rgba(5, 150, 105, 0.22);
        font-size: 14px;
        font-weight: 750;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .vo-submitbtn:hover {
        background: linear-gradient(110deg, #047857, #065f46);
        box-shadow: 0 11px 23px rgba(5, 150, 105, 0.3);
        transform: translateY(-2px);
      }

      .vo-submitbtn:active {
        transform: scale(0.98);
      }

      .vo-security-note {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        margin-top: 22px;
        color: #94a3b8;
        font-size: 11px;
      }

      .vo-security-note svg {
        color: #10b981;
      }

      .vo-footnote {
        margin: 20px 0 0;
        text-align: center;
        color: #64748b;
        font-size: 11px;
      }

      .vo-copyright {
        margin-top: 24px;
        text-align: center;
        color: #94a3b8;
        font-size: 10px;
      }

      /* Toast */
      .vo-toast {
        position: fixed;
        z-index: 9999;
        top: 22px;
        right: 22px;
        width: calc(100% - 44px);
        max-width: 390px;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 15px;
        border: 1px solid;
        border-radius: 15px;
        background: white;
        box-shadow: 0 15px 35px rgba(15, 23, 42, 0.12);
        animation: vo-toast-in 0.25s ease;
      }

      @keyframes vo-toast-in {
        from {
          opacity: 0;
          transform: translateY(-10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .vo-toast-success {
        border-color: #bbf7d0;
      }

      .vo-toast-error {
        border-color: #fecaca;
      }

      .vo-toast-icon {
        width: 35px;
        height: 35px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
      }

      .vo-toast-icon-success {
        color: #059669;
        background: #ecfdf5;
      }

      .vo-toast-icon-error {
        color: #dc2626;
        background: #fef2f2;
      }

      .vo-toast-content {
        min-width: 0;
        flex: 1;
      }

      .vo-toast-title {
        margin: 0;
        color: #0f172a;
        font-size: 13px;
        font-weight: 800;
      }

      .vo-toast-message {
        margin: 4px 0 0;
        color: #64748b;
        font-size: 12px;
        line-height: 1.5;
      }

      .vo-toast-close {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 3px;
        border: none;
        background: transparent;
        color: #94a3b8;
        cursor: pointer;
      }

      .vo-toast-close:hover {
        color: #334155;
      }

      @media (max-width: 480px) {
        .vo-page {
          padding: 22px 15px;
        }

        .vo-card {
          padding: 32px 19px;
          border-radius: 22px;
        }

        .vo-title {
          font-size: 25px;
        }

        .vo-otprow {
          gap: 7px;
        }

        .vo-otpbox {
          width: 43px;
          height: 52px;
          font-size: 21px;
        }

        .vo-dot-pattern {
          display: none;
        }

        .vo-toast {
          top: 12px;
          right: 12px;
          width: calc(100% - 24px);
        }
      }
    `}</style>
  );
}
