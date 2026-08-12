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

const PAYMENT_STYLES = `
.payment-page {
  min-height: 100vh;
  width: 100%;
  background-color: #f7f8fa;
  color: #111827;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
}

.payment-header {
  border-bottom: 1px solid #e2e8f0;
  background-color: #ffffff;
}

.payment-header-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: #475569;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.back-button:hover {
  background-color: #f1f5f9;
  color: #0f172a;
}

.back-button svg {
  transition: transform 0.2s ease;
}

.back-button:hover svg {
  transform: translateX(-3px);
}

.secure-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid #a7f3d0;
  background-color: #ecfdf5;
  color: #047857;
  font-size: 13px;
  font-weight: 600;
}

.payment-main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 28px 24px 48px;
}

.title-block {
  margin-bottom: 28px;
}

.title-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background-color: #ecfdf5;
  color: #047857;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 12px;
}

.payment-title {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
  margin: 0;
}

.payment-subtitle {
  margin-top: 8px;
  max-width: 640px;
  font-size: 15px;
  line-height: 1.6;
  color: #64748b;
}

.progress-card {
  margin-bottom: 32px;
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  padding: 16px 24px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.progress-row {
  display: flex;
  align-items: center;
}

.progress-step {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.progress-icon {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background-color: #059669;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(5, 150, 105, 0.25);
}

.progress-label {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.progress-label.active {
  color: #047857;
}

.progress-line {
  flex: 1;
  height: 2px;
  margin: 0 20px;
  background-color: #34d399;
}

.payment-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}

@media (min-width: 1024px) {
  .payment-grid {
    grid-template-columns: minmax(0, 1fr) 390px;
  }
}

.payment-left {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.card {
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  overflow: hidden;
}

.card--elevated {
  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.06);
}

.method-header {
  padding: 20px 24px;
  border-bottom: 1px solid #f1f5f9;
  display: flex;
  align-items: center;
  gap: 16px;
}

.method-header-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  background-color: #0f172a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
}

.method-header-title {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.method-header-desc {
  margin-top: 2px;
  font-size: 14px;
  color: #64748b;
}

.method-body {
  padding: 24px;
}

.selector-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  cursor: pointer;
  text-align: left;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.selector-button:hover {
  border-color: #cbd5e1;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
}

.selector-button.open {
  border-color: #10b981;
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.1);
}

.selector-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  background-color: #f1f5f9;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selector-icon.tone-online {
  background-color: #e8f5f1;
  color: #0f6857;
}

.selector-icon.tone-cod {
  background-color: #f1f5f9;
  color: #475569;
}

.selector-text {
  flex: 1;
  min-width: 0;
}

.selector-title {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.selector-desc {
  margin-top: 3px;
  font-size: 13px;
  color: #94a3b8;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.selector-chevron {
  flex-shrink: 0;
  color: #94a3b8;
  transition: transform 0.2s ease;
}

.selector-chevron.rotated {
  transform: rotate(180deg);
}

.options-list {
  margin-top: 16px;
  padding: 8px;
  border-radius: 14px;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.option-button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 14px;
  border: 1px solid transparent;
  background-color: #ffffff;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.option-button:hover {
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
}

.option-button.online:hover {
  border-color: #a7f3d0;
  background-color: #ecfdf5;
}

.option-button.cod:hover {
  border-color: #cbd5e1;
  background-color: #f8fafc;
}

.option-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.option-icon.online {
  background-color: #ecfdf5;
  color: #047857;
}

.option-icon.cod {
  background-color: #f1f5f9;
  color: #475569;
}

.option-text {
  flex: 1;
  min-width: 0;
}

.option-title {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.option-desc {
  margin-top: 3px;
  font-size: 13px;
  line-height: 1.5;
  color: #64748b;
}

.option-arrow {
  flex-shrink: 0;
  color: #94a3b8;
  transition: transform 0.2s ease, color 0.2s ease;
}

.option-button:hover .option-arrow {
  transform: translateX(3px);
}

.refund-card {
  border-radius: 20px;
  border: 1px solid #fde68a;
  background-color: #fffbf2;
  padding: 22px 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.refund-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  background-color: #ffffff;
  color: #b45309;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.05);
}

.refund-title {
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.refund-desc {
  margin-top: 6px;
  font-size: 14px;
  line-height: 1.6;
  color: #92620a;
}

.refund-link {
  margin-top: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  padding: 0;
  font-size: 14px;
  font-weight: 600;
  color: #047857;
  cursor: pointer;
}

.refund-link:hover {
  text-decoration: underline;
}

.secure-card {
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  padding: 22px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.secure-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  background-color: #ecfdf5;
  color: #059669;
  display: flex;
  align-items: center;
  justify-content: center;
}

.secure-title {
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.secure-desc {
  margin-top: 4px;
  font-size: 14px;
  color: #64748b;
}

.summary-card {
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  box-shadow: 0 15px 45px rgba(15, 23, 42, 0.08);
  overflow: hidden;
}

@media (min-width: 1024px) {
  .summary-card-wrap {
    position: sticky;
    top: 24px;
  }
}

.summary-header {
  padding: 20px 24px;
  border-bottom: 1px solid #f1f5f9;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.summary-title {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.summary-subtitle {
  margin-top: 4px;
  font-size: 14px;
  color: #64748b;
}

.summary-bag-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  background-color: #f1f5f9;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
}

.summary-items {
  max-height: 300px;
  overflow-y: auto;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary-item {
  border-radius: 14px;
  border: 1px solid #f1f5f9;
  background-color: #f8fafc;
  padding: 14px 16px;
}

.summary-item-row {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

.summary-item-name {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.summary-item-qty {
  margin-top: 4px;
  font-size: 12px;
  color: #64748b;
}

.summary-item-price {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  white-space: nowrap;
}

.summary-breakdown {
  margin: 0 24px 20px;
  border-radius: 14px;
  border: 1px solid #f1f5f9;
  background-color: #f8fafc;
  padding: 20px;
}

.price-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 12px;
}

.price-row:last-of-type {
  margin-bottom: 0;
}

.price-label {
  color: #64748b;
}

.price-value {
  font-weight: 500;
  color: #0f172a;
}

.price-value-free {
  font-weight: 600;
  color: #059669;
}

.total-row {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.total-label {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
}

.total-value {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.summary-footer {
  border-top: 1px solid #f1f5f9;
  background-color: rgba(236, 253, 245, 0.7);
  padding: 14px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 12px;
  color: #64748b;
}

.loading-wrap {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f7f8fa;
}

.loading-box {
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  padding: 24px 32px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.loading-box p {
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  margin: 0;
}

@media (max-width: 640px) {
  .payment-header-inner {
    padding: 14px 16px;
  }

  .payment-main {
    padding: 20px 16px 40px;
  }

  .payment-title {
    font-size: 26px;
  }

  .progress-card {
    padding: 14px 16px;
  }

  .progress-line {
    margin: 0 12px;
  }

  .method-body {
    padding: 18px;
  }

  .method-header {
    padding: 16px 18px;
  }

  .refund-card,
  .secure-card {
    padding: 18px;
  }

  .summary-header,
  .summary-items {
    padding-left: 18px;
    padding-right: 18px;
  }

  .summary-breakdown {
    margin-left: 18px;
    margin-right: 18px;
  }

  .summary-footer {
    padding-left: 18px;
    padding-right: 18px;
  }
}
`;

