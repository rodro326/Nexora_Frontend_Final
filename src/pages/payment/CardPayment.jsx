import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Lock,
  User,
  Calendar,
  ShieldCheck,
  ShoppingCart,
  Truck,
  Wrench,
  HelpCircle,
  Headphones,
  Info,
} from "lucide-react";
import api from "../../services/api";

const CARD_PAYMENT_STYLES = `
.cp-page {
  min-height: 100vh;
  width: 100%;
  background-color: #f6f9f8;
  color: #0f172a;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
}

.cp-hero {
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #e7fbf1 0%, #f3fbf8 55%, #f6f9f8 100%);
  padding: 32px 24px 40px;
}

.cp-hero-inner {
  max-width: 1160px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.cp-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: none;
  padding: 0;
  color: #059669;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.cp-back:hover {
  color: #047857;
}

.cp-title {
  margin: 16px 0 0;
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #0f172a;
}

.cp-subtitle {
  margin: 8px 0 0;
  font-size: 15px;
  color: #64748b;
  max-width: 480px;
}

.cp-hero-art {
  position: absolute;
  top: 10px;
  right: 24px;
  width: 420px;
  height: 220px;
  z-index: 1;
  pointer-events: none;
}

.cp-art-glow {
  position: absolute;
  top: -20px;
  right: 10px;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(16,185,129,0.14) 0%,
    rgba(16,185,129,0) 70%
  );
}

.cp-art-ghost {
  position: absolute;
  top: 30px;
  right: 40px;
  width: 190px;
  height: 120px;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
  transform: rotate(8deg);
}

.cp-art-ghost::before {
  content: "";
  position: absolute;
  top: 16px;
  left: 16px;
  width: 28px;
  height: 20px;
  border-radius: 4px;
  background: #cbd5e1;
}

.cp-art-ghost-brand {
  position: absolute;
  bottom: 16px;
  right: 18px;
  font-size: 13px;
  font-weight: 800;
  font-style: italic;
  color: #1d4ed8;
  letter-spacing: -0.02em;
}

.cp-art-card {
  position: absolute;
  top: 55px;
  right: 90px;
  width: 220px;
  height: 130px;
  border-radius: 18px;
  background: linear-gradient(
    135deg,
    #0f6857 0%,
    #059669 55%,
    #10b981 100%
  );
  box-shadow: 0 24px 45px rgba(6, 95, 70, 0.28);
  padding: 18px;
  transform: rotate(-4deg);
}

.cp-art-chip {
  width: 30px;
  height: 22px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.35);
}

.cp-art-wave {
  width: 16px;
  height: 16px;
  margin-top: 6px;
  border: 2px solid rgba(255, 255, 255, 0.55);
  border-left: none;
  border-bottom: none;
  border-radius: 0 8px 0 0;
}

.cp-art-number {
  margin-top: 18px;
  color: #ffffff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
}

.cp-art-dots {
  position: absolute;
  bottom: 16px;
  right: 18px;
  display: flex;
  gap: 3px;
}

.cp-art-dots span:nth-child(1) {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #f97316;
  display: inline-block;
}

.cp-art-dots span:nth-child(2) {
  width: 16px;
  height: 16px;
  margin-left: -6px;
  border-radius: 50%;
  background: #eab308;
  display: inline-block;
}

.cp-art-shield {
  position: absolute;
  bottom: -6px;
  right: -6px;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: #ffffff;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #059669;
}

@media (max-width: 1024px) {
  .cp-hero-art {
    display: none;
  }
}

.cp-main {
  max-width: 1160px;
  margin: 0 auto;
  padding: 28px 24px 48px;
}

.cp-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

@media (min-width: 1024px) {
  .cp-grid {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
}

.cp-panel {
  border-radius: 24px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.05);
  padding: 28px;
}

.cp-panel-head {
  display: flex;
  align-items: center;
  gap: 16px;
}

.cp-panel-icon {
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 16px;
  background-color: #e0f2fe;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cp-panel-title {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.cp-panel-desc {
  margin-top: 2px;
  font-size: 14px;
  color: #64748b;
}

.cp-notice {
  margin-top: 22px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  border-radius: 16px;
  border: 1px solid #bfdbfe;
  background-color: #eff6ff;
  padding: 14px 16px;
}

.cp-notice-text {
  font-size: 13px;
  line-height: 1.6;
  color: #1d4ed8;
  margin: 0;
}

.cp-field {
  margin-top: 22px;
}

.cp-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
}

.cp-input-wrap {
  position: relative;
}

.cp-input-icon {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  pointer-events: none;
}

.cp-input {
  width: 100%;
  padding: 15px 16px 15px 46px;
  border-radius: 16px;
  border: 1.5px solid #e2e8f0;
  background-color: #f8fafc;
  font-size: 14px;
  color: #0f172a;
  outline: none;
  box-sizing: border-box;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    box-shadow 0.2s ease;
}

.cp-input::placeholder {
  color: #94a3b8;
}

.cp-input:focus {
  background-color: #ffffff;
  border-color: #3b82f6;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.12);
}

.cp-input.error {
  border-color: #fca5a5;
}

.cp-input.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
}

.cp-badge-row {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
}

.cp-card-badge {
  font-size: 11px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 6px;
  background-color: #eff6ff;
  color: #1d4ed8;
  letter-spacing: 0.02em;
}

.cp-card-badge.mc {
  background-color: #fff7ed;
  color: #c2410c;
}

.cp-error {
  margin-top: 6px;
  font-size: 12px;
  color: #ef4444;
}

.cp-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.cp-pay-button {
  margin-top: 26px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 17px 20px;
  border: none;
  border-radius: 16px;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
  background: linear-gradient(
    90deg,
    #065f46 0%,
    #059669 55%,
    #10b981 100%
  );
  box-shadow: 0 12px 25px rgba(5, 150, 105, 0.28);
  transition: filter 0.2s ease, transform 0.2s ease;
}

.cp-pay-button:hover {
  filter: brightness(1.05);
}

.cp-pay-button:active {
  transform: translateY(1px);
}

.cp-pay-button.disabled {
  cursor: not-allowed;
  background: #94a3b8;
  box-shadow: none;
}

.cp-secure-line {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 13px;
  color: #64748b;
}

.cp-secure-line svg {
  color: #059669;
}

.cp-summary {
  border-radius: 24px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.05);
  padding: 26px;
}

.cp-summary-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cp-summary-icon {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  background-color: #ecfdf5;
  color: #059669;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cp-summary-title {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.cp-summary-box {
  margin-top: 20px;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
  background-color: #f8fafc;
  padding: 18px;
}

.cp-summary-row {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #334155;
  margin-bottom: 16px;
}

.cp-summary-row:last-child {
  margin-bottom: 0;
}

.cp-summary-row-icon {
  color: #94a3b8;
  flex-shrink: 0;
}

.cp-summary-row-label {
  flex: 1;
  color: #475569;
}

.cp-summary-row-value {
  font-weight: 600;
  color: #0f172a;
}

.cp-summary-row-value.free {
  color: #059669;
  font-weight: 700;
}

.cp-total-box {
  margin-top: 16px;
  border-radius: 16px;
  background-color: #ecfdf5;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cp-total-label {
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}

.cp-total-value {
  font-size: 22px;
  font-weight: 800;
  color: #047857;
}

.cp-summary-footer {
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 14px;
  background-color: #ecfdf5;
  padding: 12px 14px;
  font-size: 12.5px;
  color: #065f46;
}

.cp-summary-footer svg {
  color: #059669;
  flex-shrink: 0;
}

.cp-trust {
  margin-top: 24px;
  border-radius: 24px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.04);
  padding: 24px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

@media (max-width: 900px) {
  .cp-trust {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 520px) {
  .cp-trust {
    grid-template-columns: 1fr;
  }
}

.cp-trust-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cp-trust-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cp-trust-icon.green {
  background-color: #ecfdf5;
  color: #059669;
}

.cp-trust-icon.blue {
  background-color: #eff6ff;
  color: #2563eb;
}

.cp-trust-icon.amber {
  background-color: #fff7ed;
  color: #c2410c;
}

.cp-trust-icon.purple {
  background-color: #f5f3ff;
  color: #7c3aed;
}

.cp-trust-title {
  font-size: 14px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.cp-trust-desc {
  margin-top: 2px;
  font-size: 12.5px;
  color: #64748b;
}

.cp-loading-wrap {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f6f9f8;
}

.cp-loading-box {
  border-radius: 16px;
  border: 1px solid #e2e8f0;
  background-color: #ffffff;
  padding: 22px 30px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.cp-loading-box p {
  margin: 0;
  font-size: 14px;
  color: #64748b;
}

@media (max-width: 640px) {
  .cp-hero {
    padding: 24px 18px 32px;
  }

  .cp-title {
    font-size: 27px;
  }

  .cp-main {
    padding: 20px 18px 40px;
  }

  .cp-panel,
  .cp-summary {
    padding: 20px;
  }

  .cp-row-2 {
    grid-template-columns: 1fr;
  }

  .cp-trust {
    padding: 20px;
  }
}
`;

