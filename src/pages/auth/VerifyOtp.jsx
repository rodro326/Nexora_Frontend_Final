import { useEffect, useRef, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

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

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const otp = digits.join("");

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
    const pasted = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, 6);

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
      <Styles />

      {/* Background */}
      <div className="vo-blob vo-blob--tl" />
      <div className="vo-blob vo-blob--br" />
      <div className="vo-dotgrid vo-dotgrid--bl" />
      <div className="vo-dotgrid vo-dotgrid--tr" />

      <div className="vo-wrap">
        <div className="vo-card">
          {/* Icon badge */}
          <div className="vo-iconrow">
            <div className="vo-iconbadge">
              <svg
                className="vo-iconsvg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
          </div>

          <h2 className="vo-title">Verify your email</h2>

          <p className="vo-subtitle">
            Enter the 6-digit code we sent to your inbox
          </p>

          <form onSubmit={handleVerify}>
            <div className="vo-emailbox">
              <p className="vo-emailbox__label">Code sent to</p>
              <p className="vo-emailbox__value">{email}</p>
            </div>

            <div className="vo-otprow" onPaste={handlePaste}>
              {digits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className={`vo-otpbox ${digit ? "vo-otpbox--filled" : ""}`}
                />
              ))}
            </div>

            <button type="submit" className="vo-submitbtn">
              Verify OTP
              <ArrowRight size={18} />
            </button>
          </form>
        </div>

        <p className="vo-footnote">
          Check your spam folder if you don't see the email.
        </p>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <div className={`vo-toast vo-toast--${toast.type}`}>
          <div className={`vo-toast__iconwrap vo-toast__iconwrap--${toast.type}`}>
            {toast.type === "success" ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#16a34a" strokeWidth="2" />
                <path
                  d="M8.5 12.5l2.2 2.2L15.5 9.5"
                  stroke="#16a34a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#dc2626" strokeWidth="2" />
                <path d="M12 8v4.5" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 15.5h.01" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            )}
          </div>

          <div className="vo-toast__content">
            <p className="vo-toast__title">{toast.title}</p>
            <p className="vo-toast__message">{toast.message}</p>
          </div>

          <button type="button" onClick={closeToast} className="vo-toast__close" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M6 6L18 18M6 18L18 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

export default VerifyOtp;

// =====================================================
// Minimal inline icon (no external icon lib needed)
// =====================================================

function ArrowRight({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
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

      .vo-page {
        position: relative;
        height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        background: #f8fafc;
        padding: 16px;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      }
      @media (min-width: 640px) { .vo-page { padding: 24px; } }

      .vo-blob {
        position: absolute;
        pointer-events: none;
        width: 26rem; height: 26rem;
        border-radius: 999px;
        filter: blur(64px);
      }
      .vo-blob--tl { top: -9rem; left: -8rem; background: rgba(191,219,254,0.5); }
      .vo-blob--br { bottom: -9rem; right: -8rem; background: rgba(199,210,254,0.5); }

      .vo-dotgrid {
        position: absolute;
        pointer-events: none;
        display: none;
        width: 140px;
        height: 140px;
        background-image: radial-gradient(#94a3b8 1.5px, transparent 1.5px);
        background-size: 18px 18px;
        opacity: 0.5;
      }
      @media (min-width: 1024px) { .vo-dotgrid { display: block; } }
      .vo-dotgrid--tr { top: 8%; right: 8%; }
      .vo-dotgrid--bl { bottom: 8%; left: 8%; }

      .vo-wrap {
        position: relative;
        width: 100%;
        max-width: 460px;
        max-height: 100%;
        display: flex;
        flex-direction: column;
      }

      .vo-card {
        border-radius: 28px;
        background: #fff;
        border: 1px solid #f1f5f9;
        box-shadow: 0 25px 50px -12px rgba(30,58,138,0.12);
        padding: 32px 28px;
        overflow-y: auto;
        min-height: 0;
      }
      @media (min-width: 640px) { .vo-card { padding: 40px 40px; } }

      .vo-iconrow { display: flex; justify-content: center; margin-bottom: 22px; }
      .vo-iconbadge {
        width: 64px; height: 64px;
        border-radius: 18px;
        background: linear-gradient(to bottom right, #4f46e5, #3b82f6);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 25px -5px rgba(79,70,229,0.35);
      }
      .vo-iconsvg { width: 32px; height: 32px; color: #fff; }

      .vo-title {
        margin: 0;
        text-align: center;
        font-size: 26px;
        font-weight: 800;
        letter-spacing: -0.01em;
        color: #0f172a;
      }
      @media (min-width: 640px) { .vo-title { font-size: 30px; } }

      .vo-subtitle {
        margin: 8px 0 28px;
        text-align: center;
        font-size: 14px;
        color: #64748b;
      }

      .vo-emailbox {
        margin-bottom: 26px;
        border-radius: 16px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        padding: 12px 16px;
        text-align: center;
      }
      .vo-emailbox__label {
        margin: 0;
        font-size: 11px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #94a3b8;
      }
      .vo-emailbox__value {
        margin: 4px 0 0;
        font-weight: 700;
        font-size: 14px;
        color: #4f46e5;
        word-break: break-all;
      }

      .vo-otprow {
        display: flex;
        justify-content: center;
        gap: 10px;
        margin-bottom: 26px;
      }
      @media (min-width: 640px) { .vo-otprow { gap: 12px; } }

      .vo-otpbox {
        width: 46px; height: 56px;
        border-radius: 14px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        text-align: center;
        font-size: 24px;
        font-weight: 700;
        color: #1e293b;
        outline: none;
        transition: all 0.15s ease;
      }
      @media (min-width: 640px) { .vo-otpbox { width: 52px; height: 60px; } }
      .vo-otpbox:focus {
        background: #fff;
        border-color: #6366f1;
        box-shadow: 0 0 0 3px rgba(99,102,241,0.15);
      }
      .vo-otpbox--filled { background: #fff; border-color: #c7d2fe; }

      .vo-submitbtn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        color: #fff;
        padding: 14px;
        border-radius: 16px;
        border: none;
        font-weight: 700;
        font-size: 16px;
        cursor: pointer;
        background: linear-gradient(to right, #4f46e5, #2563eb);
        box-shadow: 0 10px 20px -5px rgba(79,70,229,0.3);
        transition: all 0.15s ease;
      }
      .vo-submitbtn:hover { background: linear-gradient(to right, #4338ca, #1d4ed8); }
      .vo-submitbtn:active { transform: scale(0.99); }

      .vo-footnote {
        margin: 18px 0 0;
        text-align: center;
        font-size: 12px;
        color: #94a3b8;
      }

      /* TOAST */
      .vo-toast {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        width: calc(100% - 40px);
        max-width: 380px;
        border-radius: 16px;
        background: #fff;
        border: 1px solid;
        padding: 14px 16px;
        box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1);
        animation: vo-toast-in 0.25s ease;
      }
      @keyframes vo-toast-in {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .vo-toast--success { border-color: #bbf7d0; }
      .vo-toast--error { border-color: #fecaca; }

      .vo-toast__iconwrap {
        flex: none;
        width: 34px; height: 34px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .vo-toast__iconwrap--success { background: #f0fdf4; }
      .vo-toast__iconwrap--error { background: #fef2f2; }

      .vo-toast__content { min-width: 0; flex: 1; }
      .vo-toast__title { margin: 0; font-size: 14px; font-weight: 700; color: #0f172a; }
      .vo-toast__message { margin: 2px 0 0; font-size: 13px; color: #64748b; }

      .vo-toast__close {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 24px; height: 24px;
        border: none;
        background: transparent;
        color: #94a3b8;
        cursor: pointer;
        padding: 0;
        transition: color 0.15s ease;
      }
      .vo-toast__close:hover { color: #475569; }
    `}</style>
  );
}