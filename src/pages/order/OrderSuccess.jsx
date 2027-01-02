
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
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";

export default function OrderSuccess() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);
  const [payment, setPayment] = useState(null);
  const [order, setOrder] = useState(null);

  // LOAD ORDER INFORMATION
  useEffect(() => {
    const storedCheckout = localStorage.getItem("nexora_checkout");
    const storedPayment = localStorage.getItem("nexora_payment");
    const storedOrder = localStorage.getItem("nexora_order");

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

      localStorage.setItem(
        "nexora_payment",
        JSON.stringify(updatedPayment)
      );

      localStorage.removeItem("nexora_cart");
      window.dispatchEvent(new Event("cartUpdated"));
    } catch (error) {
      console.error("Failed to load order information:", error);
      navigate("/my-orders");
    }
  }, [navigate]);

  // LOADING
  if (!checkout || !payment || !order) {
    return (
      <div className="os-loading">
        <div className="os-loader"></div>
        <p>Loading your order...</p>
        <Styles />
      </div>
    );
  }

  const isPaid =
    order.payment_status === "paid" || payment.status === "PAID";

  const orderId = order.id;
  const orderNumber = order.order_number || `#${order.id}`;
  const totalAmount = Number(
    order.total_amount || checkout.total || 0
  );

  const handleViewOrder = () => {
    if (!orderId) return;
    navigate(`/orders/${orderId}`);
  };

  const InfoRow = ({ icon: Icon, label, value, last = false }) => (
    <div className={`os-inforow ${last ? "os-inforow--last" : ""}`}>
      <div className="os-inforow__icon">
        <Icon size={17} />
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
          <div className="os-brand">
            <div className="os-brand__logo">
              <ShoppingBag size={23} />
            </div>

            <div>
              <h1 className="os-brand__name">NEXORA</h1>
              <p className="os-brand__tagline">
                Technology for everyone
              </p>
            </div>
          </div>

          <div className="os-header__right">
            <ShieldCheck size={17} />
            <span>Secure Checkout</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="os-main">

        {/* SUCCESS HERO */}
        <section className="os-hero">

          <div className="os-hero__content">
            <div className="os-success-label">
              <span className="os-success-dot"></span>
              ORDER SUCCESSFUL
            </div>

            <div className="os-hero__icon">
              <CheckCircle2 size={35} strokeWidth={2.2} />
            </div>

            <h2 className="os-hero__title">
              Order Confirmed!
            </h2>

            <p className="os-hero__desc">
              Thank you for shopping with Nexora. Your order has
              been successfully placed. We are getting everything
              ready for you.
            </p>

            <div className="os-order-number">
              <span>ORDER NUMBER</span>
              <strong>{orderNumber}</strong>
            </div>
          </div>

          {/* SIDE IMAGE */}
          <div className="os-hero__visual">
            <div className="os-image-glow"></div>

            {/* ORDER PRODUCT IMAGE */}
<div className="os-hero__visual">
  {(() => {
    const orderItems =
      checkout.items ||
      order.items ||
      [];

    const firstProduct = orderItems[0];

    const productImage = firstProduct?.image
      ? firstProduct.image.startsWith("http")
        ? firstProduct.image
        : `http://127.0.0.1:8003/uploads/products/${firstProduct.image}`
      : null;

    return (
      <>
        {productImage ? (
          <img
            src={productImage}
            alt={firstProduct?.name || "Ordered Product"}
            className="os-hero__image"
          />
        ) : (
          <div className="os-product-fallback">
            <ShoppingBag size={55} />
            <span>Product Image</span>
          </div>
        )}

        {firstProduct && (
          <div className="os-image-badge">
            <div className="os-image-badge__icon">
              <PackageCheck size={20} />
            </div>

            <div>
              <strong>
                {firstProduct.name || firstProduct.title || "Your Product"}
              </strong>
              <span>
                Quantity: {firstProduct.quantity || 1}
              </span>
            </div>
          </div>
        )}
      </>
    );
  })()}
</div>

            

            <div className="os-image-decoration os-image-decoration--one"></div>
            <div className="os-image-decoration os-image-decoration--two"></div>
          </div>

        </section>

        {/* DELIVERY AND PAYMENT GRID */}
        <div className="os-grid">

          {/* DELIVERY INFORMATION */}
          <section className="os-card">

            <div className="os-card__head">
              <div className="os-card__icon os-card__icon--blue">
                <Truck size={21} />
              </div>

              <div>
                <h3>Delivery Information</h3>
                <p>Your shipping details</p>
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

            <div className="os-delivery-note">
              <Truck size={17} />
              <span>Your order is being prepared for delivery.</span>
            </div>

          </section>

          {/* PAYMENT INFORMATION */}
          <section className="os-card">

            <div className="os-card__head">
              <div className="os-card__icon os-card__icon--purple">
                {isPaid ? (
                  <CreditCard size={21} />
                ) : (
                  <Wallet size={21} />
                )}
              </div>

              <div>
                <h3>Payment Information</h3>
                <p>Payment details for this order</p>
              </div>
            </div>

            <div className="os-payment-box">

              <div className="os-payment-method">
                <div>
                  <span className="os-small-label">
                    PAYMENT METHOD
                  </span>

                  <h4>
                    {isPaid ? "Online Payment" : "Cash on Delivery"}
                  </h4>
                </div>

                <div className="os-payment-method__icon">
                  {isPaid ? (
                    <CreditCard size={21} />
                  ) : (
                    <Wallet size={21} />
                  )}
                </div>
              </div>

              <div className="os-payment-status">

                <div>
                  <span className="os-small-label">
                    PAYMENT STATUS
                  </span>

                  <div
                    className={`os-status-badge ${
                      isPaid
                        ? "os-status-badge--paid"
                        : "os-status-badge--unpaid"
                    }`}
                  >
                    <span></span>
                    {isPaid ? "PAID" : "UNPAID"}
                  </div>
                </div>

                <div
                  className={`os-payment-message ${
                    isPaid
                      ? "os-payment-message--paid"
                      : "os-payment-message--unpaid"
                  }`}
                >
                  {isPaid ? (
                    <>
                      <CheckCircle2 size={16} />
                      Payment Successful
                    </>
                  ) : (
                    <>
                      <Wallet size={16} />
                      Pay on Delivery
                    </>
                  )}
                </div>

              </div>
            </div>

            <div className="os-payment-note">
              <ShieldCheck size={17} />
              <span>
                Your transaction information is securely recorded.
              </span>
            </div>

          </section>
        </div>

        {/* ORDER SUMMARY */}
        <section className="os-card os-summary">

          <div className="os-card__head">
            <div className="os-card__icon os-card__icon--blue">
              <ClipboardList size={21} />
            </div>

            <div>
              <h3>Order Summary</h3>
              <p>Review your order payment breakdown</p>
            </div>
          </div>

          <div className="os-summary__content">

            <div className="os-summary__row">
              <span>Subtotal</span>
              <strong>
                ৳{Number(checkout.subtotal || 0).toLocaleString()}
              </strong>
            </div>
            
            <div className="os-summary__row">
  <span>VAT ({checkout.vatRate ?? 5}%)</span>
  <strong>
    ৳{Number(checkout.vatAmount ?? 0).toLocaleString()}
  </strong>
</div>

            <div className="os-summary__row">
              <span>Delivery Charge</span>
              <strong>
                ৳{Number(checkout.deliveryFee || 0).toLocaleString()}
              </strong>
            </div>


            <div className="os-summary__total">
              <div>
                <span>Total Amount</span>
                <small>Including delivery charges</small>
              </div>

              <strong>
                ৳{totalAmount.toLocaleString()}
              </strong>
            </div>

          </div>
        </section>

        {/* ACTION BUTTONS */}
        <div className="os-actions">

          <button
            type="button"
            onClick={() => navigate("/")}
            className="os-btn os-btn--secondary"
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

         

        </div>

        {/* FOOTER MESSAGE */}
        <div className="os-footer-message">
          <CheckCircle2 size={17} />
          <span>
            Thank you for being a part of Nexora. Happy Shopping!
          </span>
        </div>

      </main>
    </div>
  );
}


