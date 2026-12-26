import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingCart,
  FiArrowRight,
} from "react-icons/fi";

const API_BASE = "http://127.0.0.1:8003";

export default function Cart() {
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [quantityInputs, setQuantityInputs] = useState({});

  // =====================================================
  // LOAD CART
  // =====================================================

  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem("nexora_cart");

      if (!savedCart) {
        setCart([]);
        return;
      }

      const parsedCart = JSON.parse(savedCart);

      if (Array.isArray(parsedCart)) {
        setCart(parsedCart);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error("Cart loading error:", error);
      setCart([]);
    }
  };

  useEffect(() => {
    loadCart();

    const handleCartUpdate = () => {
      loadCart();
    };

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener(
        "cartUpdated",
        handleCartUpdate
      );
    };
  }, []);

  // =====================================================
  // SAVE CART
  // =====================================================

  const saveCart = (updatedCart) => {
    setCart(updatedCart);

    localStorage.setItem(
      "nexora_cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(new Event("cartUpdated"));
  };

  // =====================================================
  // INCREASE QUANTITY
  // Quantity cannot exceed available stock.
  // =====================================================

  const increaseQuantity = (id) => {
    setQuantityInputs((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

    const updatedCart = cart.map((item) => {
      if (Number(item.id) !== Number(id)) {
        return item;
      }

      const currentQuantity = Number(item.quantity) || 1;
      const stock = Number(item.stock) || 99;

      if (currentQuantity >= stock) {
        return item;
      }

      return {
        ...item,
        quantity: currentQuantity + 1,
      };
    });

    saveCart(updatedCart);
  };

  // =====================================================
  // DECREASE QUANTITY
  // Minimum quantity is 1.
  // =====================================================

  const decreaseQuantity = (id) => {
    setQuantityInputs((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

    const updatedCart = cart.map((item) => {
      if (Number(item.id) !== Number(id)) {
        return item;
      }

      const currentQuantity = Number(item.quantity) || 1;

      if (currentQuantity <= 1) {
        return item;
      }

      return {
        ...item,
        quantity: currentQuantity - 1,
      };
    });

    saveCart(updatedCart);
  };

  // =====================================================
  // MANUAL QUANTITY INPUT
  // Minimum 1; maximum is the available product stock.
  // =====================================================

  const updateQuantity = (id, value) => {
    const item = cart.find(
      (cartItem) => Number(cartItem.id) === Number(id)
    );
  
    if (!item) return;
  
    const stock = Math.max(1, Number(item.stock) || 1);
  
    const enteredQuantity = Number.parseInt(value, 10);
  
    const quantity = Number.isNaN(enteredQuantity)
      ? 1
      : Math.max(1, Math.min(enteredQuantity, stock));
  
    const updatedCart = cart.map((cartItem) =>
      Number(cartItem.id) === Number(id)
        ? { ...cartItem, quantity }
        : cartItem
    );
  
    saveCart(updatedCart);
  };

  // =====================================================
  // REMOVE ITEM
  // =====================================================

  const removeItem = (id) => {
    const updatedCart = cart.filter(
      (item) => Number(item.id) !== Number(id)
    );

    saveCart(updatedCart);
  };

  // =====================================================
  // CLEAR CART
  // =====================================================

  const clearCart = () => {
    localStorage.removeItem("nexora_cart");

    setCart([]);

    window.dispatchEvent(new Event("cartUpdated"));
  };

  // =====================================================
  // PRODUCT IMAGE
  // =====================================================

  const getProductImage = (item) => {
    if (!item.image) {
      return null;
    }

    if (
      item.image.startsWith("http://") ||
      item.image.startsWith("https://")
    ) {
      return item.image;
    }

    return `${API_BASE}/uploads/products/${item.image}`;
  };

  // =====================================================
  // CALCULATIONS
  // =====================================================

  const totalItems = cart.reduce(
    (total, item) =>
      total + (Number(item.quantity) || 0),
    0
  );

  const subtotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
        Number(item.quantity || 0),
    0
  );

  // Cart page only contains product price.
  // Delivery charge will be added on the Checkout page.
  const total = subtotal;

  // =====================================================
  // CHECKOUT
  // =====================================================

  const handleCheckout = () => {
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
    const authToken = localStorage.getItem("authToken");

    const isLoggedIn =
      !!token ||
      !!user ||
      !!authToken;

    if (isLoggedIn) {
      navigate("/checkout");
      return;
    }

    navigate("/login", {
      state: {
        from: "/checkout",
      },
    });
  };

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (cart.length === 0) {
    return (
      <div
        className="cart-page"
        style={{
          minHeight: "70vh",
          backgroundColor: "#f8fafc",
          padding: "60px 20px",
          boxSizing: "border-box",
          width: "100%",
          overflowX: "hidden",
        }}
      >
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "24px",
            padding: "60px 30px",
            textAlign: "center",
            boxShadow:
              "0 10px 30px rgba(15, 23, 42, 0.05)",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "80px",
              height: "80px",
              margin: "0 auto 20px",
              borderRadius: "50%",
              backgroundColor: "#eff6ff",
              color: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <FiShoppingCart size={34} />
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "26px",
              fontWeight: 800,
              color: "#0f172a",
            }}
          >
            Your Cart is Empty
          </h1>

          <p
            style={{
              margin: "10px auto 0",
              maxWidth: "460px",
              fontSize: "14px",
              lineHeight: 1.7,
              color: "#64748b",
            }}
          >
            You haven't added any products to your cart
            yet. Explore our products and add something
            you like.
          </p>

          {/* CONTINUE SHOPPING → SHOP PAGE */}

          <Link
            to="/shop"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "26px",
              padding: "12px 22px",
              borderRadius: "12px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: 700,
              textDecoration: "none",
              boxSizing: "border-box",
            }}
          >
            Continue Shopping
            <FiArrowRight size={17} />
          </Link>
        </div>
      </div>
    );
  }

  // =====================================================
  // CART PAGE
  // =====================================================

  return (
    <div
      className="cart-page"
      style={{
        minHeight: "70vh",
        backgroundColor: "#f8fafc",
        padding: "30px 20px 60px",
        boxSizing: "border-box",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      <div
        className="cart-container"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        {/* HEADER */}

        <div
          className="cart-header"
          style={{
            marginBottom: "26px",
          }}
        >
          {/* CONTINUE SHOPPING → SHOP PAGE */}

          <Link
            to="/shop"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              color: "#64748b",
              fontSize: "13px",
              fontWeight: 600,
              textDecoration: "none",
              marginBottom: "10px",
            }}
          >
            <FiArrowLeft size={16} />
            Continue Shopping
          </Link>

          <div
            className="cart-header-row"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "15px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "28px",
                  fontWeight: 800,
                  color: "#0f172a",
                }}
              >
                Shopping Cart
              </h1>

              <p
                style={{
                  margin: "5px 0 0",
                  fontSize: "14px",
                  color: "#64748b",
                }}
              >
                {totalItems}{" "}
                {totalItems === 1
                  ? "item"
                  : "items"}{" "}
                in your cart
              </p>
            </div>

            <button
              type="button"
              onClick={clearCart}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "7px",
                padding: "9px 13px",
                borderRadius: "10px",
                border: "1px solid #fecaca",
                backgroundColor: "#fff1f2",
                color: "#dc2626",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              <FiTrash2 size={15} />
              Clear Cart
            </button>
          </div>
        </div>

        {/* MAIN GRID */}

        <div
          className="cart-main-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0, 1fr) 350px",
            gap: "24px",
            alignItems: "start",
            width: "100%",
          }}
        >
          {/* CART ITEMS */}

          <div
            className="cart-items-list"
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              minWidth: 0,
              width: "100%",
            }}
          >
            {cart.map((item) => {
              const image = getProductImage(item);

              const itemTotal =
                Number(item.price || 0) *
                Number(item.quantity || 0);

              return (
                <div
                  key={item.id}
                  className="cart-item"
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "18px",
                    padding: "18px",
                    display: "grid",
                    gridTemplateColumns:
                      "105px minmax(0, 1fr) auto 115px",
                    alignItems: "center",
                    gap: "18px",
                    width: "100%",
                    boxSizing: "border-box",
                  }}
                >
                  {/* IMAGE */}

                  <div
                    className="cart-item-image"
                    style={{
                      width: "105px",
                      height: "105px",
                      flexShrink: 0,
                      borderRadius: "14px",
                      backgroundColor: "#f8fafc",
                      border: "1px solid #eef2f7",
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {image ? (
                      <img
                        src={image}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          padding: "8px",
                          boxSizing: "border-box",
                        }}
                      />
                    ) : (
                      <FiShoppingCart
                        size={28}
                        color="#94a3b8"
                      />
                    )}
                  </div>

                  {/* PRODUCT INFO */}

                  <div
                    className="cart-item-info"
                    style={{
                      minWidth: 0,
                      width: "100%",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#2563eb",
                        fontWeight: 700,
                        marginBottom: "5px",
                      }}
                    >
                      {item.brand || "nexora Mobile"}
                    </div>

                    <h2
                      style={{
                        margin: 0,
                        fontSize: "16px",
                        lineHeight: 1.45,
                        fontWeight: 700,
                        color: "#0f172a",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.name}
                    </h2>

                    {item.SKU && (
                      <p
                        style={{
                          margin: "5px 0 0",
                          fontSize: "12px",
                          color: "#94a3b8",
                          overflowWrap: "anywhere",
                        }}
                      >
                        SKU: {item.SKU}
                      </p>
                    )}

                    <div
                      style={{
                        marginTop: "9px",
                        fontSize: "17px",
                        fontWeight: 800,
                        color: "#0f172a",
                      }}
                    >
                      &#2547;
                      {Number(
                        item.price || 0
                      ).toLocaleString("en-BD")}
                    </div>
                  </div>

                  {/* QUANTITY */}

                  <div
                    className="cart-item-quantity"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "7px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        fontWeight: 600,
                      }}
                    >
                      Quantity
                    </span>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        border: "1px solid #e2e8f0",
                        borderRadius: "10px",
                        overflow: "hidden",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                        style={{
                          width: "32px",
                          height: "34px",
                          border: "none",
                          backgroundColor: "#f8fafc",
                          color: "#475569",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                        }}
                      >
                        <FiMinus size={14} />
                      </button>

                      <input
  type="number"
  min="1"
  max={Number(item.stock) || 1}
  value={quantityInputs[item.id] ?? String(item.quantity)}
  onChange={(e) => {
    const value = e.target.value;

    // Allow temporary empty input while typing.
    if (value === "") {
      setQuantityInputs((prev) => ({
        ...prev,
        [item.id]: "",
      }));
      return;
    }

    const stock = Math.max(1, Number(item.stock) || 1);
    const entered = Number(value);

    // Never allow manual input above stock.
    const limitedValue = Math.min(entered, stock);

    setQuantityInputs((prev) => ({
      ...prev,
      [item.id]: String(limitedValue),
    }));
  }}
  onBlur={(e) => {
    updateQuantity(item.id, e.target.value);

    setQuantityInputs((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
  }}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      e.currentTarget.blur();
    }
  }}
  style={{
    width: "55px",
    height: "38px",
    border: "none",
    outline: "none",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: 700,
    color: "#0f172a",
    backgroundColor: "#ffffff",
  }}
