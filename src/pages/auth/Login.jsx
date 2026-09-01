import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../services/api";

import {
  Zap,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Star,
  CheckCircle2,
  X,
} from "lucide-react";

const stats = [
  { value: "10K+", label: "Customers" },
  { value: "5K+", label: "Installations" },
  { value: "98%", label: "Satisfaction" },
];

const trustBadges = [
  { icon: ShieldCheck, label: "SSL Secured" },
  { icon: Star, label: "4.9 Rated" },
  { icon: CheckCircle2, label: "Trusted by 10K+" },
];

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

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

  // =====================================================
  // NOTIFICATION
  // =====================================================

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

  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // =====================================================
  // LOGIN
  // =====================================================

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

      // =================================================
      // CLEAR ALL OLD SESSIONS
      // =================================================

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");

      localStorage.removeItem("technician_token");
      localStorage.removeItem("technician_user");

      // =================================================
      // STEP 1
      // TRY NORMAL LOGIN FIRST
      // =================================================

      let response;

      try {
        response = await api.post("/login", {
          email: formData.email.trim(),
          password: formData.password,
        });
      } catch (loginError) {
        // =================================================
        // NORMAL LOGIN FAILED
        // TRY TECHNICIAN LOGIN
        // =================================================

        console.log(
          "Normal login failed. Trying technician login..."
        );

        try {
          response = await api.post("/technician/login", {
            email: formData.email.trim(),
            password: formData.password,
          });
        } catch (technicianError) {
          throw technicianError;
        }
      }

      console.log("=================================");
      console.log("LOGIN RESPONSE:", response.data);
      console.log("LOGIN USER:", response.data?.user);
      console.log("LOGIN TOKEN:", response.data?.token);
      console.log("=================================");

      // =================================================
      // GET RESPONSE DATA
      // =================================================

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

      // =================================================
      // TOKEN CHECK
      // =================================================

      if (!loggedInToken) {
        console.error(
          "LOGIN SUCCESS BUT TOKEN NOT FOUND:",
          responseData
        );

        showNotification(
          "error",
          "Login Error",
          "Login response did not contain an authentication token."
        );

        return;
      }

      // =================================================
      // USER CHECK
      // =================================================

      if (!loggedInUser) {
        console.error(
          "LOGIN SUCCESS BUT USER NOT FOUND:",
          responseData
        );

        showNotification(
          "error",
          "Login Error",
          "Login response did not contain user information."
        );

        return;
      }

      // =================================================
      // DETECT TECHNICIAN
      // =================================================

      const isTechnician =
        response.config?.url === "/technician/login" ||
        response.config?.url?.endsWith("/technician/login");

      // =================================================
      // IF TECHNICIAN
      // =================================================

      if (isTechnician) {
        loggedInUser = {
          ...loggedInUser,
          role: "technician",
        };

        // SAVE TECHNICIAN TOKEN

        localStorage.setItem(
          "technician_token",
          String(loggedInToken)
        );

        // SAVE TECHNICIAN USER

        localStorage.setItem(
          "technician_user",
          JSON.stringify(loggedInUser)
        );

        // REMOVE CUSTOMER SESSION

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // REMOVE ADMIN SESSION

        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_user");

        // VERIFY TECHNICIAN SESSION

        console.log(
          "TECHNICIAN TOKEN SAVED:",
          localStorage.getItem("technician_token")
        );

        console.log(
          "TECHNICIAN USER SAVED:",
          localStorage.getItem("technician_user")
        );

        // TECHNICIAN LOGIN EVENT

        window.dispatchEvent(
          new Event("technician-login")
        );

        // SUCCESS NOTIFICATION

        showNotification(
          "success",
          "Login Successful!",
          `Welcome back, ${
            loggedInUser?.name || "Technician"
          }.`
        );

        // TECHNICIAN REDIRECT

        setTimeout(() => {
          navigate("/technician/dashboard", {
            replace: true,
          });
        }, 1000);

        return;
      }

      // =================================================
      // ADMIN LOGIN
      // =================================================

      if (loggedInUser?.role === "admin") {
        // SAVE ADMIN TOKEN

        localStorage.setItem(
          "admin_token",
          String(loggedInToken)
        );

        // SAVE ADMIN USER

        localStorage.setItem(
          "admin_user",
          JSON.stringify(loggedInUser)
        );

        // REMOVE CUSTOMER SESSION

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // REMOVE TECHNICIAN SESSION

        localStorage.removeItem("technician_token");
        localStorage.removeItem("technician_user");

        // VERIFY ADMIN SESSION

        console.log(
          "ADMIN TOKEN SAVED:",
          localStorage.getItem("admin_token")
        );

        console.log(
          "ADMIN USER SAVED:",
          localStorage.getItem("admin_user")
        );

        // ADMIN LOGIN EVENT

        window.dispatchEvent(
          new Event("admin-login")
        );

        // SUCCESS NOTIFICATION

        showNotification(
          "success",
          "Login Successful!",
          `Welcome back, ${
            loggedInUser?.name || "Admin"
          }.`
        );

        // ADMIN REDIRECT

        setTimeout(() => {
          navigate("/admin/dashboard", {
            replace: true,
          });
        }, 1000);

        return;
      }

      // =================================================
      // CUSTOMER LOGIN
      // =================================================

      localStorage.setItem(
        "token",
        String(loggedInToken)
      );

      localStorage.setItem(
        "user",
        JSON.stringify(loggedInUser)
      );

      // REMOVE OTHER ROLE SESSIONS

      localStorage.removeItem("admin_token");
      localStorage.removeItem("admin_user");

      localStorage.removeItem("technician_token");
      localStorage.removeItem("technician_user");

      // VERIFY CUSTOMER SESSION

      const savedToken =
        localStorage.getItem("token");

      const savedUser =
        localStorage.getItem("user");

      console.log(
        "CUSTOMER TOKEN SAVED:",
        savedToken
      );

      console.log(
        "CUSTOMER USER SAVED:",
        savedUser
      );

      // LOGIN EVENT

      window.dispatchEvent(
        new Event("login")
      );

      // SUCCESS NOTIFICATION

      showNotification(
        "success",
        "Login Successful!",
        `Welcome back, ${
          loggedInUser?.name || "User"
        }.`
      );

      // CUSTOMER REDIRECT

      const redirectTo =
        location.state?.from || "/";

      setTimeout(() => {
        navigate(redirectTo, {
          replace: true,
        });
      }, 1000);

    } catch (error) {
      // =================================================
      // LOGIN ERROR
      // =================================================

      console.error(
        "Login Error:",
        error
      );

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

  // =====================================================
  // ENTER KEY
  // =====================================================

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" &&
      !loading
    ) {
      handleLogin();
    }
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <>
      {/* =================================================
          NOTIFICATION
      ================================================== */}

      {notification.show && (
        <div
          className="login-notification"
          style={{
            position: "fixed",
            top: "24px",
            right: "24px",
            zIndex: 99999,
            width: "min(420px, calc(100vw - 32px))",
            backgroundColor: "#ffffff",
            borderRadius: "18px",
            padding: "16px",
            display: "flex",
            alignItems: "center",
            gap: "13px",
            boxSizing: "border-box",
            border:
              notification.type === "success"
                ? "1px solid #bbf7d0"
                : "1px solid #fecaca",
            boxShadow:
              "0 20px 45px rgba(15, 23, 42, 0.18)",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              minWidth: "44px",
              borderRadius: "13px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor:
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
              <CheckCircle2
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
            ) : (
              <ShieldCheck
                style={{
                  width: "24px",
                  height: "24px",
                }}
              />
            )}
          </div>

          <div
            style={{
              flex: 1,
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "15px",
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: "3px",
              }}
            >
              {notification.title}
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#64748b",
                lineHeight: 1.45,
              }}
            >
              {notification.message}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setNotification({
                show: false,
                type: "",
                title: "",
                message: "",
              })
            }
            style={{
              width: "28px",
              height: "28px",
              minWidth: "28px",
              border: "none",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X
              style={{
                width: "17px",
                height: "17px",
                color: "#94a3b8",
              }}
            />
          </button>
        </div>
      )}

      {/* =================================================
          MAIN LOGIN PAGE
      ================================================== */}

      <div className="login-page">

        <style>{`
          * {
            box-sizing: border-box;
          }

          .login-page {
            display: flex;
            min-height: 100vh;
            width: 100%;
          }

          .login-left {
            flex: 1 1 45%;
            padding: 48px;
          }

          .login-right {
            flex: 1 1 55%;
            padding: 48px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .login-illustration {
            display: flex;
          }

          .login-stats {
            display: flex;
            gap: 16px;
            flex-wrap: wrap;
          }

          .login-heading {
            font-size: 30px;
          }

          .login-welcome {
            font-size: 34px;
          }

          @media (max-width: 900px) {
            .login-page {
              flex-direction: column;
            }

            .login-left,
            .login-right {
              width: 100%;
              padding: 32px 24px;
            }

            .login-illustration {
              display: none;
            }

            .login-heading {
              font-size: 24px;
            }

            .login-welcome {
              font-size: 26px;
            }

            .login-stats {
              flex-direction: column;
            }
          }

          @media (max-width: 480px) {
            .login-left,
            .login-right {
              padding: 24px 16px;
            }

            .login-notification {
              top: 16px !important;
              right: 16px !important;
              width: calc(100vw - 32px) !important;
            }
          }
        `}</style>

        {/* =================================================
            LEFT SIDE
        ================================================== */}

        <div
          className="login-left"
          style={{
            background:
              "linear-gradient(160deg, #0b1a3a 0%, #16244a 50%, #0a0f1f 100%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            overflow: "hidden",
          }}
        >

          {/* LOGO */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                backgroundColor: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Zap
                style={{
                  width: "24px",
                  height: "24px",
                  color: "#ffffff",
                }}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#ffffff",
                }}
              >
                Molla IPS & Solar
              </div>

              <div
                style={{
                  fontSize: "13px",
                  color: "#93c5fd",
                }}
              >
                House Management System
              </div>
            </div>
          </div>

          {/* ILLUSTRATION */}

          <div
            className="login-illustration"
            style={{
              flex: 1,
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              minHeight: "260px",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "320px",
                height: "260px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "20px",
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  border: "2px solid #b45309",
                  backgroundColor: "#92400e",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  left: "0",
                  width: "170px",
                  height: "70px",
                  borderRadius: "12px",
                  backgroundColor:
                    "rgba(255,255,255,0.08)",
                  padding: "16px",
                }}
              >
                <div
                  style={{
                    width: "60%",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: "#6366f1",
                    marginBottom: "8px",
                  }}
                />

                <div
                  style={{
                    width: "80%",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: "#cbd5e1",
                    marginBottom: "8px",
                  }}
                />

                <div
                  style={{
                    width: "40%",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: "#4ade80",
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  top: "120px",
                  left: "60px",
                  width: "200px",
                  height: "140px",
                  borderRadius: "12px",
                  backgroundColor:
                    "rgba(255,255,255,0.05)",
                  border:
                    "1px solid rgba(255,255,255,0.1)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: "100px",
                  left: "70px",
                  display: "flex",
                  gap: "10px",
                }}
              >
                <div
                  style={{
                    width: "44px",
                    height: "30px",
                    borderRadius: "4px",
                    backgroundColor: "#34d399",
                  }}
                />

                <div
                  style={{
                    width: "44px",
                    height: "30px",
                    borderRadius: "4px",
                    backgroundColor: "#34d399",
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: "70px",
                  width: "60px",
                  height: "80px",
                  borderRadius: "8px",
                  backgroundColor: "#2563eb",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "10px",
                  left: "150px",
                  width: "50px",
                  height: "80px",
                  borderRadius: "8px",
                  backgroundColor: "#10b981",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "50px",
                  right: "10px",
                  width: "150px",
                  height: "60px",
                  borderRadius: "12px",
                  backgroundColor:
                    "rgba(255,255,255,0.08)",
                  padding: "14px",
                }}
              >
                <div
                  style={{
                    width: "60%",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: "#94a3b8",
                    marginBottom: "8px",
                  }}
                />

                <div
                  style={{
                    width: "80%",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: "#cbd5e1",
                    marginBottom: "8px",
                  }}
                />

                <div
                  style={{
                    width: "35%",
                    height: "6px",
                    borderRadius: "3px",
                    backgroundColor: "#f59e0b",
                  }}
                />
              </div>
            </div>
          </div>

          {/* BOTTOM */}

          <div>
            <h1
              className="login-heading"
              style={{
                fontWeight: 700,
                color: "#ffffff",
                lineHeight: 1.3,
                margin: "0 0 16px",
              }}
            >
              Bangladesh's Most Trusted Power Backup Platform
            </h1>

            <p
              style={{
                fontSize: "16px",
                color: "#93c5fd",
                lineHeight: 1.6,
                margin: "0 0 28px",
                maxWidth: "480px",
              }}
            >
              IPS, battery and solar solutions with AI-powered
              recommendations, professional installation, and
              lifetime support.
            </p>

            <div className="login-stats">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    flex: "1 1 140px",
                    backgroundColor:
                      "rgba(255,255,255,0.06)",
                    border:
                      "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "12px",
                    padding: "20px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "26px",
                      fontWeight: 700,
                      color: "#ffffff",
                    }}
                  >
                    {stat.value}
                  </div>

                  <div
                    style={{
                      fontSize: "14px",
                      color: "#93c5fd",
                      marginTop: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =================================================
            RIGHT SIDE
        ================================================== */}

        <div
          className="login-right"
          style={{
            backgroundColor: "#ffffff",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "460px",
            }}
          >

            {/* SECURE SIGN IN */}

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#eef2ff",
                color: "#4338ca",
                fontSize: "14px",
                fontWeight: 600,
                padding: "8px 16px",
                borderRadius: "9999px",
                marginBottom: "24px",
              }}
            >
              <ShieldCheck
                style={{
                  width: "16px",
                  height: "16px",
                }}
              />

              Secure Sign In
            </span>

            {/* TITLE */}

            <h2
              className="login-welcome"
              style={{
                fontWeight: 700,
                color: "#0f172a",
                margin: "0 0 12px",
              }}
            >
              Welcome back
            </h2>

            <p
              style={{
                fontSize: "16px",
                color: "#64748b",
                margin: "0 0 32px",
              }}
            >
              Sign in to access your personalized dashboard.
            </p>

            {/* FORM */}

            <div
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                padding: "32px",
              }}
            >

              {/* EMAIL */}

              <label
                style={{
                  display: "block",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#0f172a",
                  marginBottom: "8px",
                }}
              >
                Please Enter an Email Address 
              </label>

              <div
                style={{
                  position: "relative",
                  marginBottom: "24px",
                }}
              >
                <Mail
                  style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "18px",
                    height: "18px",
                    color: "#94a3b8",
                  }}
                />

                <input
                  type="text"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder="email@example.com"
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    padding: "14px 16px 14px 44px",
                    fontSize: "15px",
                    color: "#334155",
                    outline: "none",
                  }}
                />
              </div>

              {/* PASSWORD */}

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "8px",
                }}
              >
                <label
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#0f172a",
                  }}
                >
                  Password
                </label>

                {/* =================================================
                    DYNAMIC FORGOT PASSWORD
                ================================================== */}

                <button
                  type="button"
                  onClick={() =>
                    navigate("/forgot-password")
                  }
                  style={{
                    fontSize: "14px",
                    color: "#2563eb",
                    fontWeight: 600,
                    textDecoration: "none",
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  Forgot password?
                </button>
              </div>

              {/* PASSWORD INPUT */}

              <div
                style={{
                  position: "relative",
                  marginBottom: "20px",
                }}
              >
                <Lock
                  style={{
                    position: "absolute",
                    left: "16px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "18px",
                    height: "18px",
                    color: "#94a3b8",
                  }}
                />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter your password"
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "10px",
                    padding: "14px 44px",
                    fontSize: "15px",
                    color: "#334155",
                    outline: "none",
                  }}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (prev) => !prev
                    )
                  }
                  style={{
                    position: "absolute",
                    right: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {showPassword ? (
                    <EyeOff
                      style={{
                        width: "18px",
                        height: "18px",
                        color: "#94a3b8",
                      }}
                    />
                  ) : (
                    <Eye
                      style={{
                        width: "18px",
                        height: "18px",
                        color: "#94a3b8",
                      }}
                    />
                  )}
                </button>
              </div>

              {/* REMEMBER */}

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "15px",
                  color: "#334155",
                  marginBottom: "24px",
                  cursor: "pointer",
                }}
              >
            

            
              </label>

              {/* LOGIN BUTTON */}

              <button
                type="button"
                onClick={handleLogin}
                disabled={loading}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  backgroundColor: loading
                    ? "#93c5fd"
                    : "#2563eb",
                  color: "#ffffff",
                  fontWeight: 700,
                  fontSize: "16px",
                  border: "none",
                  borderRadius: "10px",
                  padding: "16px",
                  cursor: loading
                    ? "not-allowed"
                    : "pointer",
                  marginBottom: "8px",
                }}
              >
                {loading
                  ? "Signing In..."
                  : "Sign In"}

                {!loading && (
                  <ArrowRight
                    style={{
                      width: "18px",
                      height: "18px",
                    }}
                  />
                )}
              </button>
            </div>

            {/* REGISTER */}

            <p
              style={{
                textAlign: "center",
                fontSize: "15px",
                color: "#64748b",
                margin: "24px 0 16px",
              }}
            >
              Don't have an account?{" "}

              <a
                href="/register"
                style={{
                  color: "#2563eb",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Create one free
              </a>
            </p>

            {/* TRUST BADGES */}

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "20px",
                flexWrap: "wrap",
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
                        fontSize: "13px",
                        color: "#94a3b8",
                      }}
                    >
                      {label}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}