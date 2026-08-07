import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
  Apple,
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

function GoogleIcon() {
  const handleLogin = async () => {
  if (!formData.email.trim()) {
    alert("Email is required");
    return;
  }

  if (!formData.password.trim()) {
    alert("Password is required");
    return;
  }

  try {
    setLoading(true);

    const response = await api.post("/login", formData);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    window.dispatchEvent(new Event("login"));

    alert("Login Successful");

    navigate("/");

  } catch (error) {

    alert(error.response?.data?.message || "Login Failed");

  } finally {

    setLoading(false);

  }
};
  return (
    
    <svg width="18" height="18" viewBox="0 0 18 18">
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 01-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.87 2.7-6.62z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.96v2.33A9 9 0 009 18z"
      />
      <path
        fill="#FBBC05"
        d="M3.95 10.7A5.4 5.4 0 013.68 9c0-.59.1-1.17.27-1.7V4.97H.96A9 9 0 000 9c0 1.45.35 2.83.96 4.03l2.99-2.33z"
      />
      <path
        fill="#EA4335"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 00.96 4.97l2.99 2.33C4.66 5.17 6.65 3.58 9 3.58z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

const [formData, setFormData] = useState({
  email: "",
  password: "",
});

const [loading, setLoading] = useState(false);

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};
const handleLogin = async () => {
  if (!formData.email.trim()) {
    alert("Email is required");
    return;
  }

  if (!formData.password.trim()) {
    alert("Password is required");
    return;
  }

  try {
    setLoading(true);

    const response = await api.post("/login", formData);

    localStorage.setItem("token", response.data.token);
    localStorage.setItem("user", JSON.stringify(response.data.user));

    window.dispatchEvent(new Event("login"));

    alert("Login Successful");

    navigate("/");

  } catch (error) {
    alert(error.response?.data?.message || "Login Failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="login-page">
      <style>{`
        .login-page {
          display: flex;
          min-height: 100vh;
          width: 100%;
        }
        .login-left {
          flex: 1 1 45%;
          padding: 48px;
          box-sizing: border-box;
        }
        .login-right {
          flex: 1 1 55%;
          padding: 48px;
          box-sizing: border-box;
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
        .login-oauth-row {
          display: flex;
          gap: 12px;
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
          .login-left, .login-right {
            flex: 1 1 auto;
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
          .login-left, .login-right {
            padding: 24px 16px;
          }
          .login-oauth-row {
            flex-direction: column;
          }
        }
      `}</style>
      {/* Left panel */}
      <div
        className="login-left"
        style={{
          background: "linear-gradient(160deg, #0b1a3a 0%, #16244a 50%, #0a0f1f 100%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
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
            <Zap style={{ width: "24px", height: "24px", color: "#ffffff" }} />
          </div>
          <div>
            <div style={{ fontSize: "20px", fontWeight: 700, color: "#ffffff" }}>
              Molla IPS & Solar
            </div>
            <div style={{ fontSize: "13px", color: "#93c5fd" }}>
              House Management System
            </div>
          </div>
        </div>

        {/* Illustration */}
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
          <div style={{ position: "relative", width: "320px", height: "260px" }}>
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
                backgroundColor: "rgba(255,255,255,0.08)",
                padding: "16px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ width: "60%", height: "6px", borderRadius: "3px", backgroundColor: "#6366f1", marginBottom: "8px" }} />
              <div style={{ width: "80%", height: "6px", borderRadius: "3px", backgroundColor: "#cbd5e1", marginBottom: "8px" }} />
              <div style={{ width: "40%", height: "6px", borderRadius: "3px", backgroundColor: "#4ade80" }} />
            </div>
            <div
              style={{
                position: "absolute",
                top: "120px",
                left: "60px",
                width: "200px",
                height: "140px",
                borderRadius: "12px",
                backgroundColor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
            <div style={{ position: "absolute", top: "100px", left: "70px", display: "flex", gap: "10px" }}>
              <div style={{ width: "44px", height: "30px", borderRadius: "4px", backgroundColor: "#34d399" }} />
              <div style={{ width: "44px", height: "30px", borderRadius: "4px", backgroundColor: "#34d399" }} />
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
                backgroundColor: "rgba(255,255,255,0.08)",
                padding: "14px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ width: "60%", height: "6px", borderRadius: "3px", backgroundColor: "#94a3b8", marginBottom: "8px" }} />
              <div style={{ width: "80%", height: "6px", borderRadius: "3px", backgroundColor: "#cbd5e1", marginBottom: "8px" }} />
              <div style={{ width: "35%", height: "6px", borderRadius: "3px", backgroundColor: "#f59e0b" }} />
            </div>
          </div>
        </div>

        {/* Bottom copy + stats */}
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
            IPS, battery and solar solutions with AI-powered recommendations,
            professional installation, and lifetime support.
          </p>

          <div className="login-stats">
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  flex: "1 1 140px",
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  padding: "20px",
                  textAlign: "center",
                  boxSizing: "border-box",
                }}
              >
                <div style={{ fontSize: "26px", fontWeight: 700, color: "#ffffff" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "14px", color: "#93c5fd", marginTop: "4px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div
        className="login-right"
        style={{
          backgroundColor: "#ffffff",
        }}
      >
        <div style={{ width: "100%", maxWidth: "460px", boxSizing: "border-box" }}>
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
            <ShieldCheck style={{ width: "16px", height: "16px" }} />
            Secure Sign In
          </span>

          <h2 className="login-welcome" style={{ fontWeight: 700, color: "#0f172a", margin: "0 0 12px" }}>
            Welcome back
          </h2>
          <p style={{ fontSize: "16px", color: "#64748b", margin: "0 0 32px" }}>
            Sign in to access your personalized dashboard.
          </p>

          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              padding: "32px",
              boxSizing: "border-box",
            }}
          >
            <label style={{ display: "block", fontSize: "15px", fontWeight: 600, color: "#0f172a", marginBottom: "8px" }}>
              Email or Phone Number
            </label>
            <div style={{ position: "relative", marginBottom: "24px" }}>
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
                placeholder="email@example.com or 01700-000000"
                name="email"
value={formData.email}
onChange={handleChange}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "14px 16px 14px 44px",
                  fontSize: "15px",
                  color: "#334155",
                  outline: "none",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <label style={{ fontSize: "15px", fontWeight: 600, color: "#0f172a" }}>
                Password
              </label>
              <a href="#" style={{ fontSize: "14px", color: "#2563eb", fontWeight: 600, textDecoration: "none" }}>
                Forgot password?
              </a>
            </div>
            <div style={{ position: "relative", marginBottom: "20px" }}>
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
  type={showPassword ? "text" : "password"}
  name="password"
  value={formData.password}
  onChange={handleChange}
  placeholder="Enter your password"
  style={{
    width: "100%",
    boxSizing: "border-box",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    padding: "14px 44px 14px 44px",
    fontSize: "15px",
    color: "#334155",
    outline: "none",
  }}
/>
            
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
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
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff style={{ width: "18px", height: "18px", color: "#94a3b8" }} />
                ) : (
                  <Eye style={{ width: "18px", height: "18px", color: "#94a3b8" }} />
                )}
              </button>
            </div>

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
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember((prev) => !prev)}
                style={{ width: "16px", height: "16px" }}
              />
              Remember me for 30 days
            </label>

            <button
  type="button"
  onClick={handleLogin}
  disabled={loading}
  style={{
    width: "100%",
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    backgroundColor: "#2563eb",
    color: "#ffffff",
    fontWeight: 700,
    fontSize: "16px",
    border: "none",
    borderRadius: "10px",
    padding: "16px",
    cursor: loading ? "not-allowed" : "pointer",
    marginBottom: "24px",
  }}
>
  {loading ? "Signing In..." : "Sign In"}
  {!loading && (
    <ArrowRight style={{ width: "18px", height: "18px" }} />
  )}
</button>

            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#e2e8f0" }} />
              <span style={{ fontSize: "13px", color: "#94a3b8", whiteSpace: "nowrap" }}>
                or continue with
              </span>
              <div style={{ flex: 1, height: "1px", backgroundColor: "#e2e8f0" }} />
            </div>

            <div className="login-oauth-row">
              <button
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "12px",
                  backgroundColor: "#ffffff",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#334155",
                  cursor: "pointer",
                }}
              >
                <GoogleIcon />
                Google
              </button>
              <button
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "12px",
                  backgroundColor: "#ffffff",
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#334155",
                  cursor: "pointer",
                }}
              >
                <Apple style={{ width: "18px", height: "18px" }} />
                Apple
              </button>
            </div>
          </div>

          <p style={{ textAlign: "center", fontSize: "15px", color: "#64748b", margin: "24px 0 16px" }}>
            Don't have an account?{" "}
            <a href="#" style={{ color: "#2563eb", fontWeight: 700, textDecoration: "none" }}>
              Create one free
            </a>
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
            }}
          >
            {trustBadges.map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Icon style={{ width: "14px", height: "14px", color: "#94a3b8" }} />
                <span style={{ fontSize: "13px", color: "#94a3b8" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