/>

                      <button
                        type="button"
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                        disabled={
                          Number(item.quantity) >=
                          Number(item.stock || 99)
                        }
                        style={{
                          width: "32px",
                          height: "34px",
                          border: "none",
                          backgroundColor:
                            Number(item.quantity) >= Number(item.stock || 99)
                              ? "#f1f5f9"
                              : "#f8fafc",
                          color:
                            Number(item.quantity) >= Number(item.stock || 99)
                              ? "#cbd5e1"
                              : "#475569",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor:
                            Number(item.quantity) >= Number(item.stock || 99)
                              ? "not-allowed"
                              : "pointer",
                        }}
                      >
                        <FiPlus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* TOTAL */}

                  <div
                    className="cart-item-total"
                    style={{
                      width: "115px",
                      flexShrink: 0,
                      textAlign: "right",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "17px",
                        fontWeight: 800,
                        color: "#0f172a",
                      }}
                    >
                      &#2547;
                      {itemTotal.toLocaleString(
                        "en-BD"
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.id)
                      }
                      style={{
                        marginTop: "9px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        border: "none",
                        background: "transparent",
                        color: "#ef4444",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      <FiTrash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ORDER SUMMARY */}

          <div
            className="order-summary"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "18px",
              padding: "22px",
              position: "sticky",
              top: "20px",
              width: "100%",
              boxSizing: "border-box",
              minWidth: 0,
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Order Summary
            </h2>

            <div
              style={{
                marginTop: "20px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {/* SUBTOTAL */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "15px",
                  fontSize: "14px",
                  color: "#64748b",
                }}
              >
                <span>Subtotal</span>

                <strong
                  style={{
                    color: "#0f172a",
                    whiteSpace: "nowrap",
                  }}
                >
                  &#2547;
                  {subtotal.toLocaleString("en-BD")}
                </strong>
              </div>

              {/* DIVIDER */}

              <div
                style={{
                  height: "1px",
                  backgroundColor: "#e2e8f0",
                  margin: "4px 0",
                }}
              />

              {/* TOTAL */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "15px",
                }}
              >
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Total
                </span>

                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    color: "#2563eb",
                    whiteSpace: "nowrap",
                  }}
                >
                  &#2547;
                  {total.toLocaleString("en-BD")}
                </span>
              </div>
            </div>

            {/* CHECKOUT BUTTON */}

            <button
              type="button"
              onClick={handleCheckout}
              style={{
                width: "100%",
                marginTop: "22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "13px 18px",
                border: "none",
                borderRadius: "12px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 700,
                cursor: "pointer",
                boxSizing: "border-box",
              }}
            >
              Proceed to Checkout
              <FiArrowRight size={17} />
            </button>

            <div
              style={{
                marginTop: "16px",
                padding: "12px",
                borderRadius: "10px",
                backgroundColor: "#f8fafc",
                textAlign: "center",
                fontSize: "11px",
                lineHeight: 1.5,
                color: "#64748b",
                boxSizing: "border-box",
              }}
            >
              Secure checkout and reliable delivery.
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          RESPONSIVE CSS
      ===================================================== */}

      <style>{`
        @media (max-width: 900px) {
          .cart-main-grid {
            grid-template-columns: 1fr !important;
          }

          .order-summary {
            position: static !important;
            width: 100% !important;
          }
        }

        @media (max-width: 600px) {
          .cart-page {
            padding: 20px 12px 40px !important;
            width: 100% !important;
            overflow-x: hidden !important;
          }

          .cart-container {
            width: 100% !important;
            max-width: 100% !important;
          }

          .cart-header {
            margin-bottom: 20px !important;
          }

          .cart-header-row {
            align-items: flex-start !important;
            flex-direction: column !important;
            gap: 14px !important;
          }

          .cart-header-row h1 {
            font-size: 26px !important;
          }

          .cart-header-row button {
            width: 100% !important;
          }

          .cart-main-grid {
            display: flex !important;
            flex-direction: column !important;
            width: 100% !important;
            gap: 18px !important;
          }

          .cart-item {
            width: 100% !important;
            min-width: 0 !important;

            display: grid !important;

            grid-template-columns:
              78px minmax(0, 1fr) !important;

            grid-template-rows:
              auto auto !important;

            column-gap: 12px !important;
            row-gap: 12px !important;

            padding: 12px !important;
            box-sizing: border-box !important;
          }

          .cart-item-image {
            width: 78px !important;
            height: 78px !important;
            grid-column: 1 !important;
            grid-row: 1 !important;
            border-radius: 12px !important;
          }

          .cart-item-info {
            width: 100% !important;
            min-width: 0 !important;
            grid-column: 2 !important;
            grid-row: 1 !important;
          }

          .cart-item-info h2 {
            font-size: 14px !important;
            line-height: 1.4 !important;
          }

          .cart-item-info div {
            font-size: 15px !important;
          }

          .cart-item-quantity {
            grid-column: 1 !important;
            grid-row: 2 !important;
            align-items: flex-start !important;
            width: 100% !important;
          }

          .cart-item-quantity > span {
            display: none !important;
          }

          .cart-item-total {
            grid-column: 2 !important;
            grid-row: 2 !important;
            width: 100% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: flex-end !important;
            gap: 12px !important;
            text-align: right !important;
          }

          .cart-item-total > div {
            font-size: 15px !important;
          }

          .cart-item-total button {
            margin-top: 0 !important;
          }

          .order-summary {
            width: 100% !important;
            max-width: 100% !important;
            padding: 18px !important;
            position: static !important;
            box-sizing: border-box !important;
          }

          .order-summary h2 {
            font-size: 19px !important;
          }

          .order-summary button {
            width: 100% !important;
            font-size: 14px !important;
          }
        }

        @media (max-width: 380px) {
          .cart-page {
            padding-left: 8px !important;
            padding-right: 8px !important;
          }

          .cart-item {
            grid-template-columns:
              68px minmax(0, 1fr) !important;
            column-gap: 10px !important;
            padding: 10px !important;
          }

          .cart-item-image {
            width: 68px !important;
            height: 68px !important;
          }

          .cart-item-info h2 {
            font-size: 13px !important;
          }

          .cart-item-info div {
            font-size: 14px !important;
          }

          .cart-item-total {
            gap: 8px !important;
          }

          .cart-item-total > div {
            font-size: 14px !important;
          }

          .order-summary {
            padding: 15px !important;
          }

          .order-summary > div {
            min-width: 0 !important;
          }
        }
      `}</style>
    </div>
  );
}