import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import ProductCard from "../../components/home/ProductCard";
import Footer from "../../components/home/FooterSection";

export default function CategoryProducts() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH CATEGORY PRODUCTS
  // =====================================================

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `http://127.0.0.1:8003/api/categories/${id}/products`
        );

        console.log("Category Products:", response.data);

        setProducts(response.data?.data || []);
      } catch (err) {
        console.error(
          "Failed to load category products:",
          err
        );

        setError("Failed to load category products.");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [id]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f8fafc",
      }}
    >

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main
        style={{
          flex: 1,
          width: "100%",
          backgroundColor: "#f8fafc",
        }}
      >

        {/* Page Container */}

        <div
          style={{
            width: "100%",
            maxWidth: "1440px",
            margin: "0 auto",
            padding: "24px 64px 56px",
            boxSizing: "border-box",
          }}
        >

          {/* =====================================================
              BACK BUTTON
          ===================================================== */}

          <button
            onClick={() => navigate(-1)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              border: "none",
              background: "transparent",
              color: "#334155",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              padding: "4px 0",
            }}
          >
            <span
              style={{
                fontSize: "22px",
                lineHeight: 1,
              }}
            >
              ←
            </span>

            Back
          </button>

          {/* =====================================================
              HEADER
          ===================================================== */}

          <div
            style={{
              marginTop: "12px",
              borderBottom: "1px solid #e2e8f0",
              paddingBottom: "16px",
            }}
          >

            <div
              style={{
                color: "#2563eb",
                fontSize: "12px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
                marginBottom: "5px",
              }}
            >
              Category
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "36px",
                lineHeight: 1.2,
                fontWeight: 700,
                color: "#0f172a",
              }}
            >
              Category Products
            </h1>

          </div>

          {/* =====================================================
              LOADING
          ===================================================== */}

          {loading && (
            <div
              style={{
                minHeight: "400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#64748b",
                fontSize: "16px",
              }}
            >
              Loading products...
            </div>
          )}

          {/* =====================================================
              ERROR
          ===================================================== */}

          {!loading && error && (
            <div
              style={{
                minHeight: "300px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "#dc2626",
                fontSize: "16px",
              }}
            >
              {error}
            </div>
          )}

          {/* =====================================================
              NO PRODUCTS
          ===================================================== */}

          {!loading &&
            !error &&
            products.length === 0 && (
              <div
                style={{
                  minHeight: "300px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  color: "#64748b",
                  fontSize: "16px",
                }}
              >
                No products found in this category.
              </div>
            )}

          {/* =====================================================
              PRODUCT GRID
              IMPORTANT:
              SAME ProductCard AS FEATURED PRODUCTS
          ===================================================== */}

          {!loading &&
            !error &&
            products.length > 0 && (
              <div
                style={{
                  marginTop: "28px",

                  display: "grid",

                  gridTemplateColumns:
                    "repeat(4, minmax(0, 1fr))",

                  gap: "24px",

                  alignItems: "stretch",
                }}
              >

                {products.map((product, index) => (
                  <ProductCard
                    key={product.id || index}
                    product={product}
                  />
                ))}

              </div>
            )}

        </div>

      </main>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />

      {/* =====================================================
          RESPONSIVE STYLE
      ===================================================== */}

      <style>
        {`

          /* Large desktop */
          @media (max-width: 1280px) {

            .category-products-grid {
              grid-template-columns:
                repeat(3, minmax(0, 1fr));
            }

          }

          /* Tablet */
          @media (max-width: 1024px) {

            .category-products-grid {
              grid-template-columns:
                repeat(2, minmax(0, 1fr));
            }

          }

          /* Mobile */
          @media (max-width: 640px) {

            .category-products-grid {
              grid-template-columns:
                1fr;
            }

          }

        `}
      </style>

    </div>
  );
}