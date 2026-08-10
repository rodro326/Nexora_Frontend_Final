import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const brand = product.brand?.name || "Unknown Brand";

  const title = product.name;

  const image = product.image
    ? `http://127.0.0.1:8003/uploads/products/${product.image}`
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

const handleViewSpecification = () => {
  navigate(`/products/${product.id}`);
};

return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border: "1px solid #eef1f5",
        borderRadius: "24px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
        transition: "box-shadow 0.25s ease, transform 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 16px 32px rgba(15, 23, 42, 0.1)";
        e.currentTarget.style.transform = "translateY(-4px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(15, 23, 42, 0.04)";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {/* Image area */}
      <div
        style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4 / 3",
          backgroundColor: "#fafbfc",
          borderRadius: "24px 24px 0 0",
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

      {/* Content */}
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", flex: 1 }}>
        <span style={{ color: "#2563eb", fontSize: "13px", fontWeight: 600, letterSpacing: "0.02em" }}>
          {brand}
        </span>

        <h3
          style={{
            fontSize: "19px",
            fontWeight: 700,
            color: "#0f172a",
            margin: "8px 0 16px",
            lineHeight: 1.35,
          }}
        >
          {title}
        </h3>

        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <span
            style={{
              fontSize: "24px",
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
                fontSize: "15px",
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
              marginTop: "8px",
            }}
          >
            &#2547;{discountAmount} OFF
          </span>
        )}
        <div
  style={{
    marginTop: "16px",
    marginBottom: "4px",
    fontSize: "14px",
    fontWeight: 600,
    color:
      stockCount === 0
        ? "#dc2626"
        : stockCount <= 10
        ? "#f59e0b"
        : "#16a34a",
  }}
>
  {stockStatus}
</div>

        <div style={{ marginTop: hasDiscount ? "20px" : "20px", display: "flex", flexDirection: "column", gap: "10px" }}>

          <button
           disabled={stockCount === 0}
            style={{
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

          <button
            onClick={handleViewSpecification}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              backgroundColor: "transparent",
              color: "#2563eb",
              fontWeight: 600,
              fontSize: "14px",
              border: "1.5px solid #2563eb",
              borderRadius: "12px",
              padding: "12px",
              cursor: "pointer",
            }}
          >
            View Specification
          </button>

        </div>
      </div>
    </div>
  );
}