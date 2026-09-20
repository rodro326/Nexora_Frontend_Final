import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] =
    useState(false);

  // =====================================================
  // PRODUCT DATA
  // =====================================================

  const brand =
    product.brand?.name || "Unknown Brand";

  const title = product.name;

  const image = product.image
    ? `http://127.0.0.1:8003/uploads/products/${product.image}`
    : null;

  const hasDiscount = Boolean(
    product.discount_price
  );

  const displayPrice = hasDiscount
    ? Number(product.discount_price)
    : Number(product.price);

  const originalPrice =
    Number(product.price);

  const discountAmount = hasDiscount
    ? originalPrice - displayPrice
    : 0;

  const discountPercent =
    hasDiscount && originalPrice > 0
      ? Math.round(
          ((originalPrice -
            displayPrice) /
            originalPrice) *
            100
        )
      : 0;

  const stockCount =
    Number(product.stock) || 0;

  const stockStatus =
    stockCount === 0
      ? "Out of Stock"
      : stockCount <= 10
      ? "Low Stock"
      : "In Stock"; 

  // =====================================================
  // VIEW SPECIFICATION
  // =====================================================

  const handleViewSpecification = () => {
    navigate(
      `/products/${product.id}`
    );
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = () => {
    // Out of stock
    if (stockCount <= 0) {
      return;
    }

    try {
      // Get existing cart
      const savedCart =
        localStorage.getItem(
          "molla_cart"
        );

      let cart = [];

      if (savedCart) {
        try {
          const parsedCart =
            JSON.parse(savedCart);

          if (Array.isArray(parsedCart)) {
            cart = parsedCart;
          }
        } catch (error) {
          console.error(
            "Cart parsing error:",
            error
          );

          cart = [];
        }
      }

      // =================================================
      // CHECK IF PRODUCT ALREADY EXISTS
      // =================================================

      const existingIndex =
        cart.findIndex(
          (item) =>
            Number(item.id) ===
            Number(product.id)
        );

      // =================================================
      // EXISTING PRODUCT
      // =================================================

      if (existingIndex !== -1) {
        const existingItem =
          cart[existingIndex];

        const currentQuantity =
          Number(
            existingItem.quantity
          ) || 1;

        // Don't exceed stock
        if (
          currentQuantity >=
          stockCount
        ) {
          setShowSuccess(false);

          return;
        }

        cart[existingIndex] = {
          ...existingItem,

          quantity:
            currentQuantity + 1,
        };
      }

      // =================================================
      // NEW PRODUCT
      // =================================================

      else {
        cart.push({
          id: product.id,

          name: product.name,

          image:
            product.image || null,

          price: displayPrice,

          originalPrice:
            originalPrice,

          quantity: 1,

          stock: stockCount,

          sku:
            product.sku || "",

          brand: brand,

          discountPrice:
            hasDiscount
              ? displayPrice
              : null,

          warranty:
            product.warranty || "",
        });
      }

      // =================================================
      // SAVE CART
      // =================================================

      localStorage.setItem(
        "molla_cart",
        JSON.stringify(cart)
      );

      // =================================================
      // UPDATE NAVBAR CART COUNT
      // =================================================

      window.dispatchEvent(
        new Event("cartUpdated")
      );

      // =================================================
      // SHOW SUCCESS POPUP
      // =================================================

      setShowSuccess(true);

      // Hide popup after 2.5 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 2500);
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );
    }
  };

  return (
    <>
      {/* =================================================
          SUCCESS POPUP
      ================================================== */}

      {showSuccess && (
        <div
          style={{
            position: "fixed",
            top: "100px",
            right: "24px",
            zIndex: 9999,
            width: "min(380px, calc(100vw - 32px))",
            backgroundColor: "#ffffff",
            border: "1px solid #bbf7d0",
            borderLeft:
              "5px solid #22c55e",
            borderRadius: "14px",
            padding: "15px 18px",
            boxShadow:
              "0 12px 35px rgba(15, 23, 42, 0.16)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            animation:
              "productCardToastIn 0.25s ease-out",
          }}
        >
          {/* Success Icon */}

          <div
            style={{
              width: "34px",
              height: "34px",
              minWidth: "34px",
              borderRadius: "50%",
              backgroundColor:
                "#dcfce7",
              color: "#16a34a",
              display: "flex",
              alignItems: "center",
              justifyContent:
                "center",
              fontSize: "18px",
              fontWeight: 800,
            }}
          >
            ✓
          </div>

          {/* Message */}

          <div
            style={{
              flex: 1,
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#166534",
              }}
            >
              Added Successfully
            </div>

            <div
              style={{
                fontSize: "12px",
                color: "#64748b",
                marginTop: "3px",
                overflow: "hidden",
                textOverflow:
                  "ellipsis",
                whiteSpace:
                  "nowrap",
              }}
            >
              {product.name} added
              to cart.
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          PRODUCT CARD
      ================================================== */}

      <div
        style={{
          backgroundColor:
            "#ffffff",
          border:
            "1px solid #eef1f5",
          borderRadius: "24px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          boxShadow:
            "0 1px 3px rgba(15, 23, 42, 0.04)",
          transition:
            "box-shadow 0.25s ease, transform 0.25s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow =
            "0 16px 32px rgba(15, 23, 42, 0.1)";

          e.currentTarget.style.transform =
            "translateY(-4px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow =
            "0 1px 3px rgba(15, 23, 42, 0.04)";

          e.currentTarget.style.transform =
            "translateY(0)";
        }}
      >
        {/* =================================================
            IMAGE AREA
        ================================================== */}

        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "4 / 3",
            backgroundColor:
              "#fafbfc",
            borderRadius:
              "24px 24px 0 0",
            overflow: "hidden",
            padding: "24px",
            boxSizing:
              "border-box",
            display: "flex",
            alignItems:
              "center",
            justifyContent:
              "center",
          }}
        >
          {image ? (
            <img
              src={image}
              alt={title}
              style={{
                width: "100%",
                height: "100%",
                objectFit:
                  "contain",
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                color: "#94a3b8",
                fontSize: "14px",
              }}
            >
              No Image
            </div>
          )}

          {/* Discount Badge */}

          {discountPercent > 0 && (
            <span
              style={{
                position:
                  "absolute",
                top: "16px",
                left: "16px",
                backgroundColor:
                  "#e11d48",
                color: "#ffffff",
                fontSize: "12px",
                fontWeight: 700,
                padding:
                  "5px 11px",
                borderRadius:
                  "999px",
                boxShadow:
                  "0 4px 10px rgba(225, 29, 72, 0.25)",
              }}
            >
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* =================================================
            CONTENT
        ================================================== */}

        <div
          style={{
            padding: "24px",
            display: "flex",
            flexDirection:
              "column",
            flex: 1,
          }}
        >
          {/* Brand */}

          <span
            style={{
              color: "#2563eb",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing:
                "0.02em",
            }}
          >
            {brand}
          </span>

          {/* Product Name */}

          <h3
            style={{
              fontSize: "19px",
              fontWeight: 700,
              color: "#0f172a",
              margin:
                "8px 0 16px",
              lineHeight: 1.35,
            }}
          >
            {title}
          </h3>

          {/* Price */}

          <div
            style={{
              display: "flex",
              alignItems:
                "center",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            <span
              style={{
                fontSize: "24px",
                fontWeight: 800,
                color: "#0f172a",
                letterSpacing:
                  "-0.01em",
              }}
            >
              &#2547;
              {displayPrice.toLocaleString(
                "en-BD"
              )}
            </span>

            {hasDiscount && (
              <span
                style={{
                  fontSize: "15px",
                  color: "#94a3b8",
                  textDecoration:
                    "line-through",
                }}
              >
                &#2547;
                {originalPrice.toLocaleString(
                  "en-BD"
                )}
              </span>
            )}
          </div>

          {/* Discount Amount */}

          {hasDiscount &&
            discountAmount > 0 && (
              <span
                style={{
                  display:
                    "inline-flex",
                  width:
                    "fit-content",
                  alignItems:
                    "center",
                  backgroundColor:
                    "#ecfdf5",
                  color:
                    "#16a34a",
                  fontSize: "12px",
                  fontWeight: 700,
                  padding:
                    "4px 10px",
                  borderRadius:
                    "999px",
                  marginTop: "8px",
                }}
              >
                &#2547;
                {discountAmount.toLocaleString(
                  "en-BD"
                )}{" "}
                OFF
              </span>
            )}

          {/* Stock Status */}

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

          {/* =================================================
              BUTTONS
          ================================================== */}

          <div
            style={{
              marginTop: "20px",
              display: "flex",
              flexDirection:
                "column",
              gap: "10px",
            }}
          >
            {/* =================================================
                ADD TO CART
            ================================================== */}

            <button
              type="button"
              disabled={
                stockCount === 0
              }
              onClick={
                handleAddToCart
              }
              style={{
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                gap: "8px",
                backgroundColor:
                  stockCount === 0
                    ? "#cbd5e1"
                    : "#2563eb",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "15px",
                border: "none",
                borderRadius:
                  "12px",
                padding: "13px",
                cursor:
                  stockCount > 0
                    ? "pointer"
                    : "not-allowed",
                transition:
                  "background-color 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => {
                if (
                  stockCount > 0
                ) {
                  e.currentTarget.style.backgroundColor =
                    "#1d4ed8";

                  e.currentTarget.style.transform =
                    "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                if (
                  stockCount > 0
                ) {
                  e.currentTarget.style.backgroundColor =
                    "#2563eb";

                  e.currentTarget.style.transform =
                    "translateY(0)";
                }
              }}
            >
              <ShoppingCart
                style={{
                  width: "18px",
                  height: "18px",
                }}
              />

              {stockCount === 0
                ? "Out of Stock"
                : "Add to Cart"}
            </button>

            {/* =================================================
                VIEW SPECIFICATION
            ================================================== */}

            <button
              type="button"
              onClick={
                handleViewSpecification
              }
              style={{
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                gap: "8px",
                backgroundColor:
                  "transparent",
                color: "#2563eb",
                fontWeight: 600,
                fontSize: "14px",
                border:
                  "1.5px solid #2563eb",
                borderRadius:
                  "12px",
                padding: "12px",
                cursor: "pointer",
                transition:
                  "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  "#eff6ff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "transparent";
              }}
            >
              View Specification
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================
          TOAST ANIMATION
      ====================================================== */}

      <style>
        {`
          @keyframes productCardToastIn {
            from {
              opacity: 0;
              transform: translateX(30px);
            }

            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
    </>
  );
}