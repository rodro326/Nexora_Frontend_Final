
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
  const [quantityInput, setQuantityInput] = useState("1");

  const [cartToast, setCartToast] = useState(false);

  // =====================================================
  // FETCH PRODUCT
  // =====================================================

  useEffect(() => {
    let isMounted = true;

    const fetchProduct = async () => {
      setLoading(true);
      setNotFound(false);
      setQuantity(1);
      setQuantityInput("1");
      setActiveTab("specification");

      try {
        const res = await axios.get(
          `${API_BASE}/api/products/${id}`
        );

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
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    window.scrollTo(0, 0);

    return () => {
      isMounted = false;
    };
  }, [id]);

  // =====================================================
  // FETCH RELATED PRODUCTS
  // =====================================================

  useEffect(() => {
    let isMounted = true;

    const fetchRelated = async () => {
      if (!product) return;

      const categoryId =
        product.category_id ??
        product.category?.id ??
        null;

      try {
        const res = await axios.get(
          `${API_BASE}/api/products`
        );

        const all = res.data?.data || res.data || [];

        if (!isMounted) return;

        const filtered = all.filter((p) => {
          const pCategoryId =
            p.category_id ?? p.category?.id ?? null;

          return (
            Number(p.id) !== Number(product.id) &&
            categoryId !== null &&
            Number(pCategoryId) === Number(categoryId)
          );
        });

        setRelatedProducts(filtered.slice(0, 8));
      } catch (err) {
        if (isMounted) {
          setRelatedProducts([]);
        }
      }
    };

    fetchRelated();

    return () => {
      isMounted = false;
    };
  }, [product]);

  // =====================================================
  // LOADING STATE
  // =====================================================

  if (loading) {
    return (
      <div
        style={{
          backgroundColor: "#f8fafc",
          minHeight: "100vh",
        }}
      >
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

          <span
            style={{
              color: "#64748b",
              fontSize: "15px",
              fontWeight: 500,
            }}
          >
            Loading product...
          </span>
        </div>

        <style>{`
          @keyframes spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    );
  }

  // =====================================================
  // NOT FOUND STATE
  // =====================================================

  if (notFound || !product) {
    return (
      <div
        style={{
          backgroundColor: "#f8fafc",
          minHeight: "100vh",
        }}
      >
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
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 800,
              color: "#0f172a",
              margin: 0,
            }}
          >
            Product not found
          </h2>

          <p
            style={{
              color: "#64748b",
              fontSize: "15px",
              margin: 0,
            }}
          >
            The product you're looking for doesn't exist
            or may have been removed.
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
      </div>
    );
  }

  // =====================================================
  // DERIVED DATA
  // =====================================================

  const brand =
    product.brand?.name || "Unknown Brand";

  const title = product.name;

  const image = product.image
    ? `${API_BASE}/uploads/products/${product.image}`
    : null;

  const hasDiscount = Boolean(product.discount_price);

  const displayPrice = hasDiscount
    ? product.discount_price
    : product.price;

  const originalPrice = product.price;

  const discountAmount = hasDiscount
    ? Number(product.price) -
      Number(product.discount_price)
    : 0;

  const discountPercent =
    hasDiscount && Number(product.price) > 0
      ? Math.round(
          ((Number(product.price) -
            Number(product.discount_price)) /
            Number(product.price)) *
            100
        )
      : 0;

  const stockCount = Number(product.stock) || 0;

  const stockStatus =
  stockCount === 0
  ? "Out of Stock"
  : stockCount <= 10
  ? `Low Stock (Only ${stockCount} left)`
  : "In Stock";

  const warrantyText = product.warranty || "";

  // =====================================================
  // QUANTITY FUNCTIONS
  // =====================================================

  const handleDecrease = () => {
    const newQuantity = Math.max(1, quantity - 1);

    setQuantity(newQuantity);
    setQuantityInput(String(newQuantity));
  };

  const handleIncrease = () => {
    const newQuantity = Math.min(
      stockCount || 99,
      quantity + 1
    );

    setQuantity(newQuantity);
    setQuantityInput(String(newQuantity));
  };

  // MANUAL QUANTITY INPUT

  const handleManualQuantity = (value) => {
    if (!/^\d*$/.test(value)) return;
  
    const stock = stockCount;
  
    // Empty input temporarily allow typing
    if (value === "") {
      setQuantityInput("");
      return;
    }
  
    const entered = Number(value);
  
    
    if (entered > stock) {
      setQuantityInput(String(stock));
      setQuantity(stock);
      return;
    }
  
    setQuantityInput(value);
  };

  // SAVE MANUAL QUANTITY

  const handleQuantityBlur = () => {
    const stock = Math.max(1, stockCount || 1);
  
    const entered = Number.parseInt(quantityInput, 10);
  
    const finalQuantity = Number.isNaN(entered)
      ? 1
      : Math.max(1, Math.min(entered, stock));
  
    setQuantity(finalQuantity);
    setQuantityInput(String(finalQuantity));
  };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = () => {
    // CHECK CUSTOMER LOGIN
    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");
  
    if (!token || !user) {
      navigate("/login");
      return;
    }
  
    if (stockCount <= 0) return;
  
    let cart = [];
  
    try {
      const savedCart =
        localStorage.getItem("nexora_cart");
  
      cart = savedCart ? JSON.parse(savedCart) : [];
  
      if (!Array.isArray(cart)) {
        cart = [];
      }
    } catch (error) {
      cart = [];
    }
  
    const existingIndex = cart.findIndex(
      (item) =>
        Number(item.id) === Number(product.id)
    );
  
    const cartItem = {
      id: product.id,
      name: product.name,
      image: product.image || null,
      price: Number(displayPrice) || 0,
      originalPrice: Number(originalPrice) || 0,
      quantity,
      stock: stockCount,
      SKU: product.SKU || "",
      brand,
      warranty: warrantyText,
    };
  
    if (existingIndex !== -1) {
      const currentQuantity =
        Number(cart[existingIndex].quantity) || 0;
  
      cart[existingIndex] = {
        ...cart[existingIndex],
        ...cartItem,
        quantity: Math.min(
          currentQuantity + quantity,
          stockCount || 99
        ),
      };
    } else {
      cart.push(cartItem);
    }
  
    localStorage.setItem(
      "nexora_cart",
      JSON.stringify(cart)
    );
  
    window.dispatchEvent(
      new Event("cartUpdated")
    );
  
    setCartToast(true);
  
    setTimeout(() => {
      setCartToast(false);
    }, 2500);
  };

  // =====================================================
  // SPECIFICATION
  // =====================================================

  let specEntries = [];

  if (product.specification) {
    try {
      const parsed =
        typeof product.specification === "string"
          ? JSON.parse(product.specification)
          : product.specification;

      if (
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed)
      ) {
        specEntries = Object.entries(parsed);
      }
    } catch (err) {
      specEntries = [];
    }
  }

  // =====================================================
  // MAIN PAGE
  // =====================================================

  return (
    <>
      {/* CART SUCCESS TOAST */}

      {cartToast && (
        <div
          role="status"
          aria-live="polite"
          style={{
            position: "fixed",
            top: "24px",
            right: "24px",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            gap: "12px",
            width: "min(360px, calc(100vw - 32px))",
            padding: "14px 16px",
            borderRadius: "14px",
            backgroundColor: "#ffffff",
            border: "1px solid #bbf7d0",
            boxShadow:
              "0 14px 35px rgba(15, 23, 42, 0.16)",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              backgroundColor: "#dcfce7",
              color: "#16a34a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "19px",
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            ✓
          </div>

          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              Added to Cart
            </div>

            <div
              style={{
                marginTop: "3px",
                fontSize: "12px",
                lineHeight: 1.4,
                color: "#64748b",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {product.name} added successfully.
            </div>
          </div>
        </div>
      )}

      {/* MAIN PAGE */}

      <div
        style={{
          backgroundColor: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            maxWidth: "1240px",
            margin: "0 auto",
            padding: "24px",
          }}
        >
          {/* BREADCRUMB */}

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
            <Link
              to="/"
              style={{
                color: "#64748b",
                textDecoration: "none",
              }}
            >
              Home
            </Link>

            <ChevronRight
              style={{ width: "14px", height: "14px" }}
            />

            {product.category?.name ? (
              <>
                <Link
                  to={`/category/${product.category?.id}`}
                  style={{
                    color: "#64748b",
                    textDecoration: "none",
                  }}
                >
                  {product.category.name}
                </Link>

                <ChevronRight
                  style={{
                    width: "14px",
                    height: "14px",
                  }}
                />
              </>
            ) : null}

            <span
              style={{
                color: "#0f172a",
                fontWeight: 600,
              }}
            >
              {title}
            </span>
          </div>

          {/* MAIN PRODUCT SECTION */}

          <div
            className="pdp-main-grid"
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
          >
            {/* PRODUCT IMAGE */}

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
                    boxShadow:
                      "0 4px 10px rgba(225, 29, 72, 0.25)",
                  }}
                >
                  -{discountPercent}%
                </span>
              )}
            </div>

            {/* PRODUCT INFORMATION */}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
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

              {/* PRICE */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                }}
              >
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

              {/* DISCOUNT */}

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

              {/* STOCK + SKU */}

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
                  
                  
                </span>
              </div>

              {/* SHORT DESCRIPTION */}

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

              {/* QUANTITY + ADD TO CART */}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  marginTop: "26px",
                  flexWrap: "wrap",
                }}
              >
                {/* QUANTITY BOX */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    border: "1.5px solid #e2e8f0",
                    borderRadius: "12px",
                    overflow: "hidden",
                  }}
                >
                  {/* MINUS */}

                  <button
                    type="button"
                    onClick={handleDecrease}
                    disabled={stockCount === 0 || quantity <= 1}
                    style={{
                      width: "40px",
                      height: "44px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#f8fafc",
                      border: "none",
                      cursor:
                        stockCount > 0 && quantity > 1
                          ? "pointer"
                          : "not-allowed",
                      color: "#334155",
                    }}
                  >
                    <Minus
                      style={{
                        width: "16px",
                        height: "16px",
                      }}
                    />
                  </button>

                  {/* MANUAL QUANTITY INPUT */}

                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Product quantity"
                    value={quantityInput}
                    onChange={(e) =>
                      handleManualQuantity(e.target.value)
                    }
                    onBlur={handleQuantityBlur}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.currentTarget.blur();
                      }
                    }}
                    disabled={stockCount === 0}
                    style={{
                      width: "44px",
                      height: "44px",
                      textAlign: "center",
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#0f172a",
                      backgroundColor: "#ffffff",
                      border: "none",
                      outline: "none",
                      padding: 0,
                      cursor: "text",
                    }}
                  />

                  {/* PLUS */}

                  <button
                    type="button"
                    onClick={handleIncrease}
                    disabled={
                      stockCount === 0 ||
                      quantity >= stockCount
                    }
                    style={{
                      width: "40px",
                      height: "44px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#f8fafc",
                      border: "none",
                      cursor:
                        stockCount > 0 &&
                        quantity < stockCount
                          ? "pointer"
                          : "not-allowed",
                      color: "#334155",
                    }}
                  >
                    <Plus
                      style={{
                        width: "16px",
                        height: "16px",
                      }}
                    />
                  </button>
                </div>

                {/* ADD TO CART */}

                <button
                  type="button"
                  onClick={() => {
                    handleQuantityBlur();
                    handleAddToCart();
                  }}
                  disabled={stockCount === 0}
                  style={{
                    flex: 1,
                    minWidth: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    background:
                      stockCount === 0
                        ? "#cbd5e1"
                        : "linear-gradient(145deg, #a78bfa 0%, #7c3aed 50%, #5b21b6 100%)",
                    color: "#ffffff",
                    fontWeight: 700,
                    fontSize: "15px",
                    border: "1px solid #8b5cf6",
                    borderRadius: "50px",
                    padding: "14px 22px",
                    cursor:
                      stockCount > 0
                        ? "pointer"
                        : "not-allowed",
                    boxShadow:
                      stockCount === 0
                        ? "none"
                        : "0 6px 0 #4c1d95, 0 9px 18px rgba(91, 33, 182, 0.3)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <ShoppingCart
                    style={{
                      width: "20px",
                      height: "20px",
                    }}
                  />

                  Add to Cart
                </button>
              </div>
            </div>
          </div>

          {/* WARRANTY */}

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
            <div
              style={{
                display: "flex",
                gap: "8px",
                padding: "8px",
              }}
            >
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

            <div
              style={{
                padding: "12px 24px 28px",
              }}
            >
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

          {/* PRODUCT DESCRIPTION */}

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
              <h2
                style={{
                  fontSize: "19px",
                  fontWeight: 800,
                  color: "#0f172a",
                  margin: "0 0 14px",
                }}
              >
                Product Description
              </h2>

              <p
                style={{
                  fontSize: "14.5px",
                  color: "#475569",
                  lineHeight: 1.8,
                  margin: 0,
                  whiteSpace: "pre-line",
                }}
              >
                {product.description}
              </p>
            </div>
          )}

          {/* RELATED PRODUCTS */}

          {relatedProducts.length > 0 && (
            <div
              style={{
                marginTop: "40px",
                marginBottom: "40px",
              }}
            >
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: 800,
                  color: "#0f172a",
                  margin: "0 0 20px",
                }}
              >
                Related Products
              </h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fill, minmax(240px, 1fr))",
                  gap: "20px",
                }}
              >
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard
                    key={relatedProduct.id}
                    product={relatedProduct}
                    onViewSpecification={(p) =>
                      navigate(`/products/${p.id}`)
                    }
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RESPONSIVE CSS */}

        <style>{`
          @media (max-width: 860px) {
            .pdp-main-grid {
              grid-template-columns: 1fr !important;
            }
          }

          @media (max-width: 600px) {
            .pdp-main-grid {
              gap: 24px !important;
              padding: 20px !important;
            }
          }
        `}</style>
      </div>
    </>
  );
}