export default function Payment() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);

  // =====================================================
  // LOAD CHECKOUT DATA
  // =====================================================

  useEffect(() => {
    const storedCheckout = localStorage.getItem("molla_checkout");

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
      <div className="loading-wrap">
        <style>{PAYMENT_STYLES}</style>
        <div className="loading-box">
          <p>Loading payment...</p>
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
          tone: "tone-online",
        }
      : paymentMethod === "cod"
      ? {
          title: "Cash on Delivery",
          description: "Pay when your order is delivered.",
          icon: Truck,
          tone: "tone-cod",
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
    <div className="payment-page">
      <style>{PAYMENT_STYLES}</style>

      {/* HEADER */}
      <header className="payment-header">
        <div className="payment-header-inner">
          <button
            type="button"
            onClick={() => navigate("/checkout")}
            className="back-button"
          >
            <ArrowLeft size={18} />
            <span>Back to checkout</span>
          </button>

          <div className="secure-badge">
            <ShieldCheck size={15} />
            Secure Payment
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="payment-main">
        {/* TITLE */}
        <div className="title-block">
          <div className="title-badge">
            <LockKeyhole size={14} />
            Safe &amp; secure checkout
          </div>

          <h1 className="payment-title">Payment</h1>

          <p className="payment-subtitle">
            Choose your preferred payment method to complete your order.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="progress-card">
          <div className="progress-row">
            <div className="progress-step">
              <div className="progress-icon">
                <CheckCircle2 size={18} />
              </div>
              <span className="progress-label">Delivery</span>
            </div>

            <div className="progress-line" />

            <div className="progress-step">
              <div className="progress-icon">
                <CreditCard size={17} />
              </div>
              <span className="progress-label active">Payment</span>
            </div>
          </div>
        </div>

        {/* GRID */}
        <div className="payment-grid">
          {/* LEFT */}
          <section className="payment-left">
            {/* PAYMENT METHOD */}
            <div className="card card--elevated">
              <div className="method-header">
                <div className="method-header-icon">
                  <CreditCard size={20} />
                </div>
                <div>
                  <h2 className="method-header-title">Payment method</h2>
                  <p className="method-header-desc">
                    Select how you want to pay.
                  </p>
                </div>
              </div>

              <div className="method-body">
                <button
                  type="button"
                  onClick={() => setIsPaymentOpen((prev) => !prev)}
                  className={`selector-button ${isPaymentOpen ? "open" : ""}`}
                >
                  <div
                    className={`selector-icon ${
                      selectedPayment ? selectedPayment.tone : ""
                    }`}
                  >
                    {selectedPayment ? (
                      <selectedPayment.icon size={20} />
                    ) : (
                      <Wallet size={20} />
                    )}
                  </div>

                  <div className="selector-text">
                    {selectedPayment ? (
                      <>
                        <p className="selector-title">
                          {selectedPayment.title}
                        </p>
                        <p className="selector-desc">
                          {selectedPayment.description}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="selector-title">
                          Select a payment method
                        </p>
                        <p className="selector-desc">
                          Choose Online Payment or Cash on Delivery
                        </p>
                      </>
                    )}
                  </div>

                  <ChevronDown
                    size={20}
                    className={`selector-chevron ${
                      isPaymentOpen ? "rotated" : ""
                    }`}
                  />
                </button>

                {isPaymentOpen && (
                  <div className="options-list">
                    <button
                      type="button"
                      onClick={() => handlePaymentSelect("online")}
                      className="option-button online"
                    >
                      <div className="option-icon online">
                        <Smartphone size={20} />
                      </div>
                      <div className="option-text">
                        <p className="option-title">Online Payment</p>
                        <p className="option-desc">
                          bKash, Nagad, Rocket, or card — pay securely.
                        </p>
                      </div>
                      <ArrowRight size={18} className="option-arrow" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePaymentSelect("cod")}
                      className="option-button cod"
                    >
                      <div className="option-icon cod">
                        <Truck size={20} />
                      </div>
                      <div className="option-text">
                        <p className="option-title">Cash on Delivery</p>
                        <p className="option-desc">
                          Pay when your order is delivered.
                        </p>
                      </div>
                      <ArrowRight size={18} className="option-arrow" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* REFUND POLICY */}
            <div className="refund-card">
              <div className="refund-icon">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h3 className="refund-title">Refund policy</h3>
                <p className="refund-desc">
                  Please review our refund and return guidelines before
                  completing your payment.
                </p>
                <button
                  type="button"
                  onClick={() => navigate("/refund-policy")}
                  className="refund-link"
                >
                  View refund policy
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>

            {/* SECURE PAYMENT */}
            <div className="secure-card">
              <div className="secure-icon">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <h3 className="secure-title">Your payment is secure</h3>
                <p className="secure-desc">
                  Your payment information is handled securely.
                </p>
              </div>
            </div>
          </section>

          {/* ORDER SUMMARY */}
          <aside className="summary-card-wrap">
            <div className="summary-card">
              <div className="summary-header">
                <div>
                  <h2 className="summary-title">Order summary</h2>
                  <p className="summary-subtitle">
                    {items.length} {items.length === 1 ? "item" : "items"} in
                    your order
                  </p>
                </div>
                <div className="summary-bag-icon">
                  <ShoppingBag size={18} />
                </div>
              </div>

              <div className="summary-items">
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
                      className="summary-item"
                    >
                      <div className="summary-item-row">
                        <div>
                          <p className="summary-item-name">
                            {item.name || item.title || "Product"}
                          </p>
                          <p className="summary-item-qty">Qty: {quantity}</p>
                        </div>
                        <p className="summary-item-price">
                          {formatMoney(price * quantity)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="summary-breakdown">
                <div className="price-row">
                  <span className="price-label">Subtotal</span>
                  <span className="price-value">{formatMoney(subtotal)}</span>
                </div>
                <div className="price-row">
                  <span className="price-label">Delivery</span>
                  <span className="price-value">
                    {formatMoney(deliveryFee)}
                  </span>
                </div>
                <div className="price-row">
                  <span className="price-label">Installation</span>
                  <span className="price-value-free">Free</span>
                </div>

                <div className="total-row">
                  <span className="total-label">Total</span>
                  <span className="total-value">{formatMoney(total)}</span>
                </div>
              </div>

              <div className="summary-footer">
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
