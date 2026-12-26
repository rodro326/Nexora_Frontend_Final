import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  ShieldCheck,
  Wallet,
  ChevronDown,
  Smartphone,
  Truck,
  CheckCircle2,
  LockKeyhole,
  ShoppingBag,
} from "lucide-react";

export default function Payment() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // =====================================================
  // LOAD CHECKOUT DATA
  // =====================================================

  useEffect(() => {
    const storedCheckout = localStorage.getItem("nexora_checkout");

    if (!storedCheckout) {
      navigate("/cart");
      return;
    }

    try {
      const parsedCheckout = JSON.parse(storedCheckout);
      setCheckout(parsedCheckout);
    } catch (error) {
      console.error("Failed to load checkout:", error);
      navigate("/cart");
    }
  }, [navigate]);

  // =====================================================
  // LOADING
  // =====================================================

  if (!checkout) {
    return (
      <div className="pmt-loading-screen">
        <style>{PAYMENT_STYLES}</style>
        <div className="pmt-loading-card">
          <p className="pmt-loading-text">Loading payment...</p>
        </div>
      </div>
    );
  }

  // =====================================================
  // CHECKOUT DATA
  // =====================================================

  const { items = [], subtotal = 0, deliveryFee = 0, total = 0 } = checkout;

  // =====================================================
  // SELECTED PAYMENT
  // =====================================================

  const selectedPayment =
    paymentMethod === "online"
      ? {
          title: "Online Payment",
          description: "bKash, Nagad, Rocket, or card — pay securely.",
          icon: Smartphone,
          toneClass: "pmt-tone-online",
        }
      : paymentMethod === "cod"
      ? {
          title: "Cash on Delivery",
          description: "Pay when your order is delivered.",
          icon: Truck,
          toneClass: "pmt-tone-cod",
        }
      : null;

  // =====================================================
  // PAYMENT SELECTION
  // =====================================================

  const handlePaymentSelect = (method) => {
    setPaymentMethod(method);
    setIsPaymentOpen(false);

    if (method === "online") {
      navigate("/payment/card");
    }

    if (method === "cod") {
      navigate("/payment/cod");
    }
  };

  // =====================================================
  // MONEY FORMAT
  // =====================================================

  const formatMoney = (amount) => {
    return `৳${Number(amount || 0).toLocaleString("en-BD")}`;
  };

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="pmt-page">
      <style>{PAYMENT_STYLES}</style>

      {/* HEADER */}
      <header className="pmt-header">
        <div className="pmt-header-inner">
          <button
            type="button"
            onClick={() => navigate("/checkout")}
            className="pmt-back-btn"
          >
            <ArrowLeft size={18} />
            <span>Back to checkout</span>
          </button>

          <div className="pmt-secure-badge">
            <ShieldCheck size={15} />
            Secure Payment
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="pmt-main">
        {/* TITLE */}
        <div className="pmt-title-block">
          <div className="pmt-eyebrow">
            <LockKeyhole size={14} />
            Safe &amp; secure checkout
          </div>

          <h1 className="pmt-title">Payment</h1>

          <p className="pmt-subtitle">
            Choose your preferred payment method to complete your order.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="pmt-progress">
          <div className="pmt-progress-row">
            <div className="pmt-progress-step">
              <div className="pmt-step-icon pmt-step-icon-done">
                <CheckCircle2 size={18} />
              </div>
              <span className="pmt-step-label pmt-step-label-done">Delivery</span>
            </div>

            <div className="pmt-progress-line" />

            <div className="pmt-progress-step">
              <div className="pmt-step-icon pmt-step-icon-done">
                <CreditCard size={17} />
              </div>
              <span className="pmt-step-label pmt-step-label-active">Payment</span>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div className="pmt-grid">
          {/* LEFT */}
          <section className="pmt-left-col">
            {/* PAYMENT METHOD */}
            <div className="pmt-card">
              <div className="pmt-card-header">
                <div className="pmt-card-header-icon">
                  <CreditCard size={20} />
                </div>
                <div>
                  <h2 className="pmt-card-title">Payment method</h2>
                  <p className="pmt-card-subtitle">Select how you want to pay.</p>
                </div>
              </div>

              <div className="pmt-card-body">
                <button
                  type="button"
                  onClick={() => setIsPaymentOpen((prev) => !prev)}
                  className={`pmt-select-btn ${isPaymentOpen ? "pmt-select-btn-open" : ""}`}
                >
                  <div
                    className={`pmt-select-icon ${selectedPayment ? selectedPayment.toneClass : ""}`}
                  >
                    {selectedPayment ? (
                      <selectedPayment.icon size={20} />
                    ) : (
                      <Wallet size={20} />
                    )}
                  </div>

                  <div className="pmt-select-text">
                    {selectedPayment ? (
                      <>
                        <p className="pmt-select-title">{selectedPayment.title}</p>
                        <p className="pmt-select-desc">{selectedPayment.description}</p>
                      </>
                    ) : (
                      <>
                        <p className="pmt-select-title">Select a payment method</p>
                        <p className="pmt-select-desc">
                          Choose Online Payment or Cash on Delivery
                        </p>
                      </>
                    )}
                  </div>

                  <ChevronDown
                    size={20}
                    className={`pmt-chevron ${isPaymentOpen ? "pmt-chevron-open" : ""}`}
                  />
                </button>

                {isPaymentOpen && (
                  <div className="pmt-options">
                    <button
                      type="button"
                      onClick={() => handlePaymentSelect("online")}
                      className="pmt-option pmt-option-online"
                    >
                      <div className="pmt-option-icon pmt-option-icon-online">
                        <Smartphone size={20} />
                      </div>
                      <div className="pmt-option-text">
                        <p className="pmt-option-title">Online Payment</p>
                        <p className="pmt-option-desc">
                          bKash, Nagad, Rocket, or card — pay securely.
                        </p>
                      </div>
                      <ArrowRight size={18} className="pmt-option-arrow" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePaymentSelect("cod")}
                      className="pmt-option pmt-option-cod"
                    >
                      <div className="pmt-option-icon pmt-option-icon-cod">
                        <Truck size={20} />
                      </div>
                      <div className="pmt-option-text">
                        <p className="pmt-option-title">Cash on Delivery</p>
                        <p className="pmt-option-desc">
                          Pay when your order is delivered.
                        </p>
                      </div>
                      <ArrowRight size={18} className="pmt-option-arrow" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* REFUND POLICY */}
            <div className="pmt-refund-box">
              <div className="pmt-refund-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="pmt-refund-title">Refund policy</h3>
                <p className="pmt-refund-text">
                  Please review our refund and return guidelines before
                  completing your payment.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/refund-policy")}
                  className="pmt-refund-link"
                >
                  View refund policy
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* SECURE PAYMENT */}
            <div className="pmt-secure-box">
              <div className="pmt-secure-icon">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <h3 className="pmt-secure-title">Your payment is secure</h3>
                <p className="pmt-secure-text">
                  Your payment information is handled securely.
                </p>
              </div>
            </div>
          </section>

          {/* ORDER SUMMARY */}
          <aside className="pmt-aside">
            <div className="pmt-summary-card">
              <div className="pmt-summary-header">
                <div>
                  <h2 className="pmt-summary-title">Order summary</h2>
                  <p className="pmt-summary-subtitle">
                    {items.length} {items.length === 1 ? "item" : "items"} in
                    your order
                  </p>
                </div>
                <div className="pmt-summary-bag">
                  <ShoppingBag size={18} />
                </div>
              </div>

              <div className="pmt-summary-items">
                {items.map((item, index) => {
                  const price = Number(
                    item.discount_price ??
                      item.discountPrice ??
                      item.price ??
                      0
                  );
                  const quantity = Number(item.quantity || 1);

                  return (
                    <div
                      key={item.id || item.product_id || index}
                      className="pmt-summary-item"
                    >
                      <div className="pmt-summary-item-row">
                        <div>
                          <p className="pmt-summary-item-name">
                            {item.name || item.title || "Product"}
                          </p>
                          <p className="pmt-summary-item-qty">Qty: {quantity}</p>
                        </div>
                        <p className="pmt-summary-item-price">
                          {formatMoney(price * quantity)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pmt-summary-totals">
                <div className="pmt-total-row">
                  <span className="pmt-total-label">Subtotal</span>
                  <span className="pmt-total-value">{formatMoney(subtotal)}</span>
                </div>
                <div className="pmt-total-row">
                  <span className="pmt-total-label">Delivery</span>
                  <span className="pmt-total-value">{formatMoney(deliveryFee)}</span>
                </div>
                <div className="pmt-total-row pmt-total-row-last">
                  <span className="pmt-total-label">Installation</span>
                  <span className="pmt-total-free">Free</span>
                </div>

                <div className="pmt-grand-total-row">
                  <span className="pmt-grand-total-label">Total</span>
                  <span className="pmt-grand-total-value">{formatMoney(total)}</span>
                </div>
              </div>

              <div className="pmt-summary-footer">
                <CheckCircle2 size={15} />
                <span>Your payment information is handled securely.</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

// =====================================================
// RAW CSS (no Tailwind) — same design, fully responsive
// =====================================================

const PAYMENT_STYLES = `
  * {
    box-sizing: border-box;
  }

  .pmt-page {
    min-height: 100vh;
    width: 100%;
    background: #f7f8fa;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    color: #0f172a;
  }

  .pmt-loading-screen {
    display: flex;
    min-height: 100vh;
    width: 100%;
    align-items: center;
    justify-content: center;
    background: #f7f8fa;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  }

  .pmt-loading-card {
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #fff;
    padding: 24px 32px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  .pmt-loading-text {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
    color: #64748b;
  }

  /* HEADER */
  .pmt-header {
    border-bottom: 1px solid #e2e8f0;
    background: #fff;
  }

  .pmt-header-inner {
    margin: 0 auto;
    max-width: 1280px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
  }

  @media (min-width: 640px) {
    .pmt-header-inner {
      padding: 16px 24px;
    }
  }

  .pmt-back-btn {
    display: inline-flex;
    cursor: pointer;
    align-items: center;
    gap: 8px;
    border-radius: 12px;
    border: 0;
    background: transparent;
    padding: 8px 12px;
    font-size: 14px;
    font-weight: 600;
    color: #475569;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .pmt-back-btn:hover {
    background: #f1f5f9;
    color: #0f172a;
  }

  .pmt-back-btn:hover svg {
    transform: translateX(-2px);
  }

  .pmt-back-btn svg {
    transition: transform 0.2s ease;
  }

  .pmt-secure-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    border-radius: 9999px;
    border: 1px solid #a7f3d0;
    background: #ecfdf5;
    padding: 6px 14px;
    font-size: 13px;
    font-weight: 600;
    color: #047857;
  }

  /* MAIN */
  .pmt-main {
    margin: 0 auto;
    max-width: 1280px;
    padding: 20px 16px 40px;
  }

  @media (min-width: 640px) {
    .pmt-main {
      padding: 28px 24px 48px;
    }
  }

  /* TITLE */
  .pmt-title-block {
    margin-bottom: 28px;
  }

  .pmt-eyebrow {
    margin-bottom: 12px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border-radius: 9999px;
    background: #ecfdf5;
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 600;
    color: #047857;
  }

  .pmt-title {
    margin: 0;
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #0f172a;
  }

  @media (min-width: 640px) {
    .pmt-title {
      font-size: 32px;
    }
  }

  .pmt-subtitle {
    margin-top: 8px;
    max-width: 640px;
    font-size: 15px;
    line-height: 1.6;
    color: #64748b;
  }

  /* PROGRESS */
  .pmt-progress {
    margin-bottom: 32px;
    border-radius: 16px;
    border: 1px solid #e2e8f0;
    background: #fff;
    padding: 14px 16px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  }

  @media (min-width: 640px) {
    .pmt-progress {
      padding: 16px 24px;
    }
  }

  .pmt-progress-row {
    display: flex;
    align-items: center;
  }

  .pmt-progress-step {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 10px;
  }

  .pmt-step-icon {
    display: flex;
    height: 36px;
    width: 36px;
    align-items: center;
    justify-content: center;
    border-radius: 9999px;
    color: #fff;
  }

  .pmt-step-icon-done {
    background: #059669;
    box-shadow: 0 2px 6px rgba(5, 150, 105, 0.25);
  }

  .pmt-step-label {
    font-size: 14px;
    font-weight: 600;
    color: #334155;
  }

  .pmt-step-label-done {
    color: #334155;
  }

  .pmt-step-label-active {
    color: #047857;
  }

  .pmt-progress-line {
    margin: 0 12px;
    height: 2px;
    flex: 1;
    background: #34d399;
  }

  @media (min-width: 640px) {
    .pmt-progress-line {
      margin: 0 20px;
    }
  }

  /* GRID */
  .pmt-grid {
    display: grid;
    align-items: start;
    gap: 28px;
    grid-template-columns: 1fr;
  }

  @media (min-width: 1024px) {
    .pmt-grid {
      grid-template-columns: minmax(0, 1fr) 390px;
    }
  }

  .pmt-left-col {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  /* CARD */
  .pmt-card {
    overflow: hidden;
    border-radius: 20px;
    border: 1px solid #e2e8f0;
    background: #fff;
    box-shadow: 0 10px 35px rgba(15, 23, 42, 0.06);
  }

  .pmt-card-header {
    display: flex;
    align-items: center;
    gap: 16px;
    border-bottom: 1px solid #f1f5f9;
    padding: 16px 18px;
  }

  @media (min-width: 640px) {
    .pmt-card-header {
      padding: 20px 24px;
    }
  }

  .pmt-card-header-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: #0f172a;
    color: #fff;
  }

  .pmt-card-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-card-subtitle {
    margin-top: 2px;
    font-size: 14px;
    color: #64748b;
  }

  .pmt-card-body {
    padding: 18px;
  }

  @media (min-width: 640px) {
    .pmt-card-body {
      padding: 24px;
    }
  }

  /* SELECT BUTTON */
  .pmt-select-btn {
    display: flex;
    width: 100%;
    cursor: pointer;
    align-items: center;
    gap: 16px;
    border-radius: 14px;
    border: 1px solid #e2e8f0;
    background: #fff;
    padding: 16px 20px;
    text-align: left;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .pmt-select-btn:hover {
    border-color: #cbd5e1;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
  }

  .pmt-select-btn-open {
    border-color: #10b981;
    box-shadow: 0 8px 25px rgba(16, 185, 129, 0.1);
  }

  .pmt-select-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: #f1f5f9;
    color: #64748b;
  }

  .pmt-tone-online {
    background: #e8f5f1;
    color: #0f6857;
  }

  .pmt-tone-cod {
    background: #f1f5f9;
    color: #475569;
  }

  .pmt-select-text {
    min-width: 0;
    flex: 1;
  }

  .pmt-select-title {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-select-desc {
    margin-top: 3px;
    overflow: hidden;
    text-overflow: ellMobileis;
    white-space: nowrap;
    font-size: 13px;
    color: #94a3b8;
  }

  .pmt-chevron {
    flex-shrink: 0;
    color: #94a3b8;
    transition: transform 0.2s ease;
  }

  .pmt-chevron-open {
    transform: rotate(180deg);
  }

  /* OPTIONS DROPDOWN */
  .pmt-options {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    border-radius: 14px;
    border: 1px solid #e2e8f0;
    background: #f8fafc;
    padding: 8px;
  }

  .pmt-option {
    display: flex;
    width: 100%;
    cursor: pointer;
    align-items: center;
    gap: 16px;
    border-radius: 14px;
    border: 1px solid transparent;
    background: #fff;
    padding: 16px 20px;
    text-align: left;
    transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
  }

  .pmt-option-online:hover {
    border-color: #a7f3d0;
    background: #ecfdf5;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
  }

  .pmt-option-cod:hover {
    border-color: #cbd5e1;
    background: #f8fafc;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
  }

  .pmt-option:hover .pmt-option-arrow {
    transform: translateX(2px);
  }

  .pmt-option-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
  }

  .pmt-option-icon-online {
    background: #ecfdf5;
    color: #047857;
  }

  .pmt-option-icon-cod {
    background: #f1f5f9;
    color: #475569;
  }

  .pmt-option-text {
    min-width: 0;
    flex: 1;
  }

  .pmt-option-title {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-option-desc {
    margin-top: 3px;
    font-size: 13px;
    line-height: 1.5;
    color: #64748b;
  }

  .pmt-option-arrow {
    flex-shrink: 0;
    color: #94a3b8;
    transition: transform 0.2s ease;
  }

  /* REFUND POLICY */
  .pmt-refund-box {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    border-radius: 20px;
    border: 1px solid #fde68a;
    background: #fffbf2;
    padding: 18px;
  }

  @media (min-width: 640px) {
    .pmt-refund-box {
      padding: 22px 24px;
    }
  }

  .pmt-refund-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: #fff;
    color: #b45309;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);
  }

  .pmt-refund-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-refund-text {
    margin-top: 6px;
    font-size: 14px;
    line-height: 1.6;
    color: #92620a;
  }

  .pmt-refund-link {
    margin-top: 12px;
    display: inline-flex;
    cursor: pointer;
    align-items: center;
    gap: 6px;
    border: 0;
    background: transparent;
    padding: 0;
    font-size: 14px;
    font-weight: 600;
    color: #047857;
  }

  .pmt-refund-link:hover {
    text-decoration: underline;
  }

  /* SECURE PAYMENT BOX */
  .pmt-secure-box {
    display: flex;
    align-items: center;
    gap: 16px;
    border-radius: 20px;
    border: 1px solid #e2e8f0;
    background: #fff;
    padding: 18px;
  }

  @media (min-width: 640px) {
    .pmt-secure-box {
      padding: 22px 24px;
    }
  }

  .pmt-secure-icon {
    display: flex;
    height: 44px;
    width: 44px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 14px;
    background: #ecfdf5;
    color: #059669;
  }

  .pmt-secure-title {
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-secure-text {
    margin-top: 4px;
    font-size: 14px;
    color: #64748b;
  }

  /* ASIDE / ORDER SUMMARY */
  .pmt-aside {
    position: static;
  }

  @media (min-width: 1024px) {
    .pmt-aside {
      position: sticky;
      top: 24px;
    }
  }

  .pmt-summary-card {
    overflow: hidden;
    border-radius: 20px;
    border: 1px solid #e2e8f0;
    background: #fff;
    box-shadow: 0 15px 45px rgba(15, 23, 42, 0.08);
  }

  .pmt-summary-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    border-bottom: 1px solid #f1f5f9;
    padding: 20px 18px;
  }

  @media (min-width: 640px) {
    .pmt-summary-header {
      padding: 20px 24px;
    }
  }

  .pmt-summary-title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-summary-subtitle {
    margin-top: 4px;
    font-size: 14px;
    color: #64748b;
  }

  .pmt-summary-bag {
    display: flex;
    height: 40px;
    width: 40px;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    background: #f1f5f9;
    color: #64748b;
  }

  .pmt-summary-items {
    display: flex;
    max-height: 300px;
    flex-direction: column;
    gap: 12px;
    overflow-y: auto;
    padding: 20px 18px;
  }

  @media (min-width: 640px) {
    .pmt-summary-items {
      padding: 20px 24px;
    }
  }

  .pmt-summary-item {
    border-radius: 14px;
    border: 1px solid #f1f5f9;
    background: #f8fafc;
    padding: 14px 16px;
  }

  .pmt-summary-item-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
  }

  .pmt-summary-item-name {
    margin: 0;
    overflow: hidden;
    text-overflow: ellMobileis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-summary-item-qty {
    margin-top: 4px;
    font-size: 12px;
    color: #64748b;
  }

  .pmt-summary-item-price {
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-summary-totals {
    margin: 0 18px 20px;
    border-radius: 14px;
    border: 1px solid #f1f5f9;
    background: #f8fafc;
    padding: 20px;
  }

  @media (min-width: 640px) {
    .pmt-summary-totals {
      margin: 0 24px 20px;
    }
  }

  .pmt-total-row {
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 14px;
  }

  .pmt-total-row-last {
    margin-bottom: 0;
  }

  .pmt-total-label {
    color: #64748b;
  }

  .pmt-total-value {
    font-weight: 500;
    color: #0f172a;
  }

  .pmt-total-free {
    font-weight: 600;
    color: #059669;
  }

  .pmt-grand-total-row {
    margin-top: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    border-top: 1px solid #e2e8f0;
    padding-top: 16px;
  }

  .pmt-grand-total-label {
    font-size: 15px;
    font-weight: 600;
    color: #0f172a;
  }

  .pmt-grand-total-value {
    font-size: 24px;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #0f172a;
  }

  .pmt-summary-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-top: 1px solid #f1f5f9;
    background: rgba(236, 253, 245, 0.7);
    padding: 14px 18px;
    font-size: 12px;
    color: #64748b;
  }

  @media (min-width: 640px) {
    .pmt-summary-footer {
      padding: 14px 24px;
    }
  }
`;