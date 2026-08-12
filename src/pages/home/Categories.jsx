import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Zap,
  BatteryCharging,
  Sun,
  Wrench,
  Home,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
} from "lucide-react";

import { getCategories } from "../../services/categoryService";
import Footer from "../../components/home/FooterSection";

const categoryDesign = {
  "IPS / UPS": {
    icon: Zap,
    iconBg: "#e6f0ff",
    iconColor: "#2563eb",
    border: "#dbeafe",
  },

  Batteries: {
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

  Inverters: {
    icon: Zap,
    iconBg: "#f2e9ff",
    iconColor: "#7c3aed",
    border: "#ede9fe",
  },

  Accessories: {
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

export default function Categories() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();

        console.log("All Categories:", response);

        setCategories(response.data || []);
      } catch (error) {
        console.error("Failed to load categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
      }}
    >
      {/* =====================================================
          CATEGORY PAGE
      ====================================================== */}

      <section
        style={{
          width: "100%",
          minHeight: "620px",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#f8fafc",
        }}
      >
        {/* Background decoration */}

        <div
          style={{
            position: "absolute",
            top: "-180px",
            right: "-150px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "rgba(191, 219, 254, 0.45)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: "-180px",
            left: "-150px",
            width: "450px",
            height: "450px",
            borderRadius: "50%",
            background:
              "rgba(199, 210, 254, 0.35)",
            filter: "blur(80px)",
            pointerEvents: "none",
          }}
        />

        {/* Dotted background */}

        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.35,
            pointerEvents: "none",
            backgroundImage:
              "radial-gradient(#cbd5e1 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* =================================================
            MAIN CONTENT
        ================================================== */}

        <div
          style={{
            position: "relative",
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "24px 64px 70px",
            boxSizing: "border-box",
          }}
        >
          {/* Back Button */}

          <button
            type="button"
            onClick={() => navigate("/")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              border: "none",
              background: "transparent",
              color: "#2563eb",
              fontSize: "16px",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
              marginBottom: "22px",
            }}
          >
            <span
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "#ffffff",
                border: "1px solid #dbeafe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow:
                  "0 2px 6px rgba(15, 23, 42, 0.08)",
              }}
            >
              <ArrowLeft size={17} />
            </span>

            Back to Home
          </button>

          {/* Heading */}

          <div
            style={{
              marginBottom: "42px",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "46px",
                lineHeight: 1.1,
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing: "-0.03em",
              }}
            >
              All Categories
            </h1>

            <p
              style={{
                margin: "10px 0 0",
                fontSize: "18px",
                color: "#64748b",
              }}
            >
              Browse all product categories
            </p>
          </div>

          {/* =================================================
              LOADING
          ================================================== */}

          {loading && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "28px",
              }}
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  style={{
                    height: "270px",
                    backgroundColor: "#ffffff",
                    borderRadius: "20px",
                    border: "1px solid #e2e8f0",
                    padding: "32px",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "18px",
                      backgroundColor: "#f1f5f9",
                      margin: "0 auto 25px",
                    }}
                  />

                  <div
                    style={{
                      width: "55%",
                      height: "18px",
                      backgroundColor: "#f1f5f9",
                      borderRadius: "8px",
                      margin: "0 auto 15px",
                    }}
                  />

                  <div
                    style={{
                      width: "40%",
                      height: "14px",
                      backgroundColor: "#f1f5f9",
                      borderRadius: "8px",
                      margin: "0 auto",
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* =================================================
              EMPTY STATE
          ================================================== */}

          {!loading && categories.length === 0 && (
            <div
              style={{
                minHeight: "300px",
                backgroundColor: "#ffffff",
                borderRadius: "24px",
                border: "1px dashed #cbd5e1",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "18px",
                  backgroundColor: "#f1f5f9",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "18px",
                }}
              >
                <LayoutGrid
                  size={30}
                  color="#94a3b8"
                />
              </div>

              <h2
                style={{
                  margin: 0,
                  color: "#334155",
                  fontSize: "20px",
                }}
              >
                No Categories Found
              </h2>

              <p
                style={{
                  marginTop: "8px",
                  color: "#94a3b8",
                }}
              >
                There are currently no categories available.
              </p>
            </div>
          )}

          {/* =================================================
              CATEGORY CARDS
          ================================================== */}

          {!loading && categories.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "28px",
                alignItems: "stretch",
              }}
            >
              {categories.map((category) => {
                const design =
                  categoryDesign[category.name] ||
                  defaultDesign;

                const Icon = design.icon;

                return (
                  <div
                    key={category.id}
                    onClick={() =>
                      navigate(
                        `/category/${category.id}`
                      )
                    }
                    style={{
                      minHeight: "270px",
                      backgroundColor: "#ffffff",
                      border: `1px solid ${design.border}`,
                      borderRadius: "22px",
                      padding: "34px 28px 28px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      cursor: "pointer",
                      boxShadow:
                        "0 2px 8px rgba(15, 23, 42, 0.04)",
                      transition:
                        "transform 0.25s ease, box-shadow 0.25s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(-6px)";

                      e.currentTarget.style.boxShadow =
                        "0 18px 35px rgba(15, 23, 42, 0.10)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform =
                        "translateY(0)";

                      e.currentTarget.style.boxShadow =
                        "0 2px 8px rgba(15, 23, 42, 0.04)";
                    }}
                  >
                    {/* Category Image / Icon */}

                    <div
                      style={{
                        width: "84px",
                        height: "84px",
                        minWidth: "84px",
                        minHeight: "84px",
                        borderRadius: "20px",
                        backgroundColor:
                          design.iconBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                        marginBottom: "22px",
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
                            objectPosition: "center",
                            display: "block",
                          }}
                        />
                      ) : (
                        <Icon
                          size={34}
                          color={design.iconColor}
                        />
                      )}
                    </div>

                    {/* Category Name */}

                    <h2
                      style={{
                        margin: 0,
                        fontSize: "22px",
                        lineHeight: 1.25,
                        fontWeight: 700,
                        color: "#0f172a",
                      }}
                    >
                      {category.name}
                    </h2>

                    {/* Description */}

                    <p
                      style={{
                        margin:
                          "8px 0 0",
                        minHeight: "22px",
                        fontSize: "15px",
                        lineHeight: 1.5,
                        color: "#64748b",
                      }}
                    >
                      {category.description ||
                        "Explore our products"}
                    </p>

                    {/* Browse Products */}

                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "7px",
                        marginTop: "20px",
                        fontSize: "15px",
                        fontWeight: 700,
                        color: design.iconColor,
                      }}
                    >
                      Browse Products

                      <ArrowRight size={16} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ====================================================== */}

      <Footer />
    </div>
  );
}