// =====================================================
// STYLES
// =====================================================

function Styles() {
  return (
    <style>{`

      * {
        box-sizing: border-box;
      }

      .os-page {
        min-height: 100vh;
        background: #f5f7fb;
        color: #172554;
        font-family: Inter, -apple-system, BlinkMacSystemFont,
          "Segoe UI", sans-serif;
        padding-bottom: 50px;
      }

      /* HEADER */

      .os-header {
        background: #ffffff;
        border-bottom: 1px solid #e7ebf3;
      }

      .os-product-fallback {
        width: 100%;
        max-width: 370px;
        height: 240px;
        border-radius: 20px;
        background: #ffffff;
        color: #2563eb;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        font-weight: 700;
      }

      .os-header__inner {
        max-width: 1200px;
        margin: auto;
        min-height: 76px;
        padding: 12px 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }

      .os-brand {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .os-brand__logo {
        width: 46px;
        height: 46px;
        border-radius: 14px;
        background: #0f2348;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .os-brand__name {
        margin: 0;
        font-size: 21px;
        font-weight: 900;
        letter-spacing: 1.5px;
        color: #10244a;
      }

      .os-brand__tagline {
        margin: 2px 0 0;
        font-size: 11px;
        color: #8490a6;
      }

      .os-header__right {
        display: flex;
        align-items: center;
        gap: 7px;
        color: #52627e;
        font-size: 13px;
        font-weight: 600;
      }

      .os-header__right svg {
        color: #2563eb;
      }

      /* MAIN */

      .os-main {
        max-width: 1100px;
        margin: auto;
        padding: 32px 24px;
      }

      /* HERO */

      .os-hero {
        position: relative;
        overflow: hidden;
        min-height: 330px;
        display: grid;
        grid-template-columns: 1.1fr 0.9fr;
        align-items: center;
        background: linear-gradient(
          120deg,
          #0b1d3a 0%,
          #102b56 55%,
          #173c72 100%
        );
        border-radius: 24px;
        padding: 35px 40px;
        box-shadow: 0 18px 45px rgba(15, 35, 72, 0.13);
      }

      .os-hero__content {
        position: relative;
        z-index: 3;
        max-width: 550px;
      }

      .os-success-label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: #b8d4ff;
        background: rgba(255,255,255,0.09);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 30px;
        padding: 8px 13px;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1.2px;
      }

      .os-success-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #34d399;
        box-shadow: 0 0 10px #34d399;
      }

      .os-hero__icon {
        width: 58px;
        height: 58px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-top: 22px;
        border-radius: 18px;
        color: #ffffff;
        background: #10b981;
        box-shadow: 0 10px 25px rgba(16,185,129,.25);
      }

      .os-hero__title {
        margin: 17px 0 0;
        color: #ffffff;
        font-size: 36px;
        font-weight: 850;
        letter-spacing: -1.2px;
      }

      .os-hero__desc {
        max-width: 440px;
        margin: 10px 0 0;
        color: #c5d3e8;
        font-size: 14px;
        line-height: 1.8;
      }

      .os-order-number {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 20px;
        padding: 11px 16px;
        border-radius: 10px;
        background: rgba(255,255,255,.1);
        border: 1px solid rgba(255,255,255,.15);
      }

      .os-order-number span {
        font-size: 10px;
        color: #b9c9e1;
        font-weight: 700;
        letter-spacing: .8px;
      }

      .os-order-number strong {
        font-size: 14px;
        color: #ffffff;
        word-break: break-word;
      }

      /* HERO SIDE IMAGE */

      .os-hero__visual {
        position: relative;
        min-width: 0;
        height: 270px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .os-image-glow {
        position: absolute;
        width: 270px;
        height: 270px;
        border-radius: 50%;
        background: rgba(96,165,250,.2);
        filter: blur(25px);
      }

      .os-hero__image {
        position: relative;
        z-index: 1;
        width: 100%;
        max-width: 370px;
        height: 240px;
        object-fit: cover;
        border-radius: 20px;
        border: 5px solid rgba(255,255,255,.18);
        box-shadow: 0 20px 45px rgba(0,0,0,.25);
      }

      .os-image-badge {
        position: absolute;
        z-index: 2;
        bottom: 2px;
        left: 0;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 11px 14px;
        background: #ffffff;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0,0,0,.2);
      }

      .os-image-badge__icon {
        width: 36px;
        height: 36px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #2563eb;
        background: #eff6ff;
        border-radius: 10px;
      }

      .os-image-badge strong {
        display: block;
        font-size: 12px;
        color: #10244a;
      }

      .os-image-badge span {
        display: block;
        margin-top: 3px;
        font-size: 10px;
        color: #8490a6;
      }

      .os-image-decoration {
        position: absolute;
        z-index: 0;
        border: 1px solid rgba(255,255,255,.16);
        border-radius: 50%;
      }

      .os-image-decoration--one {
        width: 280px;
        height: 280px;
        right: -60px;
        top: -60px;
      }

      .os-image-decoration--two {
        width: 180px;
        height: 180px;
        right: -25px;
        bottom: -60px;
      }

      /* INFORMATION GRID */

      .os-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 22px;
        margin-top: 25px;
      }

      /* CARD */

      .os-card {
        background: #ffffff;
        border: 1px solid #e7ebf3;
        border-radius: 18px;
        padding: 24px;
        box-shadow: 0 5px 20px rgba(15,35,72,.035);
      }

      .os-card__head {
        display: flex;
        align-items: center;
        gap: 13px;
        padding-bottom: 18px;
        border-bottom: 1px solid #edf0f5;
      }

      .os-card__icon {
        width: 45px;
        height: 45px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 13px;
      }

      .os-card__icon--blue {
        color: #2563eb;
        background: #eff6ff;
      }

      .os-card__icon--purple {
        color: #6755c7;
        background: #f2efff;
      }

      .os-card__head h3 {
        margin: 0;
        font-size: 16px;
        font-weight: 800;
        color: #14264a;
      }

      .os-card__head p {
        margin: 5px 0 0;
        color: #8994a8;
        font-size: 12px;
      }

      .os-card__body {
        padding-top: 5px;
      }

      /* INFO ROW */

      .os-inforow {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 15px 0;
        border-bottom: 1px solid #f0f2f6;
      }

      .os-inforow--last {
        border-bottom: none;
      }

      .os-inforow__icon {
        width: 35px;
        height: 35px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        color: #315b9d;
        background: #f0f5fc;
      }

      .os-inforow__text {
        min-width: 0;
      }

      .os-inforow__label {
        margin: 0;
        color: #8a95a8;
        font-size: 11px;
        font-weight: 600;
      }

      .os-inforow__value {
        margin: 5px 0 0;
        color: #233451;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.5;
        overflow-wrap: anywhere;
      }

      /* DELIVERY NOTE */

      .os-delivery-note,
      .os-payment-note {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 12px;
        border-radius: 10px;
        background: #f0f6ff;
        color: #315b9d;
        font-size: 11px;
        line-height: 1.5;
        margin-top: 12px;
      }

      .os-delivery-note svg,
      .os-payment-note svg {
        flex: none;
      }

      /* PAYMENT */

      .os-payment-box {
        padding-top: 8px;
      }

      .os-payment-method {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        padding: 16px 0;
        border-bottom: 1px solid #f0f2f6;
      }

      .os-small-label {
        color: #8994a8;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: .6px;
      }

      .os-payment-method h4 {
        margin: 7px 0 0;
        font-size: 14px;
        color: #233451;
      }

      .os-payment-method__icon {
        width: 42px;
        height: 42px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 12px;
        color: #315b9d;
        background: #eff6ff;
      }

      .os-payment-status {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 15px;
        padding: 17px 0 8px;
      }

      .os-status-badge {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        margin-top: 8px;
        padding: 6px 11px;
        border-radius: 30px;
        font-size: 10px;
        font-weight: 900;
      }

      .os-status-badge span {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: currentColor;
      }

      .os-status-badge--paid {
        color: #059669;
        background: #ecfdf5;
      }

      .os-status-badge--unpaid {
        color: #d97706;
        background: #fffbeb;
      }

      .os-payment-message {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 11px;
        font-weight: 700;
      }

      .os-payment-message--paid {
        color: #059669;
      }

      .os-payment-message--unpaid {
        color: #d97706;
      }

      /* SUMMARY */

      .os-summary {
        margin-top: 23px;
      }

      .os-summary__content {
        max-width: 650px;
        margin-left: auto;
        padding-top: 16px;
      }

      .os-summary__row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 15px;
        padding: 12px 0;
        font-size: 13px;
      }

      .os-summary__row span {
        color: #7d899d;
      }

      .os-summary__row strong {
        color: #263955;
        font-weight: 700;
      }

      .os-free {
        color: #059669 !important;
      }

      .os-summary__total {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        margin-top: 12px;
        padding: 19px 20px;
        border-radius: 12px;
        background: #f0f5fc;
        border: 1px solid #e1eaf7;
      }

      .os-summary__total span {
        display: block;
        color: #142b53;
        font-size: 15px;
        font-weight: 800;
      }

      .os-summary__total small {
        display: block;
        margin-top: 4px;
        color: #8994a8;
        font-size: 10px;
      }

      .os-summary__total strong {
        color: #17428a;
        font-size: 24px;
        font-weight: 900;
        white-space: nowrap;
      }

      /* ACTION BUTTONS */

      .os-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 25px;
      }

      .os-btn {
        min-height: 49px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        padding: 12px 22px;
        border-radius: 10px;
        border: 1px solid transparent;
        font-size: 12px;
        font-weight: 750;
        cursor: pointer;
        transition: all .2s ease;
      }

      .os-btn:hover {
        transform: translateY(-2px);
      }

      .os-btn--primary {
        color: #ffffff;
        background: #15376b;
        box-shadow: 0 7px 18px rgba(21,55,107,.18);
      }

      .os-btn--primary:hover {
        background: #0d2852;
      }

      .os-btn--secondary {
        color: #233c65;
        background: #ffffff;
        border-color: #dce4f0;
      }

      .os-btn--secondary:hover {
        background: #f0f5fc;
        border-color: #b9c9df;
      }

      .os-btn--outline {
        color: #315b9d;
        background: #eff6ff;
        border-color: #d9e8ff;
      }

      .os-btn--outline:hover {
        background: #e1edff;
      }

      /* FOOTER */

      .os-footer-message {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        margin-top: 28px;
        color: #8390a5;
        font-size: 12px;
        text-align: center;
      }

      .os-footer-message svg {
        color: #10b981;
        flex: none;
      }

      /* LOADING */

      .os-loading {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        background: #f5f7fb;
        color: #52627e;
        font-size: 13px;
      }

      .os-loader {
        width: 35px;
        height: 35px;
        border: 3px solid #dce7f7;
        border-top-color: #15376b;
        border-radius: 50%;
        animation: os-spin .8s linear infinite;
      }

      @keyframes os-spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* TABLET */

      @media (max-width: 850px) {
        .os-main {
          padding: 25px 18px;
        }

        .os-hero {
          padding: 28px;
          grid-template-columns: 1fr 0.8fr;
        }

        .os-hero__title {
          font-size: 30px;
        }

        .os-hero__visual {
          height: 230px;
        }

        .os-hero__image {
          height: 200px;
        }

        .os-image-badge {
          left: -5px;
        }

        .os-grid {
          gap: 15px;
        }

        .os-card {
          padding: 19px;
        }
      }

      /* MOBILE */

      @media (max-width: 650px) {
        .os-header__inner {
          min-height: 65px;
          padding: 10px 16px;
        }

        .os-brand__logo {
          width: 40px;
          height: 40px;
        }

        .os-brand__name {
          font-size: 18px;
        }

        .os-header__right {
          font-size: 10px;
        }

        .os-main {
          padding: 18px 13px;
        }

        .os-hero {
          grid-template-columns: 1fr;
          padding: 25px 20px 20px;
          border-radius: 18px;
        }

        .os-hero__content {
          text-align: center;
          margin: auto;
        }

        .os-success-label {
          justify-content: center;
        }

        .os-hero__icon {
          margin: 19px auto 0;
        }

        .os-hero__title {
          font-size: 29px;
        }

        .os-hero__desc {
          font-size: 12px;
          margin-left: auto;
          margin-right: auto;
        }

        .os-order-number {
          justify-content: center;
          margin-top: 17px;
        }

        .os-hero__visual {
          height: 215px;
          margin-top: 15px;
        }

        .os-hero__image {
          height: 185px;
          max-width: 320px;
        }

        .os-image-badge {
          left: 0;
          bottom: -2px;
        }

        .os-grid {
          grid-template-columns: 1fr;
          gap: 15px;
          margin-top: 16px;
        }

        .os-card {
          padding: 18px;
          border-radius: 15px;
        }

        .os-card__head h3 {
          font-size: 15px;
        }

        .os-summary {
          margin-top: 16px;
        }

        .os-summary__content {
          padding-top: 10px;
        }

        .os-summary__total {
          padding: 15px;
        }

        .os-summary__total strong {
          font-size: 20px;
        }

        .os-actions {
          flex-direction: column;
          align-items: stretch;
          gap: 10px;
        }

        .os-btn {
          width: 100%;
        }

        .os-footer-message {
          font-size: 10px;
          line-height: 1.6;
        }
      }

      @media (max-width: 380px) {
        .os-header__right span {
          display: none;
        }

        .os-hero__title {
          font-size: 25px;
        }

        .os-payment-status {
          align-items: flex-start;
          flex-direction: column;
        }
      }

    `}</style>
  );
}
