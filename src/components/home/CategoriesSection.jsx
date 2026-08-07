import { useEffect, useState } from "react";
import { Zap, BatteryCharging, Sun, Wrench, Home, ArrowRight } from "lucide-react";

const categories = [
  { name: "IPS / UPS", count: "48 Products", icon: Zap, iconBg: "#e6f0ff", iconColor: "#2563eb", border: "#dbeafe" },
  { name: "Batteries", count: "72 Products", icon: BatteryCharging, iconBg: "#e6f9f0", iconColor: "#0f9d58", border: "#d1fae5" },
  { name: "Solar Panels", count: "36 Products", icon: Sun, iconBg: "#fff7e0", iconColor: "#d97706", border: "#fef3c7" },
  { name: "Inverters", count: "24 Products", icon: Zap, iconBg: "#f2e9ff", iconColor: "#7c3aed", border: "#ede9fe" },
  { name: "Accessories", count: "96 Products", icon: Wrench, iconBg: "#ffe9ec", iconColor: "#e11d48", border: "#fecdd3" },
  { name: "Home Solutions", count: "18 Products", icon: Home, iconBg: "#e6fbfb", iconColor: "#0891b2", border: "#cffafe" },
];

function useCountdown(initialSeconds) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return {
    hours: String(hours).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
    secs: String(secs).padStart(2, "0"),
  };
}

function TimeBox({ value, label }) {
  return (
    <div
      style={{
        backgroundColor: "rgba(255,255,255,0.18)",
        borderRadius: "12px",
        padding: "10px 18px",
        textAlign: "center",
        minWidth: "64px",
      }}
    >
      <div style={{ fontSize: "26px", fontWeight: 700, color: "#ffffff", lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.85)", marginTop: "2px" }}>
        {label}
      </div>
    </div>
  );
}

export default function CategoriesAndFlashSale() {
  const { hours, mins, secs } = useCountdown(5 * 3600 + 42 * 60 + 17);

  return (
    <section style={{ backgroundColor: "#f8fafc", width: "100%" }}>
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "48px",
          paddingBottom: "48px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "28px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: 700, color: "#0f172a", margin: 0 }}>
              Popular Categories
            </h2>
            <p style={{ fontSize: "15px", color: "#64748b", margin: "6px 0 0" }}>
              Browse by product category
            </p>
          </div>
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: "#2563eb",
              fontWeight: 600,
              fontSize: "15px",
              textDecoration: "none",
            }}
          >
            View All
            <ArrowRight style={{ width: "16px", height: "16px" }} />
          </a>
        </div>

        {/* Category grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {categories.map(({ name, count, icon: Icon, iconBg, iconColor, border }) => (
            <div
              key={name}
              style={{
                backgroundColor: "#ffffff",
                border: `1px solid ${border}`,
                borderRadius: "16px",
                padding: "28px 20px",
                textAlign: "center",
                cursor: "pointer",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "14px",
                  backgroundColor: iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <Icon style={{ width: "26px", height: "26px", color: iconColor }} />
              </div>
              <div style={{ fontSize: "17px", fontWeight: 600, color: "#0f172a" }}>
                {name}
              </div>
              <div style={{ fontSize: "14px", color: "#94a3b8", marginTop: "4px" }}>
                {count}
              </div>
            </div>
          ))}
        </div>

        {/* Flash sale banner */}
        <div
          style={{
            background: "linear-gradient(90deg, #dc2626, #ef4444)",
            borderRadius: "18px",
            padding: "28px 40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  color: "rgba(255,255,255,0.85)",
                  marginBottom: "6px",
                }}
              >
                LIMITED TIME
              </div>
              <div style={{ fontSize: "30px", fontWeight: 700, color: "#ffffff" }}>
                Flash Sale
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <TimeBox value={hours} label="Hours" />
              <TimeBox value={mins} label="Mins" />
              <TimeBox value={secs} label="Secs" />
            </div>
          </div>

          <button
            style={{
              backgroundColor: "#ffffff",
              color: "#dc2626",
              fontWeight: 700,
              fontSize: "16px",
              border: "none",
              borderRadius: "12px",
              padding: "14px 28px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
            }}
          >
            Shop Flash Sale
            <ArrowRight style={{ width: "18px", height: "18px" }} />
          </button>
        </div>
      </div>
    </section>
  );
}