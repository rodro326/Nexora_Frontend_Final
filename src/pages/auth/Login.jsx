
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Star,
  CheckCircle2,
  X,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

const trustBadges = [
  { icon: ShieldCheck, label: "SSL Secured" },
  { icon: Star, label: "4.9 Rated" },
  { icon: CheckCircle2, label: "Trusted by 10K+" },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const [notification, setNotification] = useState({
    show: false,
    type: "",
    title: "",
    message: "",
  });

  // NOTIFICATION
  const showNotification = (type, title, message) => {
    setNotification({
      show: true,
      type,
      title,
      message,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        title: "",
        message: "",
      });
    }, 3000);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // LOGIN - ORIGINAL FUNCTIONALITY
  const handleLogin = async () => {
    if (!formData.email.trim()) {
      showNotification(
        "error",
        "Email Required",
        "Please enter your email address."
      );
      return;
    }

    if (!formData.password.trim()) {
      showNotification(
        "error",
        "Password Required",
        "Please enter your password."
      );
      return;
    }

    try {
      setLoading(true);

      // CLEAR OLD SESSIONS
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      localStorage.removeItem("technician_token");
      localStorage.removeItem("technician_user");

      // TRY NORMAL LOGIN FIRST
      let response;

      try {
        response = await api.post("/login", {
          email: formData.email.trim(),
          password: formData.password,
        });
      } catch (loginError) {
        console.log(
          "Normal login failed. Trying technician login..."
        );

        response = await api.post("/technician/login", {
          email: formData.email.trim(),
          password: formData.password,
        });
      }

      console.log("LOGIN RESPONSE:", response.data);

      // GET RESPONSE DATA
      const responseData = response.data || {};

      let loggedInUser =
        responseData.user ||
        responseData.data?.user ||
        null;

      const loggedInToken =
        responseData.token ||
        responseData.access_token ||
        responseData.data?.token ||
        responseData.data?.access_token ||
        null;

      // TOKEN CHECK
      if (!loggedInToken) {
        showNotification(
          "error",
          "Login Error",
          "Login response did not contain an authentication token."
        );
        return;
      }

      // USER CHECK
      if (!loggedInUser) {
        showNotification(
          "error",
          "Login Error",
          "Login response did not contain user information."
        );
        return;
      }

      // DETECT TECHNICIAN
      const isTechnician =
        response.config?.url === "/technician/login" ||
        response.config?.url?.endsWith("/technician/login");

      // TECHNICIAN LOGIN
      if (isTechnician) {
        loggedInUser = {
          ...loggedInUser,
          role: "technician",
        };

        localStorage.setItem(
          "technician_token",
          String(loggedInToken)
        );

        localStorage.setItem(
          "technician_user",
          JSON.stringify(loggedInUser)
        );

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_user");

        window.dispatchEvent(
          new Event("technician-login")
        );

        showNotification(
          "success",
          "Login Successful!",
          `Welcome back, ${loggedInUser?.name || "Technician"}.`
        );

        setTimeout(() => {
          navigate("/technician/dashboard", {
            replace: true,
          });
        }, 1000);

        return;
      }

      // ADMIN LOGIN
      if (loggedInUser?.role === "admin") {
        localStorage.setItem(
          "admin_token",
          String(loggedInToken)
        );

        localStorage.setItem(
          "admin_user",
          JSON.stringify(loggedInUser)
        );

        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("technician_token");
        localStorage.removeItem("technician_user");

        window.dispatchEvent(
          new Event("admin-login")
        );

        showNotification(
          "success",
          "Login Successful!",
          `Welcome back, ${loggedInUser?.name || "Admin"}.`
        );

        setTimeout(() => {
          navigate("/admin/dashboard", {
            replace: true,
          });
        }, 1000);

        return;
      }

      // CUSTOMER LOGIN
      localStorage.setItem(
        "token",
        String(loggedInToken)
      );

      localStorage.setItem(
        "user",
        JSON.stringify(loggedInUser)
      );

      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");
      localStorage.removeItem("technician_token");
      localStorage.removeItem("technician_user");

      // CUSTOMER LOGIN EVENT
      window.dispatchEvent(new Event("login"));

      showNotification(
        "success",
        "Login Successful!",
        `Welcome back, ${loggedInUser?.name || "User"}.`
      );

      // CUSTOMER ALWAYS GOES TO HOME PAGE
      setTimeout(() => {
        navigate("/", {
          replace: true,
        });
      }, 1000);

    } catch (error) {
      console.error("Login Error:", error);

      console.error(
        "Login Error Response:",
        error.response?.data
      );

      console.error(
        "Login Error Status:",
        error.response?.status
      );

      const backendMessage =
        error.response?.data?.message;

      showNotification(
        "error",
        "Login Failed",
        backendMessage ||
          "Invalid email or password. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // ENTER KEY
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) {
      handleLogin();
    }
  };

  return (
    <>
      <style>{`
        .login-page,
        .login-page * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #f8fafc;
          font-family: Inter, system-ui, sans-serif;
        }

        /* LEFT PANEL */

        .login-left {
          min-height: 100vh;
          padding: 48px 60px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          overflow: hidden;
          position: relative;
          background:
            radial-gradient(
              circle at 85% 15%,
              rgba(16,185,129,.25),
              transparent 35%
            ),
            linear-gradient(
              145deg,
              #064e3b,
              #022c22
            );
        }

        .login-left::after {
          content: "";
          position: absolute;
          width: 420px;
          height: 420px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -200px;
          bottom: -160px;
          pointer-events: none;
        }

        .login-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 26px;
          font-weight: 800;
          letter-spacing: -1px;
          position: relative;
          z-index: 1;
        }

        .login-brand-icon {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          color: #064e3b;
          background: #d1fae5;
        }

        .login-left-content {
          max-width: 510px;
          position: relative;
          z-index: 1;
        }

        .login-tag {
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

        .login-left-content h1 {
          font-size: clamp(38px, 4vw, 58px);
          line-height: 1.15;
          letter-spacing: -2px;
          margin: 0;
          font-weight: 800;
        }

        .login-left-content h1 span {
          color: #6ee7b7;
        }

        .login-left-content p {
          color: #d1fae5;
          font-size: 15px;
          line-height: 1.8;
          margin-top: 22px;
          max-width: 420px;
        }

        .login-features {
          display: grid;
          gap: 18px;
          margin-top: 35px;
        }

        .login-feature {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #ecfdf5;
          font-size: 14px;
        }

        .login-feature-icon {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6ee7b7;
          background: rgba(255,255,255,.1);
        }

        .login-left-footer {
          color: #a7f3d0;
          font-size: 12px;
          position: relative;
          z-index: 1;
        }

        /* RIGHT PANEL */

        .login-right {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 35px;
          background: #f8fafc;
        }

        .login-container {
          width: 100%;
          max-width: 440px;
        }

        .login-secure {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #059669;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 17px;
        }

        .login-welcome {
          font-size: 36px;
          font-weight: 800;
          letter-spacing: -1.3px;
          color: #0f172a;
          margin: 0 0 10px;
        }

        .login-subtitle {
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
          margin: 0 0 30px;
        }

        .login-form-card {
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          padding: 30px;
          box-shadow: 0 15px 45px rgba(15,23,42,.05);
        }

        .login-label {
          display: block;
          color: #1e293b;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 9px;
        }

        .login-input-wrap {
          position: relative;
          margin-bottom: 23px;
        }

        .login-input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          width: 18px;
          height: 18px;
          pointer-events: none;
        }

        .login-input {
          width: 100%;
          height: 52px;
          padding: 0 45px;
          border: 1px solid #e2e8f0;
          border-radius: 11px;
          background: #fff;
          color: #334155;
          font-size: 14px;
          outline: none;
          transition: .2s ease;
        }

        .login-input:focus {
          border-color: #10b981;
          box-shadow: 0 0 0 4px rgba(16,185,129,.10);
        }

        .login-input::placeholder {
          color: #a0aec0;
        }

        .login-forgot {
          border: none;
          background: transparent;
          color: #059669;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .login-forgot:hover {
          color: #047857;
          text-decoration: underline;
        }

        .login-password-toggle {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-submit {
          width: 100%;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: none;
          border-radius: 11px;
          color: white;
          background: #059669;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s ease;
          margin-top: 5px;
        }

        .login-submit:hover:not(:disabled) {
          background: #047857;
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(5,150,105,.2);
        }

        .login-submit:disabled {
          opacity: .7;
          cursor: not-allowed;
        }

        .login-register {
          text-align: center;
          color: #64748b;
          font-size: 13px;
          margin-top: 25px;
        }

        .login-register a {
          color: #059669;
          font-weight: 700;
          text-decoration: none;
        }

        .login-register a:hover {
          text-decoration: underline;
        }

        .login-security {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          color: #94a3b8;
          font-size: 12px;
          margin-top: 30px;
        }

        /* NOTIFICATION */

        .login-notification {
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 99999;
          width: min(420px, calc(100vw - 32px));
          background: white;
          border-radius: 15px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 13px;
          box-shadow: 0 20px 45px rgba(15,23,42,.15);
        }

        .login-notification-icon {
          width: 44px;
          height: 44px;
          min-width: 44px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-notification-content {
          flex: 1;
          min-width: 0;
        }

        .login-notification-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 4px;
        }

        .login-notification-message {
          font-size: 12px;
          color: #64748b;
          line-height: 1.5;
        }

        .login-notification-close {
          width: 28px;
          height: 28px;
          border: none;
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .login-page {
            grid-template-columns: 1fr;
          }

          .login-left {
            display: none;
          }

          .login-right {
            min-height: 100vh;
            padding: 35px 20px;
          }
        }

        @media (max-width: 480px) {
          .login-form-card {
            padding: 23px 19px;
          }

          .login-welcome {
            font-size: 30px;
          }

          .login-notification {
            top: 16px;
            right: 16px;
            width: calc(100vw - 32px);
          }
        }
      `}</style>

      {/* NOTIFICATION */}
      {notification.show && (
        <div
          className="login-notification"
          role="alert"
          style={{
            border:
              notification.type === "success"
                ? "1px solid #bbf7d0"
                : "1px solid #fecaca",
          }}
        >
          <div
            className="login-notification-icon"
            style={{
              background:
                notification.type === "success"
                  ? "#dcfce7"
                  : "#fee2e2",
              color:
                notification.type === "success"
                  ? "#16a34a"
                  : "#dc2626",
            }}
          >
            {notification.type === "success" ? (
              <CheckCircle2 size={24} />
            ) : (
              <ShieldCheck size={24} />
            )}
          </div>

          <div className="login-notification-content">
            <div className="login-notification-title">
              {notification.title}
            </div>

            <div className="login-notification-message">
              {notification.message}
            </div>
          </div>

          <button
            type="button"
            className="login-notification-close"
            onClick={() =>
              setNotification({
                show: false,
                type: "",
                title: "",
                message: "",
              })
            }
          >
            <X size={17} color="#94a3b8" />
          </button>
        </div>
      )}

      {/* LOGIN PAGE */}
      <div className="login-page">

        {/* LEFT PROMOTIONAL SECTION */}
        <div className="login-left">

          <div className="login-brand">
            <div className="login-brand-icon">
              <ShoppingBag size={25} />
            </div>
            NEXORA
          </div>

          <div className="login-left-content">

            <div className="login-tag">
              <Sparkles size={15} />
              YOUR SMART SHOPPING DESTINATION
            </div>

            <h1>
              Discover More.
              <br />
              Shop <span>Smarter.</span>
            </h1>

            <p>
              Welcome to Nexora. Explore quality products,
              manage your orders and enjoy a seamless
              shopping experience.
            </p>

            <div className="login-features">

              <div className="login-feature">
                <div className="login-feature-icon">
                  <CheckCircle2 size={17} />
                </div>
                Easy and convenient shopping
              </div>

              <div className="login-feature">
                <div className="login-feature-icon">
                  <CheckCircle2 size={17} />
                </div>
                Secure account access
              </div>

              <div className="login-feature">
                <div className="login-feature-icon">
                  <CheckCircle2 size={17} />
                </div>
                Track and manage your orders
              </div>

            </div>
          </div>

          <div className="login-left-footer">
            © {new Date().getFullYear()} Nexora. All rights reserved.
          </div>

        </div>

        {/* RIGHT LOGIN SECTION */}
        <div className="login-right">

          <div className="login-container">

            <div className="login-secure">
              <ShieldCheck size={17} />
              SECURE SIGN IN
            </div>

            <h2 className="login-welcome">
              Welcome back!
            </h2>

            <p className="login-subtitle">
              Please enter your details to access your account.
            </p>

            <div className="login-form-card">

              {/* EMAIL */}
              <label className="login-label">
                Email Address
              </label>

              <div className="login-input-wrap">
                <Mail className="login-input-icon" />

                <input
                  className="login-input"
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder="email@example.com"
                />
              </div>

              {/* PASSWORD */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "9px",
                }}
              >
                <label className="login-label" style={{ margin: 0 }}>
                  Password
                </label>

                <button
                  type="button"
                  className="login-forgot"
                  onClick={() => navigate("/forgot-password")}
                >
                  Forgot password?
                </button>
              </div>

              <div className="login-input-wrap">
                <Lock className="login-input-icon" />

                <input
                  className="login-input"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} color="#94a3b8" />
                  ) : (
                    <Eye size={18} color="#94a3b8" />
                  )}
                </button>
              </div>

              {/* LOGIN BUTTON */}
              <button
                type="button"
                onClick={handleLogin}
                disabled={loading}
                className="login-submit"
              >
                {loading ? "Signing In..." : "Sign In"}

                {!loading && <ArrowRight size={18} />}
              </button>

            </div>

            {/* REGISTER */}
            <p className="login-register">
              Don't have an account?{" "}

              <a href="/register">
                Create one free
              </a>
            </p>

            {/* TRUST BADGES */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "16px",
                flexWrap: "wrap",
                marginTop: "25px",
              }}
            >
              {trustBadges.map(
                ({ icon: Icon, label }) => (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <Icon
                      style={{
                        width: "14px",
                        height: "14px",
                        color: "#94a3b8",
                      }}
                    />

                    <span
                      style={{
                        fontSize: "12px",
                        color: "#94a3b8",
                      }}
                    >
                      {label}
                    </span>
                  </div>
                )
              )}
            </div>

            <div className="login-security">
              <ShieldCheck size={15} />
              Your information is protected and secure
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
