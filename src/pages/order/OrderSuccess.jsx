import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  CheckCircle2,
  Home,
  PackageCheck,
  CreditCard,
  Wallet,
  ArrowRight,
  Printer,
  User,
  Phone,
  MapPin,
  Truck,
  ClipboardList,
} from "lucide-react";

export default function OrderSuccess() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);
  const [payment, setPayment] = useState(null);
  const [order, setOrder] = useState(null);

  // =====================================================
  // LOAD ORDER INFORMATION
  // =====================================================

  useEffect(() => {
    const storedCheckout = localStorage.getItem("molla_checkout");
    const storedPayment = localStorage.getItem("molla_payment");
    const storedOrder = localStorage.getItem("molla_order");

    if (!storedCheckout || !storedPayment) {
      navigate("/cart");
      return;
    }

    try {
      const parsedCheckout = JSON.parse(storedCheckout);
      const parsedPayment = JSON.parse(storedPayment);

      let parsedOrder = null;

      if (storedOrder) {
        parsedOrder = JSON.parse(storedOrder);
      }

      if (!parsedOrder || !parsedOrder.id) {
        console.error("Real backend order was not found:", parsedOrder);
        navigate("/my-orders");
        return;
      }

      setCheckout(parsedCheckout);
      setPayment(parsedPayment);
      setOrder(parsedOrder);

      const updatedPayment = {
        ...parsedPayment,
        orderId: parsedOrder.id,
        orderNumber: parsedOrder.order_number || null,
        invoiceNumber:
          parsedPayment.invoiceNumber ||
          `INV-${parsedOrder.order_number || parsedOrder.id}`,
        orderDate:
          parsedPayment.orderDate ||
          parsedOrder.created_at ||
          new Date().toISOString(),
      };

      localStorage.setItem("molla_payment", JSON.stringify(updatedPayment));

      localStorage.removeItem("molla_cart");
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.error("Failed to load order information:", error);
      navigate("/my-orders");
    }
  }, [navigate]);

  // =====================================================
  // LOADING
  // =====================================================

  if (!checkout || !payment || !order) {
    return (
      <div className="os-loading">
        <p>Loading order...</p>
        <Styles />
      </div>
    );
  }

  const isPaid = order.payment_status === "paid" || payment.status === "PAID";
  const orderId = order.id;
  const orderNumber = order.order_number || `#${order.id}`;
  const totalAmount = Number(order.total_amount || checkout.total || 0);

  const handleViewOrder = () => {
    if (!orderId) return;
    navigate(`/orders/${orderId}`);
  };

  const InfoRow = ({ icon: Icon, label, value, last = false }) => (
    <div className={`os-inforow${last ? " os-inforow--last" : ""}`}>
      <div className="os-inforow__icon">
        <Icon size={16} />
      </div>
      <div className="os-inforow__text">
        <p className="os-inforow__label">{label}</p>
        <p className="os-inforow__value">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="os-page">
      <Styles />

      {/* HEADER */}
      <header className="os-header">
        <div className="os-header__inner">
          <div className="os-header__brand">
            <div className="os-header__iconwrap">
              <PackageCheck size={22} className="os-icon-emerald" />
            </div>
            <div>
              <h1 className="os-header__title">Order Confirmation</h1>
              <p className="os-header__subtitle">
                Your order has been successfully placed.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="os-main">
        {/* SUCCESS BANNER */}
        <section className="os-banner">
          <span className="os-confetti os-confetti--1" />
          <span className="os-confetti os-confetti--2" />
          <span className="os-confetti os-confetti--3" />
          <span className="os-confetti os-confetti--4" />
          <span className="os-confetti os-confetti--5" />

          <div className="os-banner__inner">
            <div className="os-banner__iconouter">
              <div className="os-banner__iconinner">
                <CheckCircle2 size={30} strokeWidth={2.4} color="#fff" />
              </div>
            </div>

            <div className="os-banner__text">
              <h2 className="os-banner__title">Order Confirmed!</h2>
              <p className="os-banner__desc">
                Thank you for your order. Your order has been successfully
                confirmed.
              </p>

              <div className="os-ordernum">
                <span className="os-ordernum__label">Order Number:</span>
                <span className="os-ordernum__value">{orderNumber}</span>
              </div>
            </div>
          </div>
        </section>

        {/* INFO GRID */}
        <div className="os-grid">
          {/* DELIVERY */}
          <section className="os-card">
            <div className="os-card__head">
              <div className="os-card__iconwrap os-card__iconwrap--emerald">
                <Truck size={19} className="os-icon-emerald" />
              </div>
              <div>
                <h3 className="os-card__title">Delivery Information</h3>
                <p className="os-card__subtitle">Your delivery details</p>
              </div>
            </div>

            <div className="os-card__body">
              <InfoRow
                icon={User}
                label="Customer Name"
                value={checkout.customer?.name || "-"}
              />
              <InfoRow
                icon={Phone}
                label="Phone Number"
                value={checkout.customer?.phone || "-"}
              />
             <InfoRow
  icon={MapPin}
  label="Delivery Address"
  value={[
    checkout.customer?.district,
    checkout.customer?.address,
  ]
    .filter(Boolean)
    .join(", ") || "-"}
  last
/>
            </div>
          </section>

          {/* PAYMENT */}
          <section className="os-card">
            <div className="os-card__head">
              <div
                className={`os-card__iconwrap ${
                  isPaid ? "os-card__iconwrap--blue" : "os-card__iconwrap--amber"
                }`}
              >
                {isPaid ? (
                  <CreditCard size={19} className="os-icon-blue" />
                ) : (
                  <Wallet size={19} className="os-icon-amber" />
                )}
              </div>
              <div>
                <h3 className="os-card__title">Payment Information</h3>
                <p className="os-card__subtitle">
                  Payment details for this order
                </p>
              </div>
            </div>

            <div className="os-card__body">
              <div className="os-paymethod">
                <div>
                  <p className="os-inforow__label">Payment Method</p>
                  <p className="os-paymethod__value">
                    {isPaid ? "Online Payment" : "Cash on Delivery"}
                  </p>
                </div>
                <div
                  className={`os-paymethod__iconwrap ${
                    isPaid ? "os-card__iconwrap--blue" : "os-card__iconwrap--amber"
                  }`}
                >
                  {isPaid ? (
                    <CreditCard size={16} className="os-icon-blue" />
                  ) : (
                    <Wallet size={16} className="os-icon-amber" />
                  )}
                </div>
              </div>

              <div className="os-paystatus">
                <div>
                  <p className="os-inforow__label">Payment Status</p>
                  <span
                    className={`os-badge ${
                      isPaid ? "os-badge--emerald" : "os-badge--amber"
                    }`}
                  >
                    {isPaid ? "PAID" : "UNPAID"}
                  </span>
                </div>

                <div
                  className={`os-paystatus__right ${
                    isPaid ? "os-text-emerald" : "os-text-amber"
                  }`}
                >
                  <span>
                    {isPaid ? "Payment Successful" : "Payment Due on Delivery"}
                  </span>
                  {isPaid && (
                    <span className="os-checkring">
                      <CheckCircle2 size={12} className="os-icon-emerald" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ORDER SUMMARY */}
        <section className="os-card os-summary">
          <div className="os-card__head">
            <div className="os-card__iconwrap os-card__iconwrap--blue">
              <ClipboardList size={19} className="os-icon-blue" />
            </div>
            <div>
              <h3 className="os-card__title">Order Summary</h3>
              <p className="os-card__subtitle">
                Payment and delivery breakdown
              </p>
            </div>
          </div>

          <div className="os-summary__rows">
            <div className="os-summary__row">
              <span className="os-summary__label">Subtotal</span>
              <span className="os-summary__value">
                ৳{Number(checkout.subtotal || 0).toLocaleString()}
              </span>
            </div>

            <div className="os-summary__row">
              <span className="os-summary__label">Delivery</span>
              <span className="os-summary__value">
                ৳{Number(checkout.deliveryFee || 0).toLocaleString()}
              </span>
            </div>

            <div className="os-summary__row">
              <span className="os-summary__label">Installation</span>
              <span className="os-summary__value os-text-emerald">Free</span>
            </div>

            <div className="os-summary__total">
              <span className="os-summary__totallabel">Total</span>
              <span className="os-summary__totalvalue">
                ৳{totalAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </section>

        {/* ACTIONS */}
        <div className="os-actions">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="os-btn os-btn--ghost"
          >
            <Home size={18} />
            Continue Shopping
          </button>

          <button
            type="button"
            onClick={handleViewOrder}
            className="os-btn os-btn--primary"
          >
            View Order
            <ArrowRight size={18} />
          </button>

          <span className="os-divider" />

          <button
            type="button"
            onClick={() => navigate("/invoice")}
            className="os-btn os-btn--soft"
          >
            <Printer size={18} />
            Print Invoice
          </button>
        </div>
      </main>
    </div>
  );
}

// =====================================================
// RAW CSS (styled via a plain <style> tag)
// =====================================================

function Styles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      .os-page {
        min-height: 100vh;
        background: #f8fafc;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        color: #0f172a;
      }

      .os-loading {
        min-height: 100vh;
        background: #f8fafc;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 16px;
      }
      .os-loading p { font-size: 14px; color: #64748b; }

      /* HEADER */
      .os-header {
        border-bottom: 1px solid #e2e8f0;
        background: #fff;
      }
      .os-header__inner {
        max-width: 1280px;
        margin: 0 auto;
        padding: 16px 16px;
      }
      @media (min-width: 640px) {
        .os-header__inner { padding: 16px 24px; }
      }
      @media (min-width: 1024px) {
        .os-header__inner { padding: 16px 32px; }
      }
      .os-header__brand {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .os-header__iconwrap {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        background: #ecfdf5;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      @media (min-width: 640px) {
        .os-header__iconwrap { width: 44px; height: 44px; }
      }
      .os-header__title {
        margin: 0;
        font-size: 20px;
        font-weight: 800;
        color: #0f172a;
      }
      @media (min-width: 640px) {
        .os-header__title { font-size: 24px; }
      }
      .os-header__subtitle {
        display: none;
        margin: 2px 0 0;
        font-size: 12px;
        color: #64748b;
      }
      @media (min-width: 640px) {
        .os-header__subtitle { display: block; }
      }

      .os-icon-emerald { color: #059669; }
      .os-icon-blue { color: #2563eb; }
      .os-icon-amber { color: #d97706; }
      .os-text-emerald { color: #059669; }
      .os-text-amber { color: #d97706; }

      /* MAIN */
      .os-main {
        max-width: 960px;
        margin: 0 auto;
        padding: 24px 16px;
      }
      @media (min-width: 640px) {
        .os-main { padding: 32px 24px; }
      }
      @media (min-width: 1024px) {
        .os-main { padding: 40px 32px; }
      }

      /* BANNER */
      .os-banner {
        position: relative;
        overflow: hidden;
        border-radius: 24px;
        border: 1px solid #d1fae5;
        background: linear-gradient(to bottom right, #ecfdf5, #ecfdf5, #ffffff);
        padding: 24px;
      }
      @media (min-width: 640px) {
        .os-banner { padding: 32px; }
      }
      @media (min-width: 1024px) {
        .os-banner { padding: 40px; }
      }

      .os-confetti {
        position: absolute;
        pointer-events: none;
        display: none;
        border-radius: 2px;
      }
      @media (min-width: 640px) {
        .os-confetti { display: block; }
      }
      .os-confetti--1 { left: 8%; top: 18%; width: 8px; height: 8px; background: #fcd34d; transform: rotate(45deg); }
      .os-confetti--2 { left: 24%; top: 10%; width: 6px; height: 6px; background: #6ee7b7; transform: rotate(12deg); }
      .os-confetti--3 { left: 6%; top: 55%; width: 8px; height: 8px; background: #7dd3fc; transform: rotate(12deg); }
      .os-confetti--4 { left: 26%; top: 70%; width: 6px; height: 6px; background: #6ee7b7; transform: rotate(45deg); }
      .os-confetti--5 { left: 10%; top: 85%; width: 6px; height: 6px; background: #fcd34d; transform: rotate(45deg); }

      .os-banner__inner {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
        text-align: center;
      }
      @media (min-width: 640px) {
        .os-banner__inner {
          flex-direction: row;
          text-align: left;
        }
      }

      .os-banner__iconouter {
        flex: none;
        width: 80px;
        height: 80px;
        border-radius: 999px;
        background: #d1fae5;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      @media (min-width: 640px) {
        .os-banner__iconouter { width: 96px; height: 96px; }
      }
      .os-banner__iconinner {
        width: 56px;
        height: 56px;
        border-radius: 999px;
        background: #059669;
        box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      @media (min-width: 640px) {
        .os-banner__iconinner { width: 64px; height: 64px; }
      }

      .os-banner__text { min-width: 0; }
      .os-banner__title {
        margin: 0;
        font-size: 28px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #0f172a;
      }
      @media (min-width: 640px) {
        .os-banner__title { font-size: 32px; }
      }
      @media (min-width: 1024px) {
        .os-banner__title { font-size: 36px; }
      }
      .os-banner__desc {
        margin: 8px auto 0;
        max-width: 560px;
        font-size: 14px;
        line-height: 1.5;
        color: #64748b;
      }
      @media (min-width: 640px) {
        .os-banner__desc { margin-left: 0; font-size: 16px; }
      }

      .os-ordernum {
        margin-top: 16px;
        display: inline-flex;
        max-width: 100%;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 999px;
        background: #fff;
        padding: 8px 16px;
        box-shadow: 0 1px 2px rgba(0,0,0,0.06);
      }
      @media (min-width: 640px) {
        .os-ordernum { justify-content: flex-start; }
      }
      .os-ordernum__label {
        font-size: 12px;
        font-weight: 500;
        color: #64748b;
      }
      .os-ordernum__value {
        word-break: break-all;
        font-size: 14px;
        font-weight: 800;
        color: #059669;
      }

      /* GRID */
      .os-grid {
        margin-top: 20px;
        display: grid;
        grid-template-columns: 1fr;
        gap: 20px;
      }
      @media (min-width: 768px) {
        .os-grid {
          margin-top: 24px;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
      }

      /* CARD */
      .os-card {
        border-radius: 16px;
        border: 1px solid #e2e8f0;
        background: #fff;
        padding: 20px;
        box-shadow: 0 1px 2px rgba(0,0,0,0.04);
      }
      @media (min-width: 640px) {
        .os-card { border-radius: 24px; padding: 24px; }
      }

      .os-card__head {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .os-card__iconwrap {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .os-card__iconwrap--emerald { background: #ecfdf5; }
      .os-card__iconwrap--blue { background: #eff6ff; }
      .os-card__iconwrap--amber { background: #fffbeb; }

      .os-card__title {
        margin: 0;
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
      }
      @media (min-width: 640px) {
        .os-card__title { font-size: 18px; }
      }
      .os-card__subtitle {
        margin: 2px 0 0;
        font-size: 12px;
        color: #94a3b8;
      }

      .os-card__body { margin-top: 8px; }

      /* INFO ROW */
      .os-inforow {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 16px 0;
        border-bottom: 1px solid #f1f5f9;
      }
      .os-inforow--last { border-bottom: none; }
      .os-inforow__icon {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 999px;
        background: #ecfdf5;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #059669;
      }
      .os-inforow__text { min-width: 0; }
      .os-inforow__label {
        margin: 0;
        font-size: 12px;
        color: #94a3b8;
      }
      .os-inforow__value {
        margin: 2px 0 0;
        font-size: 14px;
        font-weight: 700;
        color: #1e293b;
      }

      /* PAYMENT METHOD */
      .os-paymethod {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 16px 0;
        border-bottom: 1px solid #f1f5f9;
      }
      .os-paymethod__value {
        margin: 2px 0 0;
        font-size: 14px;
        font-weight: 700;
        color: #1e293b;
      }
      .os-paymethod__iconwrap {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .os-paystatus {
        display: flex;
        flex-direction: column;
        gap: 12px;
        padding: 16px 0;
      }
      @media (min-width: 640px) {
        .os-paystatus {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }
      .os-badge {
        margin-top: 4px;
        display: inline-block;
        border-radius: 999px;
        padding: 4px 12px;
        font-size: 12px;
        font-weight: 800;
      }
      .os-badge--emerald { background: #ecfdf5; color: #059669; }
      .os-badge--amber { background: #fffbeb; color: #d97706; }

      .os-paystatus__right {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        font-weight: 700;
      }
      .os-checkring {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 20px;
        height: 20px;
        border-radius: 999px;
        border: 2px solid #10b981;
        flex: none;
      }

      /* SUMMARY */
      .os-summary { margin-top: 20px; }
      @media (min-width: 640px) {
        .os-summary { margin-top: 24px; }
      }
      .os-summary__rows { margin-top: 24px; }
      .os-summary__row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        font-size: 14px;
        padding: 8px 0;
      }
      .os-summary__label { color: #64748b; }
      .os-summary__value { font-weight: 600; color: #1e293b; }

      .os-summary__total {
        margin-top: 12px;
        padding-top: 20px;
        border-top: 1px solid #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .os-summary__totallabel {
        font-size: 16px;
        font-weight: 700;
        color: #0f172a;
      }
      @media (min-width: 640px) {
        .os-summary__totallabel { font-size: 18px; }
      }
      .os-summary__totalvalue {
        font-size: 20px;
        font-weight: 800;
        color: #2563eb;
      }
      @media (min-width: 640px) {
        .os-summary__totalvalue { font-size: 24px; }
      }

      /* ACTIONS */
      .os-actions {
        margin-top: 24px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: center;
        gap: 12px;
      }
      @media (min-width: 640px) {
        .os-actions {
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
        }
      }

      .os-btn {
        display: inline-flex;
        min-height: 52px;
        cursor: pointer;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 999px;
        padding: 12px 24px;
        font-size: 14px;
        font-weight: 700;
        border: none;
        transition: background-color .15s ease, border-color .15s ease;
      }

      .os-btn--ghost {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #334155;
      }
      .os-btn--ghost:hover {
        border-color: #cbd5e1;
        background: #f8fafc;
      }

      .os-btn--primary {
        background: #2563eb;
        color: #fff;
        padding: 12px 32px;
        box-shadow: 0 10px 15px -3px rgba(59,130,246,0.2);
      }
      .os-btn--primary:hover { background: #1d4ed8; }

      .os-btn--soft {
        border: 1px solid #dbeafe;
        background: #eff6ff;
        color: #1d4ed8;
      }
      .os-btn--soft:hover { background: #dbeafe; }

      .os-divider {
        display: none;
        width: 1px;
        height: 24px;
        background: #e2e8f0;
      }
      @media (min-width: 640px) {
        .os-divider { display: block; }
      }
    `}</style>
  );
}