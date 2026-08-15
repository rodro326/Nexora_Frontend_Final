import { useEffect, useState } from "react";
import axios from "axios";

export default function BrandPartners() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH BRANDS
  // =====================================================

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://127.0.0.1:8003/api/brands"
        );

        console.log("Home Brands:", response.data);

        // Different possible API response structures
        const brandData =
          response.data?.data ||
          response.data?.brands ||
          response.data ||
          [];

        setBrands(Array.isArray(brandData) ? brandData : []);
      } catch (err) {
        console.error("Failed to load brands:", err);

        setError("Failed to load brand partners.");
        setBrands([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  // =====================================================
  // IMAGE URL
  // =====================================================

  const getBrandImage = (brand) => {
    if (!brand?.image) {
      return null;
    }

    // If backend already returns complete URL
    if (
      brand.image.startsWith("http://") ||
      brand.image.startsWith("https://")
    ) {
      return brand.image;
    }

    // Backend brand image location
    return `http://127.0.0.1:8003/uploads/brands/${brand.image}`;
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <section
        style={{
          backgroundColor: "#f8fafc",
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            paddingTop: "48px",
            paddingBottom: "48px",
            paddingLeft: "64px",
            paddingRight: "64px",
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#334155",
              margin: "0 0 32px",
            }}
          >
            Official Brand Partners
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                style={{
                  width: "180px",
                  height: "70px",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "14px",
                  animation: "brandPulse 1.5s ease-in-out infinite",
                }}
              />
            ))}
          </div>

          <style>
            {`
              @keyframes brandPulse {
                0% {
                  opacity: 0.5;
                }

                50% {
                  opacity: 1;
                }

                100% {
                  opacity: 0.5;
                }
              }
            `}
          </style>
        </div>
      </section>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <section
        style={{
          backgroundColor: "#f8fafc",
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "48px 64px",
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#334155",
              margin: 0,
            }}
          >
            Official Brand Partners
          </h2>

          <p
            style={{
              marginTop: "16px",
              color: "#ef4444",
              fontSize: "15px",
            }}
          >
            {error}
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // EMPTY STATE
  // =====================================================

  if (brands.length === 0) {
    return (
      <section
        style={{
          backgroundColor: "#f8fafc",
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "48px 64px",
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#334155",
              margin: 0,
            }}
          >
            Official Brand Partners
          </h2>

          <p
            style={{
              marginTop: "16px",
              color: "#64748b",
              fontSize: "15px",
            }}
          >
            No brand partners available yet.
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // MAIN
  // =====================================================

  return (
    <section
      style={{
        backgroundColor: "#f8fafc",
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "48px",
          paddingBottom: "48px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        {/* =================================================
            TITLE
        ================================================== */}

        <h2
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#334155",
            margin: "0 0 32px",
          }}
        >
          Official Brand Partners
        </h2>

        {/* =================================================
            BRAND LIST
        ================================================== */}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {brands.map((brand, index) => {
            const brandName =
              brand?.name ||
              brand?.brand_name ||
              `Brand ${index + 1}`;

            const imageUrl = getBrandImage(brand);

            return (
              <div
                key={brand?.id || brand?._id || index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  minWidth: "180px",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "12px 20px",
                  boxSizing: "border-box",
                  cursor: "pointer",
                  transition:
                    "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-3px)";

                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(15, 23, 42, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0)";

                  e.currentTarget.style.boxShadow =
                    "none";
                }}
              >
                {/* =================================================
                    BRAND IMAGE
                ================================================== */}

                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    minWidth: "48px",
                    borderRadius: "10px",
                    backgroundColor: "#eef2ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={brandName}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        padding: "5px",
                        boxSizing: "border-box",
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display =
                          "none";

                        const fallback =
                          e.currentTarget.nextElementSibling;

                        if (fallback) {
                          fallback.style.display = "flex";
                        }
                      }}
                    />
                  ) : null}

                  {/* =================================================
                      FALLBACK LETTER
                  ================================================== */}

                  <div
                    style={{
                      display: imageUrl ? "none" : "flex",
                      width: "100%",
                      height: "100%",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#334155",
                      fontWeight: 700,
                      fontSize: "18px",
                    }}
                  >
                    {brandName.charAt(0).toUpperCase()}
                  </div>
                </div>

                {/* =================================================
                    BRAND NAME
                ================================================== */}

                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#1e293b",
                    whiteSpace: "nowrap",
                  }}
                >
                  {brandName}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}