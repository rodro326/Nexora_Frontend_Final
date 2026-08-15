import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturedProducts() {
  const [apiProducts, setApiProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // SCREEN WIDTH
  // =====================================================

  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined"
      ? window.innerWidth
      : 1440
  );

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  // =====================================================
  // RESPONSIVE SETTINGS
  // =====================================================

  const isMobile = screenWidth < 640;

  const isSmallTablet =
    screenWidth >= 640 && screenWidth < 768;

  const isTablet =
    screenWidth >= 768 && screenWidth < 1024;

  // -----------------------------------------------------
  // SECTION PADDING
  // -----------------------------------------------------

  const sectionPaddingHorizontal = isMobile
    ? "12px"
    : isSmallTablet
    ? "20px"
    : isTablet
    ? "32px"
    : "64px";

  const sectionPaddingVertical = isMobile
    ? "32px"
    : "48px";

  // -----------------------------------------------------
  // HEADING SIZE
  // -----------------------------------------------------

  const headingSize = isMobile
    ? "24px"
    : isTablet
    ? "26px"
    : "28px";

  // -----------------------------------------------------
  // PRODUCT GRID
  // -----------------------------------------------------
  //
  // Mobile       = 2 cards
  // Small Tablet = 2 cards
  // Tablet       = 3 cards
  // Desktop      = 4 cards
  //

  const gridColumns = isMobile
    ? "repeat(2, minmax(0, 1fr))"
    : isSmallTablet
    ? "repeat(2, minmax(0, 1fr))"
    : isTablet
    ? "repeat(3, minmax(0, 1fr))"
    : "repeat(4, minmax(0, 1fr))";

  // -----------------------------------------------------
  // GRID GAP
  // -----------------------------------------------------

  const gridGap = isMobile
    ? "10px"
    : isSmallTablet
    ? "16px"
    : isTablet
    ? "20px"
    : "24px";

  // =====================================================
  // FETCH FEATURED PRODUCTS FROM BACKEND
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await axios.get(
          "http://127.0.0.1:8003/api/products"
        );

        const products = res.data?.data || [];

        // =================================================
        // ONLY SHOW ADMIN-SELECTED FEATURED PRODUCTS
        // =================================================
        //
        // is_featured = 1  -> Featured
        // status = 1        -> Active product
        //
        // Backend যদি boolean হিসেবে পাঠায়, সেটাও
        // Number() দিয়ে properly handle হবে।
        //

        const featuredProducts = products.filter(
          (product) =>
            Number(product.is_featured) === 1 &&
            Number(product.status) === 1
        );

        setApiProducts(featuredProducts);
      } catch (err) {
        console.error(
          "Failed to load featured products:",
          err
        );

        setError(
          "Failed to load featured products."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <section
        style={{
          backgroundColor: "#f8fafc",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1440px",
            margin: "0 auto",
            paddingTop: sectionPaddingVertical,
            paddingBottom: sectionPaddingVertical,
            paddingLeft: sectionPaddingHorizontal,
            paddingRight: sectionPaddingHorizontal,
            boxSizing: "border-box",
          }}
        >
          {/* Header */}

          <div
            style={{
              marginBottom: "24px",
            }}
          >
            <h2
              style={{
                fontSize: headingSize,
                fontWeight: 700,
                lineHeight: 1.2,
                color: "#0f172a",
                margin: 0,
              }}
            >
              Featured Products
            </h2>

            <p
              style={{
                fontSize: isMobile
                  ? "14px"
                  : "15px",
                color: "#64748b",
                margin: "8px 0 0",
                lineHeight: 1.5,
              }}
            >
              Hand-picked for quality and value
            </p>
          </div>

          {/* Loading */}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              minHeight: "200px",
              color: "#64748b",
              fontSize: "15px",
              textAlign: "center",
            }}
          >
            Loading products...
          </div>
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
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1440px",
            margin: "0 auto",
            paddingTop: sectionPaddingVertical,
            paddingBottom: sectionPaddingVertical,
            paddingLeft: sectionPaddingHorizontal,
            paddingRight: sectionPaddingHorizontal,
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: headingSize,
              fontWeight: 700,
              color: "#0f172a",
              margin: 0,
            }}
          >
            Featured Products
          </h2>

          <p
            style={{
              marginTop: "12px",
              marginBottom: 0,
              color: "#dc2626",
              fontSize: isMobile
                ? "14px"
                : "15px",
            }}
          >
            {error}
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // NO FEATURED PRODUCTS
  // =====================================================

  if (apiProducts.length === 0) {
    return (
      <section
        style={{
          backgroundColor: "#f8fafc",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "1440px",
            margin: "0 auto",
            paddingTop: sectionPaddingVertical,
            paddingBottom: sectionPaddingVertical,
            paddingLeft: sectionPaddingHorizontal,
            paddingRight: sectionPaddingHorizontal,
            boxSizing: "border-box",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: headingSize,
              fontWeight: 700,
              color: "#0f172a",
              margin: 0,
            }}
          >
            Featured Products
          </h2>

          <p
            style={{
              marginTop: "12px",
              marginBottom: 0,
              color: "#64748b",
              fontSize: isMobile
                ? "14px"
                : "15px",
            }}
          >
            No featured products available right now.
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // MAIN FEATURED PRODUCTS
  // =====================================================

  return (
    <section
      style={{
        backgroundColor: "#f8fafc",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1440px",
          margin: "0 auto",

          paddingTop: sectionPaddingVertical,
          paddingBottom: sectionPaddingVertical,

          paddingLeft: sectionPaddingHorizontal,
          paddingRight: sectionPaddingHorizontal,

          boxSizing: "border-box",
        }}
      >
        {/* =================================================
            HEADER
        ================================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",

            alignItems: isMobile
              ? "flex-start"
              : "flex-end",

            flexDirection: isMobile
              ? "column"
              : "row",

            marginBottom: isMobile
              ? "20px"
              : "28px",

            gap: isMobile
              ? "10px"
              : "12px",

            width: "100%",
          }}
        >
          {/* TITLE */}

          <div
            style={{
              minWidth: 0,
              flex: 1,
            }}
          >
            <h2
              style={{
                fontSize: headingSize,
                fontWeight: 700,
                lineHeight: 1.2,
                color: "#0f172a",
                margin: 0,
                wordBreak: "break-word",
              }}
            >
              Featured Products
            </h2>

            <p
              style={{
                fontSize: isMobile
                  ? "14px"
                  : "15px",

                color: "#64748b",

                margin: "8px 0 0",

                lineHeight: 1.5,
              }}
            >
              Hand-picked for quality and value
            </p>
          </div>

          {/* =================================================
              VIEW ALL
          ================================================== */}

          <Link
            to="/shop"
            style={{
              display: "inline-flex",

              alignItems: "center",

              justifyContent: "center",

              gap: "5px",

              color: "#2563eb",

              fontWeight: 600,

              fontSize: isMobile
                ? "14px"
                : "15px",

              textDecoration: "none",

              whiteSpace: "nowrap",

              flexShrink: 0,

              cursor: "pointer",
            }}
          >
            View All

            <ArrowRight
              style={{
                width: isMobile
                  ? "15px"
                  : "16px",

                height: isMobile
                  ? "15px"
                  : "16px",
              }}
            />
          </Link>
        </div>

        {/* =================================================
            PRODUCT GRID
        ================================================== */}

        <div
          style={{
            display: "grid",

            gridTemplateColumns:
              gridColumns,

            gap: gridGap,

            width: "100%",

            alignItems: "stretch",

            boxSizing: "border-box",
          }}
        >
          {apiProducts.map(
            (product, index) => (
              <div
                key={
                  product.id || index
                }
                style={{
                  width: "100%",

                  minWidth: 0,

                  maxWidth: "100%",

                  boxSizing: "border-box",

                  overflow: "hidden",
                }}
              >
                <ProductCard
                  product={product}
                />
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}