import { useEffect, useState } from "react";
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
} from "lucide-react";

import Navbar from "../../components/navbar/Navbar";
import api from "../../services/api";

export default function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH MY ORDERS
  // =====================================================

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

        setOrders(response.data.orders || []);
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

        setError(error.response?.data?.message || "Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  // =====================================================
  // DATE FORMAT
  // =====================================================

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // =====================================================
  // GET PAYMENT METHOD
  // =====================================================

  const getPaymentMethod = (order) => {
    if (!order?.notes) {
      return null;
    }

    try {
      const notes = typeof order.notes === "string" ? JSON.parse(order.notes) : order.notes;

      return notes?.payment_method || null;
    } catch (error) {
      console.error("Payment method parse error:", error);

      return null;
    }
  };

  // =====================================================
  // ORDER STATUS STYLE
  // =====================================================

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
      default:
        return "mo-badge--amber";
    }
  };

  // =====================================================
  // ORDER STATUS LABEL
  // =====================================================

  const getOrderStatusLabel = (status) => {
    if (!status) {
      return "Pending";
    }

    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  // =====================================================
  // PAYMENT STATUS STYLE
  // =====================================================

  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "paid":
        return "mo-badge--green";
      case "failed":
        return "mo-badge--red";
      case "refunded":
        return "mo-badge--purple";
      default:
        return "mo-badge--amber";
    }
  };

  // =====================================================
  // PAYMENT STATUS LABEL
  // =====================================================

  const getPaymentStatusLabel = (status) => {
    switch (status) {
      case "paid":
        return "Paid";
      case "failed":
        return "Failed";
      case "refunded":
        return "Refunded";
      default:
        return "Unpaid";
    }
  };

  // =====================================================
  // ORDER ICON COLOR (cycles like the reference design)
  // =====================================================

  const getIconTheme = (index) => {
    const themes = ["mo-icon--blue", "mo-icon--blue", "mo-icon--green", "mo-icon--amber"];
    return themes[index % themes.length];
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="mo-page">
        <Styles />
        <Navbar />
        <div className="mo-loadingwrap">
          <div className="mo-loadinginner">
            <Loader2 size={34} className="mo-spinner" />
            <p className="mo-loadingtext">Loading your orders...</p>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="mo-page">
      <Styles />
      <Navbar />

      <main className="mo-main">
        {/* BACK */}
        <button type="button" onClick={() => navigate("/")} className="mo-backlink">
          <ArrowLeft size={17} />
          Back to Home
        </button>

        {/* PAGE HEADER */}
        <div className="mo-header">
          <div className="mo-header__iconwrap">
            <ShoppingBag size={24} className="mo-icon-blue" />
          </div>
          <div>
            <h1 className="mo-header__title">My Orders</h1>
            <p className="mo-header__subtitle">
              View all your orders and their details.
            </p>
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="mo-errorbox">
            <p>{error}</p>
          </div>
        )}

        {/* NO ORDERS */}
        {!error && orders.length === 0 && (
          <div className="mo-empty">
            <div className="mo-empty__iconwrap">
              <Package size={30} className="mo-icon-muted" />
            </div>
            <h2 className="mo-empty__title">No Orders Yet</h2>
            <p className="mo-empty__desc">
              You haven't placed any orders yet. Your confirmed orders will
              appear here.
            </p>
            <button type="button" onClick={() => navigate("/")} className="mo-startbtn">
              Start Shopping
            </button>
          </div>
        )}

        {/* ORDER LIST */}
        <div className="mo-orderlist">
          {orders.map((order, index) => {
            const paymentMethod = getPaymentMethod(order);

            const isCod = paymentMethod === "cod";
            const isOnline = paymentMethod === "online";
            const isPending = order.order_status === "pending";
            const isPaid = order.payment_status === "paid";
            const isCancelled = order.order_status === "cancelled";
            const isRefunded = order.payment_status === "refunded";

            const firstItem = order.items?.[0];
            const firstProduct = firstItem?.product || {};
            const productImage = firstProduct.image
              ? `http://127.0.0.1:8003/uploads/products/${firstProduct.image}`
              : null;

            const firstQuantity = Number(firstItem?.quantity || 0);
            const firstUnitPrice = Number(firstItem?.unit_price || 0);
            const firstSubtotal = Number(firstItem?.subtotal || 0);

            return (
              <div key={order.id} className="mo-ordercard">
                <div className="mo-ordercard__row">
                  {/* LEFT: ICON + ORDER NUMBER + PRODUCT */}
                  <div className="mo-ordercard__left">
                    <div className={`mo-ordericon ${getIconTheme(index)}`}>
                      <ShoppingBag size={20} />
                    </div>

                    <div className="mo-orderidblock">
                      <button
                        type="button"
                        onClick={() => navigate(`/orders/${order.id}`)}
                        className="mo-orderlink"
                      >
                        Order #{index + 1}
                      </button>
                      <p className="mo-ordernumber">{order.order_number}</p>
                    </div>

                    {productImage && (
                      <div className="mo-productimg">
                        <img
                          src={productImage}
                          alt={firstProduct.name || "Product"}
                          className="mo-productimg__img"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    )}

                    {firstItem && (
                      <div className="mo-productinfo">
                        <h3 className="mo-productinfo__name">
                          {firstProduct.name || "Product"}
                        </h3>
                        <p className="mo-productinfo__meta">
                          SKU: {firstProduct.sku || "-"} &middot; Quantity:{" "}
                          <strong>{firstQuantity}</strong>
                        </p>
                        <p className="mo-productinfo__totallabel">Total Amount</p>
                        <p className="mo-productinfo__total">
                          ৳{Number(order.total_amount || 0).toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* MIDDLE: ORDER INFO */}
                  <div className="mo-ordercard__mid">
                    <div className="mo-inforow">
                      <CalendarDays size={17} className="mo-icon-muted" />
                      <span className="mo-inforow__label">Order Date</span>
                      <span className="mo-inforow__value">
                        {formatDate(order.created_at)}
                      </span>
                    </div>

                    <div className="mo-inforow">
                      <CreditCard size={17} className="mo-icon-muted" />
                      <span className="mo-inforow__label">Payment</span>
                      <span
                        className={`mo-badge ${getPaymentStatusStyle(
                          order.payment_status
                        )}`}
                      >
                        {getPaymentStatusLabel(order.payment_status)}
                      </span>
                    </div>

                    <div className="mo-inforow">
                      <Package size={17} className="mo-icon-muted" />
                      <span className="mo-inforow__label">Status</span>
                      <span
                        className={`mo-badge ${getOrderStatusStyle(
                          order.order_status
                        )}`}
                      >
                        {getOrderStatusLabel(order.order_status)}
                      </span>
                    </div>
                  </div>

                  {/* RIGHT: PRICE + ACTIONS */}
                  <div className="mo-ordercard__right">
                    {firstItem && (
                      <div className="mo-pricecols">
                        <div>
                          <p className="mo-pricecols__label">Unit Price</p>
                          <p className="mo-pricecols__value">
                            ৳{firstUnitPrice.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="mo-pricecols__label">Subtotal</p>
                          <p className="mo-pricecols__subtotal">
                            ৳{firstSubtotal.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="mo-actions">
                      {isCod && isPending && !isCancelled && !isRefunded && (
                        <button
                          type="button"
                          onClick={() => navigate(`/orders/${order.id}/cancel`)}
                          className="mo-btn mo-btn--cancel"
                        >
                          <XCircle size={16} />
                          Cancel Order
                        </button>
                      )}

                      {isOnline && isPaid && !isCancelled && !isRefunded && (
                        <button
                          type="button"
                          onClick={() => navigate(`/orders/${order.id}/refund`)}
                          className="mo-btn mo-btn--refund"
                        >
                          <RotateCcw size={16} />
                          Request Refund
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => navigate(`/orders/${order.id}`)}
                        className="mo-btn mo-btn--view"
                      >
                        View Details
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* REMAINING ITEMS (if more than one) */}
                {order.items && order.items.length > 1 && (
                  <div className="mo-moreitems">
                    {order.items.slice(1).map((item) => {
                      const product = item.product || {};
                      const quantity = Number(item.quantity || 0);
                      const unitPrice = Number(item.unit_price || 0);
                      const subtotal = Number(item.subtotal || 0);

                      return (
                        <div key={item.id} className="mo-moreitem">
                          <div className="mo-moreitem__info">
                            <h4 className="mo-moreitem__name">
                              {product.name || "Product"}
                            </h4>
                            <p className="mo-moreitem__meta">
                              SKU: <strong>{product.sku || "-"}</strong> &middot;
                              Quantity: <strong>{quantity}</strong>
                            </p>
                          </div>
                          <div className="mo-moreitem__prices">
                            <span>৳{unitPrice.toLocaleString()}</span>
                            <span className="mo-text-blue">
                              ৳{subtotal.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!error && orders.length > 0 && (
          <div className="mo-footnote">
            <ShieldCheck size={15} className="mo-icon-muted" />
            If you have any questions about your order, please contact our
            support team.
          </div>
        )}
      </main>
    </div>
  );
}

// =====================================================
// RAW CSS
// =====================================================

function Styles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      .mo-page {
        min-height: 100vh;
        background: #f8fafc;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        color: #0f172a;
      }

      .mo-icon-blue { color: #2563eb; }
      .mo-icon-muted { color: #94a3b8; }
      .mo-text-blue { color: #2563eb; font-weight: 700; }

      /* LOADING */
      .mo-loadingwrap {
        min-height: calc(100vh - 84px);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .mo-loadinginner { display: flex; flex-direction: column; align-items: center; gap: 12px; }
      .mo-spinner { color: #2563eb; animation: mo-spin 1s linear infinite; }
      @keyframes mo-spin { to { transform: rotate(360deg); } }
      .mo-loadingtext { font-size: 14px; font-weight: 500; color: #64748b; }

      /* MAIN */
      .mo-main {
        max-width: 1400px;
        margin: 0 auto;
        padding: 24px 16px 48px;
      }
      @media (min-width: 640px) { .mo-main { padding: 28px 24px 56px; } }
      @media (min-width: 1024px) { .mo-main { padding: 28px 32px 64px; } }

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
      .mo-backlink:hover { color: #1d4ed8; }

      .mo-header {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 24px;
      }
      .mo-header__iconwrap {
        flex: none;
        width: 48px; height: 48px;
        border-radius: 16px;
        background: #eff6ff;
        display: flex; align-items: center; justify-content: center;
      }
      .mo-header__title { margin: 0; font-size: 26px; font-weight: 800; color: #0f172a; }
      @media (min-width: 640px) { .mo-header__title { font-size: 30px; } }
      .mo-header__subtitle { margin: 4px 0 0; font-size: 14px; color: #64748b; }

      /* ERROR */
      .mo-errorbox {
        margin-bottom: 24px;
        border-radius: 16px;
        border: 1px solid #fecaca;
        background: #fef2f2;
        padding: 16px;
      }
      .mo-errorbox p { margin: 0; font-size: 14px; font-weight: 600; color: #b91c1c; }

      /* EMPTY */
      .mo-empty {
        border-radius: 26px;
        border: 1px solid #e2e8f0;
        background: #fff;
        padding: 64px 20px;
        text-align: center;
        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
      }
      .mo-empty__iconwrap {
        margin: 0 auto;
        width: 64px; height: 64px;
        border-radius: 999px;
        background: #f1f5f9;
        display: flex; align-items: center; justify-content: center;
      }
      .mo-empty__title { margin: 20px 0 0; font-size: 20px; font-weight: 800; color: #0f172a; }
      .mo-empty__desc { margin: 8px auto 0; max-width: 420px; font-size: 14px; line-height: 1.6; color: #64748b; }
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
      .mo-startbtn:hover { background: #1d4ed8; }

      /* ORDER LIST */
      .mo-orderlist { display: flex; flex-direction: column; gap: 20px; margin-top: 8px; }

      .mo-ordercard {
        overflow: hidden;
        border-radius: 20px;
        border: 1px solid #e2e8f0;
        background: #fff;
        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        padding: 20px;
      }
      @media (min-width: 640px) { .mo-ordercard { padding: 24px; } }

      .mo-ordercard__row {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }
      @media (min-width: 1024px) {
        .mo-ordercard__row {
          flex-direction: row;
          align-items: flex-start;
        }
      }

      /* LEFT */
      .mo-ordercard__left {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        flex: 1;
        min-width: 0;
      }
      .mo-ordericon {
        flex: none;
        width: 40px; height: 40px;
        border-radius: 12px;
        display: flex; align-items: center; justify-content: center;
      }
      .mo-icon--blue { background: #eff6ff; color: #2563eb; }
      .mo-icon--green { background: #f0fdf4; color: #16a34a; }
      .mo-icon--amber { background: #fffbeb; color: #d97706; }

      .mo-orderidblock { flex: none; min-width: 130px; }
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
      .mo-orderlink:hover { text-decoration: underline; }
      .mo-ordernumber { margin: 2px 0 0; font-size: 13px; font-weight: 700; color: #0f172a; }

      .mo-productimg {
        flex: none;
        width: 64px; height: 64px;
        overflow: hidden;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        background: #f1f5f9;
      }
      .mo-productimg__img { width: 100%; height: 100%; object-fit: cover; }

      .mo-productinfo { min-width: 0; }
      .mo-productinfo__name {
        margin: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 220px;
        font-size: 15px;
        font-weight: 800;
        color: #1e293b;
      }
      .mo-productinfo__meta { margin: 6px 0 0; font-size: 12px; color: #64748b; }
      .mo-productinfo__meta strong { color: #334155; }
      .mo-productinfo__totallabel { margin: 10px 0 0; font-size: 12px; color: #94a3b8; }
      .mo-productinfo__total { margin: 2px 0 0; font-size: 18px; font-weight: 800; color: #0f172a; }

      /* MIDDLE */
      .mo-ordercard__mid {
        display: flex;
        flex-direction: column;
        gap: 12px;
        flex: none;
        min-width: 220px;
      }
      @media (min-width: 1024px) {
        .mo-ordercard__mid {
          border-left: 1px solid #f1f5f9;
          border-right: 1px solid #f1f5f9;
          padding: 0 24px;
        }
      }

      .mo-inforow { display: flex; align-items: center; gap: 8px; }
      .mo-inforow__label { font-size: 12px; color: #94a3b8; min-width: 72px; }
      .mo-inforow__value { font-size: 13px; font-weight: 700; color: #1e293b; }

      .mo-badge {
        display: inline-flex;
        align-items: center;
        border-radius: 999px;
        border: 1px solid;
        padding: 3px 10px;
        font-size: 11px;
        font-weight: 700;
      }
      .mo-badge--blue { border-color: #bfdbfe; background: #eff6ff; color: #1d4ed8; }
      .mo-badge--indigo { border-color: #c7d2fe; background: #eef2ff; color: #4338ca; }
      .mo-badge--purple { border-color: #e9d5ff; background: #faf5ff; color: #7e22ce; }
      .mo-badge--green { border-color: #bbf7d0; background: #f0fdf4; color: #15803d; }
      .mo-badge--red { border-color: #fecaca; background: #fef2f2; color: #b91c1c; }
      .mo-badge--amber { border-color: #fde68a; background: #fffbeb; color: #b45309; }

      /* RIGHT */
      .mo-ordercard__right {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
        flex: none;
      }
      @media (min-width: 1024px) {
        .mo-ordercard__right { align-items: flex-end; margin-left: auto; }
      }

      .mo-pricecols { display: flex; gap: 32px; }
      .mo-pricecols__label { margin: 0; font-size: 12px; color: #94a3b8; }
      .mo-pricecols__value { margin: 4px 0 0; font-weight: 700; color: #334155; }
      .mo-pricecols__subtotal { margin: 4px 0 0; font-weight: 800; color: #2563eb; }

      .mo-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      @media (min-width: 1024px) { .mo-actions { justify-content: flex-end; } }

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
      .mo-btn--cancel:hover { border-color: #fca5a5; background: #fee2e2; }
      .mo-btn--refund {
        border: 1px solid #fed7aa;
        background: #fff7ed;
        color: #ea580c;
      }
      .mo-btn--refund:hover { border-color: #fdba74; background: #ffedd5; }
      .mo-btn--view {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #334155;
      }
      .mo-btn--view:hover { border-color: #93c5fd; background: #eff6ff; color: #2563eb; }

      /* MORE ITEMS */
      .mo-moreitems {
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid #f1f5f9;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .mo-moreitem {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        border-radius: 14px;
        background: #f8fafc;
        padding: 12px 16px;
      }
      .mo-moreitem__info { min-width: 0; }
      .mo-moreitem__name { margin: 0; font-size: 13px; font-weight: 700; color: #1e293b; }
      .mo-moreitem__meta { margin: 4px 0 0; font-size: 11px; color: #64748b; }
      .mo-moreitem__meta strong { color: #334155; }
      .mo-moreitem__prices {
        flex: none;
        display: flex;
        gap: 16px;
        font-size: 13px;
        font-weight: 600;
        color: #334155;
      }

      /* FOOTNOTE */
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
    `}</style>
  );
}