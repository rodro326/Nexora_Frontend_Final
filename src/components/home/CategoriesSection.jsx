import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Zap,
  BatteryCharging,
  Sun,
  Wrench,
  Home,
  ArrowRight,
} from "lucide-react";

import { getCategories } from "../../services/categoryService";


const categoryDesign = {
  "IPS / UPS": {
    icon: Zap,
    iconBg: "#e6f0ff",
    iconColor: "#2563eb",
    border: "#dbeafe",
  },

  "Batteries": {
    icon: BatteryCharging,
    iconBg: "#e6f9f0",
    iconColor: "#0f9d58",
    border: "#d1fae5",
  },

  "Solar Panels": {
    icon: Sun,
    iconBg: "#fff7e0",
    iconColor: "#d97706",
    border: "#fef3c7",
  },

  "Inverters": {
    icon: Zap,
    iconBg: "#f2e9ff",
    iconColor: "#7c3aed",
    border: "#ede9fe",
  },

  "Accessories": {
    icon: Wrench,
    iconBg: "#ffe9ec",
    iconColor: "#e11d48",
    border: "#fecdd3",
  },

  "Home Solutions": {
    icon: Home,
    iconBg: "#e6fbfb",
    iconColor: "#0891b2",
    border: "#cffafe",
  },
};


const defaultDesign = {
  icon: Zap,
  iconBg: "#e6f0ff",
  iconColor: "#2563eb",
  border: "#dbeafe",
};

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
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchCategories = async () => {
    try {
      const response = await getCategories();

      console.log("Categories:", response);

      setCategories(response.data || []);
    } catch (error) {
      console.error("Failed to load categories:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchCategories();
}, []);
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
         href="/categories"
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
         {!loading &&
  categories.map((category) => {

    const design =
      categoryDesign[category.name] || defaultDesign;

    const Icon = design.icon;

return (
  <div
    key={category.id}
    onClick={() => navigate(`/category/${category.id}`)}
    style={{
      backgroundColor: "#ffffff",
      border: `1px solid ${design.border}`,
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
            backgroundColor: design.iconBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
         {category.image ? (
  <img
    src={`http://127.0.0.1:8000/uploads/categories/${category.image}`}
    alt={category.name}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "14px",
    }}
  />
) : (
  <Icon
    size={30}
    style={{
      color: design.iconColor,
    }}
  />
)}
        </div>

        <div
          style={{
            fontSize: "17px",
            fontWeight: 600,
            color: "#0f172a",
          }}
        >
          {category.name}
        </div>

        <div
          style={{
            fontSize: "14px",
            color: "#94a3b8",
            marginTop: "4px",
          }}
        >
          Products
        </div>

      </div>
    );
  })}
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