export default function CardPayment() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);

  const [cardData, setCardData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const storedCheckout = localStorage.getItem("molla_checkout");

    if (!storedCheckout) {
      navigate("/cart");
      return;
    }

    try {
      setCheckout(JSON.parse(storedCheckout));
    } catch (error) {
      console.error(error);
      navigate("/cart");
    }
  }, [navigate]);

  if (!checkout) {
    return (
      <div className="cp-loading-wrap">
        <style>{CARD_PAYMENT_STYLES}</style>

        <div className="cp-loading-box">
          <p>Loading payment...</p>
        </div>
      </div>
    );
  }

  const total = Number(checkout.total || 0);

  const handleChange = (e) => {
    const { name, value } = e.target;

    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();
    }

    if (name === "expiry") {
      const digits = value.replace(/\D/g, "").slice(0, 4);

      formattedValue =
        digits.length > 2
          ? `${digits.slice(0, 2)}/${digits.slice(2)}`
          : digits;
    }

    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 3);
    }

    setCardData((prev) => ({
      ...prev,
      [name]: formattedValue,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    const number = cardData.cardNumber.replace(/\s/g, "");

    if (!cardData.cardName.trim()) {
      newErrors.cardName = "Cardholder name is required.";
    }

    if (number.length !== 16) {
      newErrors.cardNumber = "Enter a valid 16-digit card number.";
    }

    if (!/^\d{2}\/\d{2}$/.test(cardData.expiry)) {
      newErrors.expiry = "Enter expiry as MM/YY.";
    }

    if (cardData.cvv.length !== 3) {
      newErrors.cvv = "Enter a valid 3-digit CVV.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handlePay = async () => {
    if (!validate()) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setIsProcessing(true);

      const orderItems = (checkout.items || []).map((item) => {
        const quantity = Number(item.quantity || 1);

        const unitPrice = Number(
          item.discount_price ??
            item.discountPrice ??
            item.price ??
            0
        );

        return {
          product_id: item.product_id || item.id,
          quantity: quantity,
          unit_price: unitPrice,
          subtotal: unitPrice * quantity,
        };
      });

      const response = await api.post(
        "/orders",
        {
          items: orderItems,
          total_amount: total,
          payment_method: "online",
          payment_status: "paid",

          // Checkout information
         phone: checkout.customer?.phone || "",
address: [
  checkout.customer?.district,
  checkout.customer?.address,
]
  .filter(Boolean)
  .join(", "),
delivery_location: checkout.delivery?.location || "",
          notes: "Online card payment completed successfully.",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (
        !response.data ||
        !response.data.success ||
        !response.data.order
      ) {
        throw new Error("Order was not created successfully.");
      }

      const realOrder = response.data.order;

      const paymentData = {
        method: "online",
        status: "PAID",
        amount: total,
        transactionId: `TEST-${Date.now()}`,
        paidAt: new Date().toISOString(),
        orderId: realOrder.id,
        orderNumber: realOrder.order_number,
        invoiceNumber: `INV-${realOrder.order_number}`,
        orderDate: realOrder.created_at,
      };

      localStorage.setItem(
        "molla_payment",
        JSON.stringify(paymentData)
      );

      localStorage.setItem(
        "molla_order",
        JSON.stringify(realOrder)
      );

      navigate("/order-success");
    } catch (error) {
      console.error(
        "Online payment/order creation failed:",
        error
      );

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }

      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Payment failed. Please try again.";

      alert(message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="cp-page">
      <style>{CARD_PAYMENT_STYLES}</style>

      {/* HERO */}
      <div className="cp-hero">
        <div className="cp-hero-inner">
          <button
            type="button"
            onClick={() => navigate("/payment")}
            className="cp-back"
          >
            <ArrowLeft size={17} />
            Back to Payment
          </button>

          <h1 className="cp-title">Card Payment</h1>

          <p className="cp-subtitle">
            Pay securely using your Visa or Mastercard.
          </p>
        </div>

        <div className="cp-hero-art">
          <div className="cp-art-glow" />

          <div className="cp-art-ghost">
            <div className="cp-art-ghost-brand">VISA</div>
          </div>

          <div className="cp-art-card">
            <div className="cp-art-chip" />
            <div className="cp-art-wave" />
            <div className="cp-art-number">
              1234 5678 9012
            </div>

            <div className="cp-art-dots">
              <span />
              <span />
            </div>
          </div>

          <div className="cp-art-shield">
            <ShieldCheck size={26} />
          </div>
        </div>
      </div>

      {/* MAIN */}
      <main className="cp-main">
        <div className="cp-grid">
          {/* CARD FORM */}
          <section className="cp-panel">
            <div className="cp-panel-head">
              <div className="cp-panel-icon">
                <CreditCard size={24} />
              </div>

              <div>
                <h2 className="cp-panel-title">
                  Card Details
                </h2>

                <p className="cp-panel-desc">
                  Enter your card information below.
                </p>
              </div>
            </div>

            <div className="cp-notice">
              <Info
                size={18}
                style={{
                  flexShrink: 0,
                  color: "#2563eb",
                  marginTop: 1,
                }}
              />

              <p className="cp-notice-text">
                This is currently a test payment flow.
                No real money will be charged.
              </p>
            </div>

            {/* CARD NAME */}
            <div className="cp-field">
              <label className="cp-label">
                Cardholder Name
              </label>

              <div className="cp-input-wrap">
                <User
                  size={17}
                  className="cp-input-icon"
                />

                <input
                  type="text"
                  name="cardName"
                  value={cardData.cardName}
                  onChange={handleChange}
                  placeholder="Name on card"
                  className={`cp-input ${
                    errors.cardName ? "error" : ""
                  }`}
                />
              </div>

              {errors.cardName && (
                <p className="cp-error">
                  {errors.cardName}
                </p>
              )}
            </div>

            {/* CARD NUMBER */}
            <div className="cp-field">
              <label className="cp-label">
                Card Number
              </label>

              <div className="cp-input-wrap">
                <CreditCard
                  size={17}
                  className="cp-input-icon"
                />

                <input
                  type="text"
                  name="cardNumber"
                  inputMode="numeric"
                  value={cardData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  className={`cp-input ${
                    errors.cardNumber ? "error" : ""
                  }`}
                  style={{ paddingRight: 96 }}
                />

                <div className="cp-badge-row">
                  <span className="cp-card-badge">
                    VISA
                  </span>

                  <span className="cp-card-badge mc">
                    MC
                  </span>
                </div>
              </div>

              {errors.cardNumber && (
                <p className="cp-error">
                  {errors.cardNumber}
                </p>
              )}
            </div>

            {/* EXPIRY + CVV */}
            <div className="cp-field cp-row-2">
              <div>
                <label className="cp-label">
                  Expiry Date
                </label>

                <div className="cp-input-wrap">
                  <Calendar
                    size={17}
                    className="cp-input-icon"
                  />

                  <input
                    type="text"
                    name="expiry"
                    inputMode="numeric"
                    value={cardData.expiry}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    className={`cp-input ${
                      errors.expiry ? "error" : ""
                    }`}
                  />
                </div>

                {errors.expiry && (
                  <p className="cp-error">
                    {errors.expiry}
                  </p>
                )}
              </div>

              <div>
                <label className="cp-label">
                  CVV
                </label>

                <div className="cp-input-wrap">
                  <Lock
                    size={17}
                    className="cp-input-icon"
                  />

                  <input
                    type="password"
                    name="cvv"
                    inputMode="numeric"
                    value={cardData.cvv}
                    onChange={handleChange}
                    placeholder="•••"
                    className={`cp-input ${
                      errors.cvv ? "error" : ""
                    }`}
                    style={{ paddingRight: 40 }}
                  />

                  <HelpCircle
                    size={16}
                    style={{
                      position: "absolute",
                      right: 14,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#94a3b8",
                    }}
                  />
                </div>

                {errors.cvv && (
                  <p className="cp-error">
                    {errors.cvv}
                  </p>
                )}
              </div>
            </div>

            {/* PAY BUTTON */}
            <button
              type="button"
              onClick={handlePay}
              disabled={isProcessing}
              className={`cp-pay-button ${
                isProcessing ? "disabled" : ""
              }`}
            >
              {isProcessing ? (
                "Processing Payment..."
              ) : (
                <>
                  <Lock size={16} />
                  Pay ৳{total.toLocaleString()}
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            <div className="cp-secure-line">
              <ShieldCheck size={15} />
              Your payment is 100% secure and encrypted.
            </div>
          </section>

          {/* SUMMARY */}
          <aside className="cp-summary">
            <div className="cp-summary-head">
              <div className="cp-summary-icon">
                <ShoppingCart size={19} />
              </div>

              <h2 className="cp-summary-title">
                Payment Summary
              </h2>
            </div>

            <div className="cp-summary-box">
              <div className="cp-summary-row">
                <ShoppingCart
                  size={16}
                  className="cp-summary-row-icon"
                />

                <span className="cp-summary-row-label">
                  Subtotal
                </span>

                <span className="cp-summary-row-value">
                  ৳
                  {Number(
                    checkout.subtotal || 0
                  ).toLocaleString()}
                </span>
              </div>

              <div className="cp-summary-row">
                <Truck
                  size={16}
                  className="cp-summary-row-icon"
                />

                <span className="cp-summary-row-label">
                  Delivery
                </span>

                <span className="cp-summary-row-value">
                  ৳
                  {Number(
                    checkout.deliveryFee || 0
                  ).toLocaleString()}
                </span>
              </div>

              <div className="cp-summary-row">
                <Wrench
                  size={16}
                  className="cp-summary-row-icon"
                />

                <span className="cp-summary-row-label">
                  Installation
                </span>

                <span className="cp-summary-row-value free">
                  Free
                </span>
              </div>
            </div>

            <div className="cp-total-box">
              <span className="cp-total-label">
                Total Amount
              </span>

              <span className="cp-total-value">
                ৳{total.toLocaleString()}
              </span>
            </div>

            <div className="cp-summary-footer">
              <ShieldCheck size={16} />

              No hidden charges. What you see is what you pay.
            </div>
          </aside>
        </div>

        {/* TRUST STRIP */}
        <div className="cp-trust">
          <div className="cp-trust-item">
            <div className="cp-trust-icon green">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="cp-trust-title">
                Secure Payment
              </p>

              <p className="cp-trust-desc">
                Your payment is safe with us
              </p>
            </div>
          </div>

          <div className="cp-trust-item">
            <div className="cp-trust-icon blue">
              <Lock size={20} />
            </div>

            <div>
              <p className="cp-trust-title">
                Encrypted &amp; Protected
              </p>

              <p className="cp-trust-desc">
                We protect your card details
              </p>
            </div>
          </div>

          <div className="cp-trust-item">
            <div className="cp-trust-icon amber">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="cp-trust-title">
                Trusted Checkout
              </p>

              <p className="cp-trust-desc">
                100% secure and reliable
              </p>
            </div>
          </div>

          <div className="cp-trust-item">
            <div className="cp-trust-icon purple">
              <Headphones size={20} />
            </div>

            <div>
              <p className="cp-trust-title">
                Need Help?
              </p>

              <p className="cp-trust-desc">
                Contact our support team
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}