import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Package,
  CalendarDays,
  CreditCard,
  ChevronRight,
  Loader2,
  ShoppingBag,
  XCircle,
  RotateCcw,
  ArrowLeft,
  ShieldCheck,
  Star,
  X,
  Search,
} from "lucide-react";

import Navbar from "../../components/navbar/Navbar";
import api from "../../services/api";

export default function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [reviewOrder, setReviewOrder] = useState(null);
  const [reviewProduct, setReviewProduct] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: {
            from: "/my-orders",
          },
        });

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get("/orders", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setOrders(response.data?.orders || []);
      } catch (error) {
        console.error("Orders fetch error:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login", {
            state: {
              from: "/my-orders",
            },
          });

          return;
        }

        setError(
          error.response?.data?.message ||
            "Unable to load your orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  // Format date
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Get notes
  const getOrderNotes = (order) => {
    if (!order?.notes) {
      return {};
    }

    try {
      return typeof order.notes === "string"
        ? JSON.parse(order.notes)
        : order.notes;
    } catch (error) {
      console.error("Order notes parse error:", error);
      return {};
    }
  };

  // Payment method
  const getPaymentMethod = (order) => {
    const notes = getOrderNotes(order);

    return notes?.payment_method || null;
  };

  // Check payment complete
  const isPaymentComplete = (order) => {
    if (!order) {
      return false;
    }

    const notes = getOrderNotes(order);

    const paymentStatus = String(
      order.payment_status || ""
    ).toLowerCase();

    const adminReceived =
      notes?.admin_received === true ||
      notes?.admin_received === 1 ||
      notes?.admin_received === "1" ||
      notes?.admin_received === "true";

    const technicianReceived =
      order.technician_received === true ||
      order.technician_received === 1 ||
      order.technician_received === "1" ||
      order.technician_received === "true" ||
      notes?.technician_received === true ||
      notes?.technician_received === 1 ||
      notes?.technician_received === "1" ||
      notes?.technician_received === "true";

    if (
      paymentStatus === "paid" ||
      paymentStatus === "received"
    ) {
      return true;
    }

    if (adminReceived || technicianReceived) {
      return true;
    }

    return false;
  };

  // Order status style
  const getOrderStatusStyle = (status) => {
    switch (status) {
      case "confirmed":
        return "mo-badge--blue";

      case "processing":
        return "mo-badge--indigo";

      case "assigned":
        return "mo-badge--purple";

      case "completed":
        return "mo-badge--green";

      case "cancelled":
        return "mo-badge--red";

      case "refunded":
        return "mo-badge--purple";

      default:
        return "mo-badge--amber";
    }
  };

  // Order status label
  const getOrderStatusLabel = (status) => {
    if (!status) {
      return "Pending";
    }

    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  // Payment status style
  const getPaymentStatusStyle = (order) => {
    const paymentStatus = String(
      order?.payment_status || ""
    ).toLowerCase();

    if (paymentStatus === "refunded") {
      return "mo-badge--purple";
    }

    if (isPaymentComplete(order)) {
      return "mo-badge--green";
    }

    if (paymentStatus === "failed") {
      return "mo-badge--red";
    }

    return "mo-badge--amber";
  };

  // Payment status label
  const getPaymentStatusLabel = (order) => {
    const paymentStatus = String(
      order?.payment_status || ""
    ).toLowerCase();

    if (paymentStatus === "refunded") {
      return "Refunded";
    }

    if (isPaymentComplete(order)) {
      return "Complete";
    }

    if (paymentStatus === "failed") {
      return "Failed";
    }

    return "Unpaid";
  };

  // Icon theme
  const getIconTheme = (index) => {
    const themes = [
      "mo-icon--blue",
      "mo-icon--blue",
      "mo-icon--green",
      "mo-icon--amber",
    ];

    return themes[index % themes.length];
  };

  // Product image
  const getProductImage = (image) => {
    if (!image) {
      return null;
    }

    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    return `http://127.0.0.1:8003/uploads/products/${image}`;
  };

  // Search orders
  const filteredOrders = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return orders;
    }

    return orders.filter((order) => {
      const orderNumber = String(
        order?.order_number || ""
      ).toLowerCase();

      const orderId = String(
        order?.id || ""
      ).toLowerCase();

      const items = Array.isArray(order?.items)
        ? order.items
        : [];

      const productMatches = items.some((item) => {
        const product = item?.product || {};

        const productName = String(
          product?.name || ""
        ).toLowerCase();

        const sku = String(
          product?.sku || ""
        ).toLowerCase();

        return (
          productName.includes(query) ||
          sku.includes(query)
        );
      });

      return (
        orderNumber.includes(query) ||
        orderId.includes(query) ||
        productMatches
      );
    });
  }, [orders, searchTerm]);

  // Open review modal
  const openReviewModal = (order, product) => {
    setReviewOrder(order);
    setReviewProduct(product);
    setReviewRating(5);
    setReviewComment("");
    setReviewError("");
    setReviewSuccess("");
  };

  // Close review modal
  const closeReviewModal = () => {
    if (reviewSubmitting) {
      return;
    }

    setReviewOrder(null);
    setReviewProduct(null);
    setReviewRating(5);
    setReviewComment("");
    setReviewError("");
    setReviewSuccess("");
  };

  // Submit review
  const submitReview = async () => {
    if (!reviewOrder || !reviewProduct) {
      return;
    }

    if (!reviewComment.trim()) {
      setReviewError("Please write your review.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setReviewError(
        "Your session has expired. Please login again."
      );
      return;
    }

    try {
      setReviewSubmitting(true);
      setReviewError("");
      setReviewSuccess("");

      const response = await api.post(
        "/reviews",
        {
          order_id: reviewOrder.id,
          product_id: reviewProduct.id,
          rating: reviewRating,
          comment: reviewComment.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        }
      );

      setReviewSuccess(
        response.data?.message ||
          "Review submitted successfully."
      );

      setTimeout(() => {
        setReviewOrder(null);
        setReviewProduct(null);
        setReviewRating(5);
        setReviewComment("");
        setReviewError("");
        setReviewSuccess("");
      }, 1200);
    } catch (error) {
      console.error("Review submit error:", error);

      const status = error.response?.status;
      const message = error.response?.data?.message;

      if (status === 401) {
        setReviewError(
          message ||
            "You are not authorized to submit this review. Please login again."
        );

        return;
      }

      if (status === 403) {
        setReviewError(
          message ||
            "You are not allowed to review this product."
        );

        return;
      }

      if (status === 422) {
        const validationErrors =
          error.response?.data?.errors;

        if (validationErrors) {
          const firstError = Object.values(
            validationErrors
          )?.[0];

          if (Array.isArray(firstError)) {
            setReviewError(firstError[0]);
          } else {
            setReviewError(
              firstError ||
                "Please check the review information."
            );
          }
        } else {
          setReviewError(
            message ||
              "Please check the review information."
          );
        }

        return;
      }

      setReviewError(
        message ||
          "Unable to submit your review. Please try again."
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="mo-page">
        <Styles />
        <Navbar />

        <div className="mo-loadingwrap">
          <div className="mo-loadinginner">
            <Loader2
              size={34}
              className="mo-spinner"
            />

            <p className="mo-loadingtext">
              Loading your orders...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mo-page">
      <Styles />
      <Navbar />

      <main className="mo-main">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mo-backlink"
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="mo-header">
          <div className="mo-header__iconwrap">
            <ShoppingBag
              size={24}
              className="mo-icon-blue"
            />
          </div>

          <div>
            <h1 className="mo-header__title">
              My Orders
            </h1>

            <p className="mo-header__subtitle">
              View all your orders and their details.
            </p>
          </div>
        </div>

        {error && (
          <div className="mo-errorbox">
            <p>{error}</p>
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="mo-empty">
            <div className="mo-empty__iconwrap">
              <Package
                size={30}
                className="mo-icon-muted"
              />
            </div>

            <h2 className="mo-empty__title">
              No Orders Yet
            </h2>

            <p className="mo-empty__desc">
              You haven't placed any orders yet. Your
              confirmed orders will appear here.
            </p>

            <button
              type="button"
              onClick={() => navigate("/")}
              className="mo-startbtn"
            >
              Start Shopping
            </button>
          </div>
        )}

        {!error && orders.length > 0 && (
          <>
            {/* Full Width Search Bar */}
            <div className="mo-search">
              <Search
                size={19}
                className="mo-search__icon"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                placeholder="Search by order number, product name or SKU..."
                className="mo-search__input"
                aria-label="Search orders"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  className="mo-search__clear"
                  aria-label="Clear search"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {searchTerm.trim() &&
              filteredOrders.length > 0 && (
                <div className="mo-searchresult">
                  Showing{" "}
                  <strong>
                    {filteredOrders.length}
                  </strong>{" "}
                  {filteredOrders.length === 1
                    ? "order"
                    : "orders"}{" "}
                  matching "
                  <strong>{searchTerm}</strong>"
                </div>
              )}

            {searchTerm.trim() &&
              filteredOrders.length === 0 && (
                <div className="mo-noresults">
                  <div className="mo-noresults__iconwrap">
                    <Search
                      size={25}
                      className="mo-icon-muted"
                    />
                  </div>

                  <h2 className="mo-noresults__title">
                    No Orders Found
                  </h2>

                  <p className="mo-noresults__desc">
                    No order, product, or SKU matches
                    your search.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="mo-noresults__btn"
                  >
                    Clear Search
                  </button>
                </div>
              )}

            {filteredOrders.length > 0 && (
              <div className="mo-orderlist">
                {filteredOrders.map((order) => {
                  const originalIndex =
                    orders.findIndex(
                      (item) => item.id === order.id
                    );

                  const paymentMethod =
                    getPaymentMethod(order);

                  const isCod =
                    paymentMethod === "cod";

                  const isOnline =
                    paymentMethod === "online";

                  const isPending =
                    order.order_status === "pending";

                  const isPaymentCompleteValue =
                    isPaymentComplete(order);

                  const isCancelled =
                    order.order_status ===
                    "cancelled";

                  const isRefunded =
                    order.payment_status ===
                    "refunded";

                  const isCompleted =
                    order.order_status ===
                    "completed";

                  /*
                   * Refund eligibility:
                   * Only online paid orders that are still
                   * pending or confirmed can request refund.
                   */
                  const canRequestRefund =
                    isOnline &&
                    isPaymentCompleteValue &&
                    !isCancelled &&
                    !isRefunded &&
                    ["pending", "confirmed"].includes(
                      order.order_status
                    );

                  const displayOrderStatus =
                    isRefunded
                      ? "refunded"
                      : order.order_status;

                  const orderItems = Array.isArray(
                    order.items
                  )
                    ? order.items
                    : [];

                  return (
                    <div
                      key={order.id}
                      className="mo-ordercard"
                    >
                      {/* Order Header */}
                      <div className="mo-orderheader">
                        <div className="mo-orderheader__left">
                          <div
                            className={`mo-ordericon ${getIconTheme(
                              originalIndex
                            )}`}
                          >
                            <ShoppingBag size={20} />
                          </div>

                          <div className="mo-orderidblock">
                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/orders/${order.id}`
                                )
                              }
                              className="mo-orderlink"
                            >
                              Order #
                              {originalIndex + 1}
                            </button>

                            <p className="mo-ordernumber">
                              {order.order_number}
                            </p>
                          </div>
                        </div>

                        <div className="mo-orderheader__date">
                          <CalendarDays
                            size={16}
                            className="mo-icon-muted"
                          />

                          <span>
                            {formatDate(
                              order.created_at
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Order Items */}
                      <div className="mo-items">
                        {orderItems.map(
                          (item, itemIndex) => {
                            const product =
                              item?.product || {};

                            const quantity = Number(
                              item?.quantity || 0
                            );

                            const unitPrice = Number(
                              item?.unit_price || 0
                            );

                            const subtotal = Number(
                              item?.subtotal || 0
                            );

                            const productImage =
                              getProductImage(
                                product?.image
                              );

                            return (
                              <div
                                key={
                                  item?.id ||
                                  `${order.id}-${itemIndex}`
                                }
                                className="mo-item"
                              >
                                <div className="mo-item__main">
                                  {/* Product Image */}
                                  <div className="mo-item__imagewrap">
                                    {productImage ? (
                                      <img
                                        src={
                                          productImage
                                        }
                                        alt={
                                          product.name ||
                                          "Product"
                                        }
                                        className="mo-item__image"
                                        onError={(
                                          event
                                        ) => {
                                          event.currentTarget.style.display =
                                            "none";

                                          event.currentTarget.parentElement.classList.add(
                                            "mo-item__imagewrap--fallback"
                                          );
                                        }}
                                      />
                                    ) : (
                                      <Package
                                        size={26}
                                        className="mo-item__fallbackicon"
                                      />
                                    )}
                                  </div>

                                  {/* Product Information */}
                                  <div className="mo-item__info">
                                    <h3 className="mo-item__name">
                                      {product.name ||
                                        "Product"}
                                    </h3>

                                    <div className="mo-item__meta">
                                      <span>
                                        SKU:{" "}
                                        <strong>
                                          {product.sku ||
                                            "-"}
                                        </strong>
                                      </span>

                                      <span className="mo-item__dot">
                                        ·
                                      </span>

                                      <span>
                                        Quantity:{" "}
                                        <strong>
                                          {quantity}
                                        </strong>
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                {/* Product Pricing */}
                                <div className="mo-item__pricing">
                                  <div className="mo-item__pricebox">
                                    <span className="mo-item__price-label">
                                      Unit Price
                                    </span>

                                    <span className="mo-item__price-value">
                                      ৳
                                      {unitPrice.toLocaleString()}
                                    </span>
                                  </div>

                                  <div className="mo-item__pricebox">
                                    <span className="mo-item__price-label">
                                      Subtotal
                                    </span>

                                    <span className="mo-item__subtotal">
                                      ৳
                                      {subtotal.toLocaleString()}
                                    </span>
                                  </div>
                                </div>

                                {/* Product Review */}
                                {isCompleted &&
                                  product.id && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        openReviewModal(
                                          order,
                                          product
                                        )
                                      }
                                      className="mo-item__review"
                                    >
                                      <Star size={14} />
                                      Review
                                    </button>
                                  )}
                              </div>
                            );
                          }
                        )}
                      </div>

                      {/* Order Footer */}
                      <div className="mo-orderfooter">
                        {/* Status */}
                        <div className="mo-orderfooter__status">
                          <div className="mo-inforow">
                            <CreditCard
                              size={17}
                              className="mo-icon-muted"
                            />

                            <span className="mo-inforow__label">
                              Payment
                            </span>

                            <span
                              className={`mo-badge ${getPaymentStatusStyle(
                                order
                              )}`}
                            >
                              {getPaymentStatusLabel(
                                order
                              )}
                            </span>
                          </div>

                          <div className="mo-inforow">
                            <Package
                              size={17}
                              className="mo-icon-muted"
                            />

                            <span className="mo-inforow__label">
                              Status
                            </span>

                            <span
                              className={`mo-badge ${getOrderStatusStyle(
                                displayOrderStatus
                              )}`}
                            >
                              {getOrderStatusLabel(
                                displayOrderStatus
                              )}
                            </span>
                          </div>
                        </div>

                        {/* Total + Actions */}
                        <div className="mo-orderfooter__right">
                          <div className="mo-ordertotal">
                            <span className="mo-ordertotal__label">
                              Total Amount
                            </span>

                            <span className="mo-ordertotal__value">
                              ৳
                              {Number(
                                order.total_amount ||
                                  0
                              ).toLocaleString()}
                            </span>
                          </div>

                          <div className="mo-actions">
                            {isCod &&
                              isPending &&
                              !isCancelled &&
                              !isRefunded && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    navigate(
                                      `/orders/${order.id}/cancel`
                                    )
                                  }
                                  className="mo-btn mo-btn--cancel"
                                >
                                  <XCircle
                                    size={16}
                                  />
                                  Cancel Order
                                </button>
                              )}

                            {canRequestRefund && (
                              <button
                                type="button"
                                onClick={() =>
                                  navigate(
                                    `/orders/${order.id}/refund`
                                  )
                                }
                                className="mo-btn mo-btn--refund"
                              >
                                <RotateCcw
                                  size={16}
                                />
                                Request Refund
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/orders/${order.id}`
                                )
                              }
                              className="mo-btn mo-btn--view"
                            >
                              View Details
                              <ChevronRight
                                size={16}
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {!error && orders.length > 0 && (
          <div className="mo-footnote">
            <ShieldCheck
              size={15}
              className="mo-icon-muted"
            />

            If you have any questions about your order,
            please contact our support team.
          </div>
        )}
      </main>

      {/* Review Modal */}
      {reviewOrder && reviewProduct && (
        <div
          className="review-overlay"
          onClick={closeReviewModal}
        >
          <div
            className="review-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <div className="review-modal__header">
              <div>
                <h2 className="review-modal__title">
                  Give Review
                </h2>

                <p className="review-modal__subtitle">
                  Share your experience with this
                  product.
                </p>
              </div>

              <button
                type="button"
                onClick={closeReviewModal}
                className="review-modal__close"
                disabled={reviewSubmitting}
              >
                <X size={20} />
              </button>
            </div>

            <div className="review-product">
              {reviewProduct.image && (
                <img
                  src={getProductImage(
                    reviewProduct.image
                  )}
                  alt={
                    reviewProduct.name ||
                    "Product"
                  }
                  className="review-product__image"
                />
              )}

              <div className="review-product__info">
                <h3>
                  {reviewProduct.name ||
                    "Product"}
                </h3>

                <p>
                  SKU: {reviewProduct.sku || "-"}
                </p>

                <p>
                  Order:{" "}
                  {reviewOrder.order_number}
                </p>
              </div>
            </div>

            <div className="review-rating">
              <p className="review-label">
                Your Rating
              </p>

              <div className="review-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() =>
                      setReviewRating(star)
                    }
                    className="review-star"
                    disabled={reviewSubmitting}
                  >
                    <Star
                      size={30}
                      fill={
                        star <= reviewRating
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>
                ))}
              </div>

              <p className="review-rating-text">
                {reviewRating} out of 5
              </p>
            </div>

            <div className="review-field">
              <label htmlFor="review-comment">
                Your Review
              </label>

              <textarea
                id="review-comment"
                value={reviewComment}
                onChange={(event) =>
                  setReviewComment(
                    event.target.value
                  )
                }
                placeholder="Write your experience..."
                maxLength={1000}
                rows={5}
                disabled={reviewSubmitting}
              />

              <div className="review-character-count">
                {reviewComment.length}/1000
              </div>
            </div>

            {reviewError && (
              <div className="review-error">
                {reviewError}
              </div>
            )}

            {reviewSuccess && (
              <div className="review-success">
                {reviewSuccess}
              </div>
            )}

            <div className="review-modal__actions">
              <button
                type="button"
                onClick={closeReviewModal}
                className="review-cancel-btn"
                disabled={reviewSubmitting}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={submitReview}
                className="review-submit-btn"
                disabled={reviewSubmitting}
              >
                {reviewSubmitting ? (
                  <>
                    <Loader2
                      size={16}
                      className="review-submit-spinner"
                    />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Star size={16} />
                    Submit Review
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Styles() {
  return (
    <style>{`
      * {
        box-sizing: border-box;
      }

      .mo-page {
        min-height: 100vh;
        background: #f8fafc;
        font-family:
          -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          Roboto,
          Helvetica,
          Arial,
          sans-serif;
        color: #0f172a;
      }

      .mo-icon-blue {
        color: #2563eb;
      }

      .mo-icon-muted {
        color: #94a3b8;
      }

      .mo-loadingwrap {
        min-height: calc(100vh - 84px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .mo-loadinginner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
      }

      .mo-spinner {
        color: #2563eb;
        animation: mo-spin 1s linear infinite;
      }

      @keyframes mo-spin {
        to {
          transform: rotate(360deg);
        }
      }

      .mo-loadingtext {
        font-size: 14px;
        font-weight: 500;
        color: #64748b;
      }

      .mo-main {
        max-width: 1400px;
        margin: 0 auto;
        padding: 24px 16px 48px;
      }

      @media (min-width: 640px) {
        .mo-main {
          padding: 28px 24px 56px;
        }
      }

      @media (min-width: 1024px) {
        .mo-main {
          padding: 28px 32px 64px;
        }
      }

      .mo-backlink {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border: none;
        background: transparent;
        padding: 0;
        margin-bottom: 20px;
        font-size: 14px;
        font-weight: 700;
        color: #2563eb;
        transition: color 0.15s ease;
      }

      .mo-backlink:hover {
        color: #1d4ed8;
      }

      .mo-header {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 24px;
      }

      .mo-header__iconwrap {
        flex: none;
        width: 48px;
        height: 48px;
        border-radius: 16px;
        background: #eff6ff;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .mo-header__title {
        margin: 0;
        font-size: 26px;
        font-weight: 800;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .mo-header__title {
          font-size: 30px;
        }
      }

      .mo-header__subtitle {
        margin: 4px 0 0;
        font-size: 14px;
        color: #64748b;
      }

      /* Search */

      .mo-search {
        position: relative;
        width: 100%;
        margin-bottom: 12px;
      }

      .mo-search__icon {
        position: absolute;
        left: 18px;
        top: 50%;
        transform: translateY(-50%);
        color: #94a3b8;
        pointer-events: none;
      }

      .mo-search__input {
        width: 100%;
        height: 52px;
        border: 1px solid #dbe3ed;
        border-radius: 14px;
        outline: none;
        background: #fff;
        padding: 0 52px 0 48px;
        font-family: inherit;
        font-size: 14px;
        color: #0f172a;
        box-shadow:
          0 1px 2px rgba(15, 23, 42, 0.04);
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }

      .mo-search__input::placeholder {
        color: #94a3b8;
      }

      .mo-search__input:focus {
        border-color: #60a5fa;
        box-shadow:
          0 0 0 3px rgba(37, 99, 235, 0.08);
      }

      .mo-search__clear {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 9px;
        background: #f1f5f9;
        color: #64748b;
        cursor: pointer;
        transition: all 0.15s ease;
      }

      .mo-search__clear:hover {
        background: #e2e8f0;
        color: #0f172a;
      }

      .mo-searchresult {
        margin: 0 0 16px;
        padding-left: 4px;
        font-size: 12px;
        color: #64748b;
      }

      .mo-searchresult strong {
        color: #334155;
      }

      .mo-noresults {
        margin-top: 8px;
        border: 1px solid #e2e8f0;
        border-radius: 20px;
        background: #fff;
        padding: 56px 20px;
        text-align: center;
        box-shadow:
          0 1px 2px rgba(0, 0, 0, 0.05);
      }

      .mo-noresults__iconwrap {
        width: 58px;
        height: 58px;
        margin: 0 auto;
        border-radius: 999px;
        background: #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .mo-noresults__title {
        margin: 18px 0 0;
        font-size: 19px;
        font-weight: 800;
        color: #0f172a;
      }

      .mo-noresults__desc {
        margin: 7px auto 0;
        max-width: 420px;
        font-size: 13px;
        line-height: 1.6;
        color: #64748b;
      }

      .mo-noresults__btn {
        margin-top: 20px;
        border: none;
        border-radius: 10px;
        background: #2563eb;
        color: #fff;
        padding: 10px 18px;
        font-family: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        transition: background-color 0.15s ease;
      }

      .mo-noresults__btn:hover {
        background: #1d4ed8;
      }

      /* Error */

      .mo-errorbox {
        margin-bottom: 24px;
        border-radius: 16px;
        border: 1px solid #fecaca;
        background: #fef2f2;
        padding: 16px;
      }

      .mo-errorbox p {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        color: #b91c1c;
      }

      /* Empty */

      .mo-empty {
        border-radius: 26px;
        border: 1px solid #e2e8f0;
        background: #fff;
        padding: 64px 20px;
        text-align: center;
        box-shadow:
          0 1px 2px rgba(0, 0, 0, 0.05);
      }

      .mo-empty__iconwrap {
        margin: 0 auto;
        width: 64px;
        height: 64px;
        border-radius: 999px;
        background: #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .mo-empty__title {
        margin: 20px 0 0;
        font-size: 20px;
        font-weight: 800;
        color: #0f172a;
      }

      .mo-empty__desc {
        margin: 8px auto 0;
        max-width: 420px;
        font-size: 14px;
        line-height: 1.6;
        color: #64748b;
      }

      .mo-startbtn {
        margin-top: 24px;
        cursor: pointer;
        border: none;
        border-radius: 12px;
        background: #2563eb;
        padding: 12px 24px;
        font-size: 14px;
        font-weight: 700;
        color: #fff;
        transition: background-color 0.15s ease;
      }

      .mo-startbtn:hover {
        background: #1d4ed8;
      }

      /* Orders */

      .mo-orderlist {
        display: flex;
        flex-direction: column;
        gap: 20px;
        margin-top: 8px;
      }

      .mo-ordercard {
        overflow: hidden;
        border-radius: 20px;
        border: 1px solid #e2e8f0;
        background: #fff;
        box-shadow:
          0 1px 2px rgba(0, 0, 0, 0.05);
        padding: 20px;
      }

      @media (min-width: 640px) {
        .mo-ordercard {
          padding: 24px;
        }
      }

      /* Order Header */

      .mo-orderheader {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding-bottom: 18px;
        border-bottom: 1px solid #f1f5f9;
      }

      .mo-orderheader__left {
        display: flex;
        align-items: center;
        gap: 14px;
        min-width: 0;
      }

      .mo-ordericon {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .mo-icon--blue {
        background: #eff6ff;
        color: #2563eb;
      }

      .mo-icon--green {
        background: #f0fdf4;
        color: #16a34a;
      }

      .mo-icon--amber {
        background: #fffbeb;
        color: #d97706;
      }

      .mo-orderidblock {
        min-width: 0;
      }

      .mo-orderlink {
        display: block;
        cursor: pointer;
        border: none;
        background: transparent;
        padding: 0;
        font-size: 15px;
        font-weight: 800;
        color: #2563eb;
        text-align: left;
      }

      .mo-orderlink:hover {
        text-decoration: underline;
      }

      .mo-ordernumber {
        margin: 2px 0 0;
        font-size: 13px;
        font-weight: 700;
        color: #0f172a;
      }

      .mo-orderheader__date {
        display: flex;
        align-items: center;
        gap: 7px;
        flex: none;
        font-size: 13px;
        font-weight: 700;
        color: #334155;
      }

      /* Product List */

      .mo-items {
        display: flex;
        flex-direction: column;
      }

      .mo-item {
        display: grid;
        grid-template-columns: minmax(280px, 1fr) auto auto;
        align-items: center;
        gap: 24px;
        padding: 18px 0;
        border-bottom: 1px solid #f1f5f9;
      }

      .mo-item:last-child {
        border-bottom: none;
      }

      .mo-item__main {
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 14px;
      }

      .mo-item__imagewrap {
        width: 72px;
        height: 72px;
        flex: none;
        overflow: hidden;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        background: #f8fafc;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .mo-item__imagewrap--fallback {
        background: #f1f5f9;
      }

      .mo-item__image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }

      .mo-item__fallbackicon {
        color: #94a3b8;
      }

      .mo-item__info {
        min-width: 0;
      }

      .mo-item__name {
        margin: 0;
        font-size: 15px;
        line-height: 1.4;
        font-weight: 800;
        color: #1e293b;
      }

      .mo-item__meta {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 5px;
        margin: 7px 0 0;
        font-size: 12px;
        color: #64748b;
      }

      .mo-item__meta strong {
        color: #334155;
      }

      .mo-item__dot {
        color: #cbd5e1;
      }

      /* Product Pricing */

      .mo-item__pricing {
        display: flex;
        align-items: center;
        gap: 34px;
        flex: none;
      }

      .mo-item__pricebox {
        min-width: 90px;
      }

      .mo-item__price-label {
        display: block;
        font-size: 12px;
        color: #94a3b8;
      }

      .mo-item__price-value {
        display: block;
        margin-top: 5px;
        font-size: 14px;
        font-weight: 700;
        color: #334155;
      }

      .mo-item__subtotal {
        display: block;
        margin-top: 5px;
        font-size: 14px;
        font-weight: 800;
        color: #2563eb;
      }

      .mo-item__review {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        flex: none;
        cursor: pointer;
        border: 1px solid #fde68a;
        border-radius: 9px;
        background: #fffbeb;
        padding: 8px 11px;
        color: #d97706;
        font-size: 11px;
        font-weight: 700;
        transition: all 0.15s ease;
      }

      .mo-item__review:hover {
        background: #fef3c7;
        border-color: #fbbf24;
      }

      /* Order Footer */

      .mo-orderfooter {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 24px;
        padding-top: 18px;
        border-top: 1px solid #f1f5f9;
      }

      .mo-orderfooter__status {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 18px;
      }

      .mo-inforow {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .mo-inforow__label {
        font-size: 12px;
        color: #94a3b8;
        min-width: 52px;
      }

      .mo-badge {
        display: inline-flex;
        align-items: center;
        border-radius: 999px;
        border: 1px solid;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
      }

      .mo-badge--blue {
        border-color: #bfdbfe;
        background: #eff6ff;
        color: #1d4ed8;
      }

      .mo-badge--indigo {
        border-color: #c7d2fe;
        background: #eef2ff;
        color: #4338ca;
      }

      .mo-badge--purple {
        border-color: #e9d5ff;
        background: #faf5ff;
        color: #7e22ce;
      }

      .mo-badge--green {
        border-color: #bbf7d0;
        background: #f0fdf4;
        color: #15803d;
      }

      .mo-badge--red {
        border-color: #fecaca;
        background: #fef2f2;
        color: #b91c1c;
      }

      .mo-badge--amber {
        border-color: #fde68a;
        background: #fffbeb;
        color: #b45309;
      }

      .mo-orderfooter__right {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 24px;
      }

      .mo-ordertotal {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        flex: none;
      }

      .mo-ordertotal__label {
        font-size: 12px;
        color: #94a3b8;
      }

      .mo-ordertotal__value {
        margin-top: 3px;
        font-size: 19px;
        font-weight: 800;
        color: #0f172a;
      }

      .mo-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 10px;
      }

      .mo-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        border-radius: 12px;
        padding: 10px 16px;
        font-size: 13px;
        font-weight: 700;
        white-space: nowrap;
        transition: all 0.15s ease;
      }

      .mo-btn--cancel {
        border: 1px solid #fecaca;
        background: #fef2f2;
        color: #dc2626;
      }

      .mo-btn--cancel:hover {
        border-color: #fca5a5;
        background: #fee2e2;
      }

      .mo-btn--refund {
        border: 1px solid #fed7aa;
        background: #fff7ed;
        color: #ea580c;
      }

      .mo-btn--refund:hover {
        border-color: #fdba74;
        background: #ffedd5;
      }

      .mo-btn--view {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #334155;
      }

      .mo-btn--view:hover {
        border-color: #93c5fd;
        background: #eff6ff;
        color: #2563eb;
      }

      .mo-footnote {
        margin-top: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 16px;
        background: #eef2ff;
        padding: 16px 20px;
        text-align: center;
        font-size: 13px;
        color: #475569;
      }

      /* Review Modal */

      .review-overlay {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(15, 23, 42, 0.6);
        backdrop-filter: blur(4px);
      }

      .review-modal {
        width: 100%;
        max-width: 560px;
        max-height: calc(100vh - 40px);
        overflow-y: auto;
        border-radius: 22px;
        background: #fff;
        box-shadow:
          0 25px 60px rgba(15, 23, 42, 0.25);
        padding: 24px;
      }

      .review-modal__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 20px;
      }

      .review-modal__title {
        margin: 0;
        font-size: 22px;
        font-weight: 800;
        color: #0f172a;
      }

      .review-modal__subtitle {
        margin: 5px 0 0;
        font-size: 13px;
        color: #64748b;
      }

      .review-modal__close {
        flex: none;
        width: 36px;
        height: 36px;
        border: none;
        border-radius: 10px;
        background: #f1f5f9;
        color: #64748b;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .review-modal__close:hover {
        background: #e2e8f0;
        color: #0f172a;
      }

      .review-product {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-top: 24px;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 12px;
        background: #f8fafc;
      }

      .review-product__image {
        width: 70px;
        height: 70px;
        flex: none;
        object-fit: cover;
        border-radius: 10px;
        border: 1px solid #e2e8f0;
        background: #fff;
      }

      .review-product__info {
        min-width: 0;
      }

      .review-product__info h3 {
        margin: 0;
        font-size: 15px;
        font-weight: 800;
        color: #1e293b;
      }

      .review-product__info p {
        margin: 4px 0 0;
        font-size: 12px;
        color: #64748b;
      }

      .review-rating {
        margin-top: 24px;
        text-align: center;
      }

      .review-label {
        margin: 0;
        font-size: 13px;
        font-weight: 700;
        color: #334155;
      }

      .review-stars {
        display: flex;
        justify-content: center;
        gap: 4px;
        margin-top: 10px;
      }

      .review-star {
        border: none;
        background: transparent;
        padding: 3px;
        cursor: pointer;
        color: #f59e0b;
        transition: transform 0.15s ease;
      }

      .review-star:hover {
        transform: scale(1.1);
      }

      .review-rating-text {
        margin: 5px 0 0;
        font-size: 12px;
        font-weight: 600;
        color: #64748b;
      }

      .review-field {
        position: relative;
        margin-top: 22px;
      }

      .review-field label {
        display: block;
        margin-bottom: 8px;
        font-size: 13px;
        font-weight: 700;
        color: #334155;
      }

      .review-field textarea {
        width: 100%;
        resize: vertical;
        min-height: 120px;
        border: 1px solid #cbd5e1;
        border-radius: 12px;
        outline: none;
        padding: 12px 14px;
        font-family: inherit;
        font-size: 14px;
        line-height: 1.6;
        color: #0f172a;
        background: #fff;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }

      .review-field textarea:focus {
        border-color: #60a5fa;
        box-shadow:
          0 0 0 3px rgba(37, 99, 235, 0.1);
      }

      .review-character-count {
        margin-top: 5px;
        text-align: right;
        font-size: 11px;
        color: #94a3b8;
      }

      .review-error {
        margin-top: 16px;
        border: 1px solid #fecaca;
        border-radius: 10px;
        background: #fef2f2;
        padding: 10px 12px;
        font-size: 13px;
        font-weight: 600;
        color: #b91c1c;
      }

      .review-success {
        margin-top: 16px;
        border: 1px solid #bbf7d0;
        border-radius: 10px;
        background: #f0fdf4;
        padding: 10px 12px;
        font-size: 13px;
        font-weight: 600;
        color: #15803d;
      }

      .review-modal__actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 22px;
      }

      .review-cancel-btn,
      .review-submit-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        min-height: 42px;
        border-radius: 11px;
        padding: 0 18px;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
      }

      .review-cancel-btn {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #475569;
      }

      .review-cancel-btn:hover {
        background: #f8fafc;
      }

      .review-submit-btn {
        border: 1px solid #2563eb;
        background: #2563eb;
        color: #fff;
      }

      .review-submit-btn:hover {
        background: #1d4ed8;
      }

      .review-submit-btn:disabled,
      .review-cancel-btn:disabled,
      .review-modal__close:disabled,
      .review-star:disabled {
        cursor: not-allowed;
        opacity: 0.6;
      }

      .review-submit-spinner {
        animation: mo-spin 1s linear infinite;
      }

      /* Tablet */

      @media (max-width: 1100px) {
        .mo-item {
          grid-template-columns: minmax(260px, 1fr) auto;
        }

        .mo-item__review {
          grid-column: 2;
          justify-self: end;
        }

        .mo-orderfooter {
          align-items: flex-start;
          flex-direction: column;
        }

        .mo-orderfooter__right {
          width: 100%;
          justify-content: space-between;
        }
      }

      /* Mobile */

      @media (max-width: 700px) {
        .mo-orderheader {
          align-items: flex-start;
          flex-direction: column;
        }

        .mo-orderheader__date {
          margin-left: 54px;
        }

        .mo-item {
          display: flex;
          align-items: flex-start;
          flex-direction: column;
          gap: 14px;
        }

        .mo-item__main {
          width: 100%;
        }

        .mo-item__pricing {
          width: 100%;
          justify-content: space-between;
          gap: 20px;
          padding-left: 86px;
        }

        .mo-item__review {
          margin-left: 86px;
        }

        .mo-orderfooter__status {
          width: 100%;
          gap: 12px;
        }

        .mo-orderfooter__right {
          width: 100%;
          align-items: flex-start;
          flex-direction: column;
          gap: 16px;
        }

        .mo-ordertotal {
          align-items: flex-start;
        }

        .mo-actions {
          width: 100%;
          justify-content: flex-start;
        }
      }

      @media (max-width: 560px) {
        .mo-main {
          padding-left: 12px;
          padding-right: 12px;
        }

        .mo-ordercard {
          padding: 16px;
          border-radius: 16px;
        }

        .mo-header {
          gap: 12px;
        }

        .mo-header__iconwrap {
          width: 42px;
          height: 42px;
          border-radius: 13px;
        }

        .mo-header__title {
          font-size: 23px;
        }

        .mo-header__subtitle {
          font-size: 12px;
        }

        .mo-search__input {
          height: 48px;
          font-size: 13px;
        }

        .mo-item__pricing {
          padding-left: 0;
          gap: 18px;
        }

        .mo-item__review {
          margin-left: 0;
        }

        .mo-orderfooter__status {
          flex-direction: column;
          align-items: flex-start;
        }

        .mo-actions {
          flex-direction: column;
        }

        .mo-btn {
          width: 100%;
          justify-content: center;
        }

        .review-modal {
          padding: 20px;
          border-radius: 18px;
        }

        .review-modal__actions {
          flex-direction: column-reverse;
        }

        .review-cancel-btn,
        .review-submit-btn {
          width: 100%;
        }
      }
    `}</style>
  );
}