import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  ShoppingCart,
  Star,
  Minus,
  Plus,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import Navbar from "../navbar/Navbar";
import FooterSection from "./FooterSection";
import ProductCard from "./ProductCard";

const API_BASE = "http://127.0.0.1:8003";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeTab, setActiveTab] = useState("specification");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      setLoading(true);
      setNotFound(false);
      setQuantity(1);
      setActiveTab("specification");

      try {
        const res = await axios.get(`${API_BASE}/api/products/${id}`);
        const data = res.data?.data || res.data;

        if (!isMounted) return;

        if (!data || !data.id) {
          setNotFound(true);
          setProduct(null);
        } else {
          setProduct(data);
        }
      } catch (err) {
        if (isMounted) {
          setNotFound(true);
          setProduct(null);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProduct();
    window.scrollTo(0, 0);

    return () => {
      isMounted = false;
    };
  }, [id]);

  useEffect(() => {
    let isMounted = true;

    const fetchRelated = async () => {
      if (!product) return;

      const categoryId =
        product.category_id ?? product.category?.id ?? null;

      try {
        const res = await axios.get(`${API_BASE}/api/products`);
        const all = res.data?.data || res.data || [];

        if (!isMounted) return;

        const filtered = all.filter((p) => {
          const pCategoryId = p.category_id ?? p.category?.id ?? null;
          return (
            p.id !== product.id &&
            categoryId !== null &&
            pCategoryId === categoryId
          );
        });

        setRelatedProducts(filtered.slice(0, 8));
      } catch (err) {
        if (isMounted) setRelatedProducts([]);
      }
    };

    fetchRelated();

    return () => {
      isMounted = false;
    };
  }, [product]);

  // ---------- Loading state ----------
  if (loading) {
    return (
      <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
        <Navbar />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "120px 24px",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              border: "4px solid #e2e8f0",
              borderTopColor: "#2563eb",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
            }}
          />
          <span style={{ color: "#64748b", fontSize: "15px", fontWeight: 500 }}>
            Loading product...
          </span>
        </div>
        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        `}</style>
   <FooterSection />
      </div>
    );
  }

  // ---------- Not found state ----------
  if (notFound || !product) {
    return (
      <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
        <Navbar />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "120px 24px",
            gap: "12px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", margin: 0 }}>
            Product not found
          </h2>
          <p style={{ color: "#64748b", fontSize: "15px", margin: 0 }}>
            The product you're looking for doesn't exist or may have been removed.
          </p>
          <button
            onClick={() => navigate("/")}
            style={{
              marginTop: "12px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "14px",
              border: "none",
              borderRadius: "12px",
              padding: "12px 24px",
              cursor: "pointer",
            }}
          >
            Back to Home
          </button>
        </div>
    <FooterSection />
      </div>
    );
  }

  // ---------- Derived data ----------
  const brand = product.brand?.name || "Unknown Brand";
  const title = product.name;
  const image = product.image
    ? `${API_BASE}/uploads/products/${product.image}`
    : null;

  const hasDiscount = Boolean(product.discount_price);
  const displayPrice = hasDiscount ? product.discount_price : product.price;
  const originalPrice = product.price;

  const discountAmount = hasDiscount
    ? Number(product.price) - Number(product.discount_price)
    : 0;

  const discountPercent = hasDiscount
    ? Math.round(
        ((Number(product.price) - Number(product.discount_price)) /
          Number(product.price)) *
          100
      )
    : 0;

  const stockCount = Number(product.stock) || 0;

const stockStatus =
  stockCount === 0
    ? "Out of Stock"
    : stockCount <= 10
    ? "Low Stock"
    : "In Stock";
  const rating = Number(product.rating) || 4.5;
  const reviewsCount = Number(product.reviews_count) || 0;

 const warrantyText = product.warranty || "";

  // Safely parse specification JSON
  let specEntries = [];
  if (product.specification) {
    try {
      const parsed =
        typeof product.specification === "string"
          ? JSON.parse(product.specification)
          : product.specification;

      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        specEntries = Object.entries(parsed);
      }
    } catch (err) {
      specEntries = [];
    }
  }

  const handleDecrease = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncrease = () => {
    setQuantity((q) => Math.min(stockCount || 99, q + 1));
  };

  return (
    <div style={{ backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      <Navbar />

      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "24px" }}>
        {/* Breadcrumb */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "6px",
            fontSize: "13px",
            color: "#64748b",
            marginBottom: "20px",
          }}
        >
          <Link to="/" style={{ color: "#64748b", textDecoration: "none" }}>
            Home
          </Link>
          <ChevronRight style={{ width: "14px", height: "14px" }} />
          {product.category?.name ? (
            <>
              <Link
                to={`/category/${product.category?.id}`}
                style={{ color: "#64748b", textDecoration: "none" }}
              >
                {product.category.name}
              </Link>
              <ChevronRight style={{ width: "14px", height: "14px" }} />
            </>
          ) : null}
          <span style={{ color: "#0f172a", fontWeight: 600 }}>{title}</span>
        </div>

        {/* Main product section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 460px) 1fr",
            gap: "40px",
            backgroundColor: "#ffffff",
            border: "1px solid #eef1f5",
            borderRadius: "24px",
            padding: "32px",
            boxSizing: "border-box",
          }}
          className="pdp-main-grid"
        >
          {/* Left: Image */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "4 / 3",
              backgroundColor: "#fafbfc",
              borderRadius: "18px",
              overflow: "hidden",
              padding: "24px",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {image ? (
              <img
                src={image}
                alt={title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#94a3b8",
                  fontSize: "14px",
                }}
              >
                No Image
              </div>
            )}

            {discountPercent > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  backgroundColor: "#e11d48",
                  color: "#ffffff",
                  fontSize: "12px",
                  fontWeight: 700,
                  padding: "5px 11px",
                  borderRadius: "999px",
                  boxShadow: "0 4px 10px rgba(225, 29, 72, 0.25)",
                }}
              >
                -{discountPercent}%
              </span>
            )}
          </div>

          {/* Right: Info */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                color: "#2563eb",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {brand}
            </span>

            <h1
              style={{
                fontSize: "28px",
                fontWeight: 800,
                color: "#0f172a",
                margin: "8px 0 12px",
                lineHeight: 1.3,
              }}
            >
              {title}
            </h1>


            {/* Price block */}
            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <span
                style={{
                  fontSize: "32px",
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: "-0.01em",
                }}
              >
                &#2547;{displayPrice}
              </span>
              {hasDiscount && (
                <span
                  style={{
                    fontSize: "17px",
                    color: "#94a3b8",
                    textDecoration: "line-through",
                  }}
                >
                  &#2547;{originalPrice}
                </span>
              )}
            </div>

            {hasDiscount && discountAmount > 0 && (
              <span
                style={{
                  display: "inline-flex",
                  width: "fit-content",
                  alignItems: "center",
                  backgroundColor: "#ecfdf5",
                  color: "#16a34a",
                  fontSize: "12px",
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: "999px",
                  marginTop: "10px",
                }}
              >
                &#2547;{discountAmount} OFF
              </span>
            )}

           {/* Stock + SKU */}
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginTop: "18px",
    flexWrap: "wrap",
  }}
>
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "13px",
      fontWeight: 600,
      color:
        stockCount === 0
          ? "#dc2626"
          : stockCount <= 10
          ? "#f59e0b"
          : "#16a34a",
    }}
  >
    <span
      style={{
        width: "8px",
        height: "8px",
        borderRadius: "50%",
        backgroundColor:
          stockCount === 0
            ? "#dc2626"
            : stockCount <= 10
            ? "#f59e0b"
            : "#16a34a",
      }}
    />
    {stockStatus}
  </span>

  <span
    style={{
      fontSize: "13px",
      fontWeight: 600,
      color: "#64748b",
    }}
  >
    SKU: <span style={{ color: "#0f172a" }}>{product.sku || "N/A"}</span>
  </span>
</div>

            {/* Short description */}
            {product.short_description && (
              <p
                style={{
                  fontSize: "14.5px",
                  color: "#475569",
                  lineHeight: 1.7,
                  margin: "18px 0 0",
                }}
              >
                {product.short_description}
              </p>
            )}

            {/* Warranty */}
            {/* <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginTop: "18px",
                fontSize: "13.5px",
                color: "#334155",
                fontWeight: 600,
              }}
            >
              <ShieldCheck style={{ width: "18px", height: "18px", color: "#2563eb" }} />
              {warrantyText}
            </div> */}

            {/* Quantity + Add to cart */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginTop: "26px",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1.5px solid #e2e8f0",
                  borderRadius: "12px",
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={handleDecrease}
                 disabled={stockCount === 0}
                  style={{
                    width: "40px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f8fafc",
                    border: "none",
                   cursor: stockCount > 0 ? "pointer" : "not-allowed",
                    color: "#334155",
                  }}
                >
                  <Minus style={{ width: "16px", height: "16px" }} />
                </button>
                <span
                  style={{
                    width: "44px",
                    textAlign: "center",
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  {quantity}
                </span>
                <button
                  onClick={handleIncrease}
                 disabled={stockCount === 0}
                  style={{
                    width: "40px",
                    height: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f8fafc",
                    border: "none",
              cursor: stockCount > 0 ? "pointer" : "not-allowed",
                    color: "#334155",
                  }}
                >
                  <Plus style={{ width: "16px", height: "16px" }} />
                </button>
              </div>

              <button
              disabled={stockCount === 0}
                style={{
                  flex: 1,
                  minWidth: "200px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
               backgroundColor: stockCount === 0 ? "#cbd5e1" : "#2563eb",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "15px",
                  border: "none",
                  borderRadius: "12px",
                  padding: "13px",
               cursor: stockCount > 0 ? "pointer" : "not-allowed",
                }}
              >
                <ShoppingCart style={{ width: "18px", height: "18px" }} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>


{/* Warranty */}
<div
  style={{
    backgroundColor: "#ffffff",
    border: "1px solid #eef1f5",
    borderRadius: "24px",
    marginTop: "24px",
    padding: "8px",
    boxSizing: "border-box",
  }}
>
  <div style={{ display: "flex", gap: "8px", padding: "8px" }}>
    <button
      onClick={() => setActiveTab("warranty")}
      style={{
        padding: "12px 22px",
        borderRadius: "12px",
        border: "none",
        fontSize: "14.5px",
        fontWeight: 700,
        cursor: "pointer",
        backgroundColor: "#2563eb",
        color: "#ffffff",
      }}
    >
      Warranty
    </button>
  </div>

  <div style={{ padding: "12px 24px 28px" }}>
    <p
      style={{
        color: "#334155",
        fontSize: "14.5px",
        lineHeight: 1.7,
        margin: 0,
      }}
    >
      {warrantyText}
    </p>
  </div>
</div>
        {/* Product description */}
        {product.description && (
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #eef1f5",
              borderRadius: "24px",
              marginTop: "24px",
              padding: "28px",
              boxSizing: "border-box",
            }}
          >
            <h2 style={{ fontSize: "19px", fontWeight: 800, color: "#0f172a", margin: "0 0 14px" }}>
              Product Description
            </h2>
            <p style={{ fontSize: "14.5px", color: "#475569", lineHeight: 1.8, margin: 0, whiteSpace: "pre-line" }}>
              {product.description}
            </p>
          </div>
        )}

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "40px", marginBottom: "40px" }}>
            <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", margin: "0 0 20px" }}>
              Related Products
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: "20px",
              }}
            >
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onViewSpecification={(p) => navigate(`/products/${p.id}`)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 860px) {
          .pdp-main-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

     <FooterSection />
    </div>
  );
}