import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Wallet,
  ShieldCheck,
  User,
  Phone,
  Home,
  CreditCard,
} from "lucide-react";

export default function CODPayment() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const storedCheckout = localStorage.getItem("nexora_checkout");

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
      <div className="cod-loading">
        <p>Loading...</p>
        <Styles />
      </div>
    );
  }

  const total = Number(checkout.total || 0);

  const handleConfirmCOD = async () => {
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!checkout.items || checkout.items.length === 0) {
      setError("Your order does not contain any products.");
      return;
    }

    try {
      setIsSubmitting(true);

      /*
      |--------------------------------------------------------------------------
      | Prepare order items
      |--------------------------------------------------------------------------
      */

      const orderItems = checkout.items.map((item) => {
        const productId =
          item.product_id ??
          item.productId ??
          item.product?.id ??
          item.id;

        const quantity = Number(item.quantity || 1);

        const unitPrice = Number(
          item.discount_price ??
            item.discountPrice ??
            item.price ??
            0
        );

        return {
          product_id: Number(productId),
          quantity: quantity,
          unit_price: unitPrice,
          subtotal: unitPrice * quantity,
        };
      });

      /*
      |--------------------------------------------------------------------------
      | Validate product IDs
      |--------------------------------------------------------------------------
      */

      const invalidProduct = orderItems.some(
        (item) =>
          !item.product_id ||
          Number.isNaN(item.product_id)
      );

      if (invalidProduct) {
        setError(
          "Unable to identify one or more products. Please return to your cart and try again."
        );
        return;
      }

      /*
      |--------------------------------------------------------------------------
      | Customer delivery information
      |--------------------------------------------------------------------------
      */

      const customerPhone =
        checkout.customer?.phone?.trim() || "";

     const customerAddress = [
  checkout.customer?.district?.trim(),
  checkout.customer?.address?.trim(),
]
  .filter(Boolean)
  .join(", ");
      /*
      |--------------------------------------------------------------------------
      | Create order in Laravel
      |--------------------------------------------------------------------------
      */

      const response = await fetch(
        "http://127.0.0.1:8003/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            items: orderItems,

            total_amount: total,

            payment_method: "cod",

            payment_status: "pending",

            phone: customerPhone,

            address: customerAddress,

            notes: "Cash on Delivery order",
          }),
        }
      );

      const data = await response.json();

      /*
      |--------------------------------------------------------------------------
      | Handle API error
      |--------------------------------------------------------------------------
      */

      if (!response.ok) {
        console.error("Order API Error:", data);

        setError(
          data.message ||
            "Failed to create your order. Please try again."
        );

        return;
      }

      /*
      |--------------------------------------------------------------------------
      | Save payment information
      |--------------------------------------------------------------------------
      */

      const paymentData = {
        method: "cod",
        status: "UNPAID",
        amount: total,
        transactionId: null,
        paidAt: null,
      };

      localStorage.setItem(
        "nexora_payment",
        JSON.stringify(paymentData)
      );

      /*
      |--------------------------------------------------------------------------
      | Save created order information
      |--------------------------------------------------------------------------
      */

      if (data.order) {
        localStorage.setItem(
          "nexora_order",
          JSON.stringify(data.order)
        );
      }

      /*
      |--------------------------------------------------------------------------
      | Go to Order Success
      |--------------------------------------------------------------------------
      */

      navigate("/order-success");
    } catch (error) {
      console.error(
        "Failed to create order:",
        error
      );

      setError(
        "Something went wrong while confirming your order. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="cod-page">
      <Styles />

      {/* HEADER */}

      <header className="cod-header">
        <div className="cod-header__inner">
          <button
            type="button"
            onClick={() => navigate("/payment")}
            className="cod-backbtn"
          >
            <ArrowLeft size={17} />
            Back to Payment
          </button>

          <h1 className="cod-title">
            Cash on Delivery
          </h1>

          <p className="cod-subtitle">
            Confirm your order and pay when it is delivered.
          </p>
        </div>
      </header>

      {/* MAIN */}

      <main className="cod-main">
        <div className="cod-card">

          {/* TOP ROW */}

          <div className="cod-toprow">
            <div className="cod-toprow__left">
              <div className="cod-iconcircle">
                <Wallet
                  size={34}
                  className="cod-icon-amber"
                />
              </div>

              <div className="cod-toprow__text">
                <h2 className="cod-heading">
                  Cash on Delivery
                </h2>

                <p className="cod-desc">
                  You can pay the full amount when your
                  order is delivered to your address.
                </p>

                <div className="cod-noticebox">
                  <ShieldCheck
                    size={19}
                    className="cod-icon-amber cod-noticebox__icon"
                  />

                  <p className="cod-noticebox__text">
                    Payment status will be marked as{" "}
                    <strong>UNPAID</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="cod-illustration">
              <svg
                viewBox="0 0 220 180"
                className="cod-illustration__svg"
              >
                <ellMobilee
                  cx="140"
                  cy="150"
                  rx="90"
                  ry="12"
                  fill="#f1f5f9"
                />

                <circle
                  cx="185"
                  cy="45"
                  r="26"
                  fill="#f8fafc"
                />

                <circle
                  cx="60"
                  cy="30"
                  r="10"
                  fill="#f8fafc"
                />

                <path
                  d="M40 130 C 30 110, 35 95, 55 95 C 58 80, 78 78, 84 95 C 96 92, 104 102, 100 115 C 108 118, 106 130, 96 130 Z"
                  fill="#bbf7d0"
                  opacity="0.6"
                />

                <path
                  d="M45 132 C 55 105, 60 95, 70 130"
                  stroke="#4ade80"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />

                <path
                  d="M55 132 C 60 112, 65 105, 72 130"
                  stroke="#22c55e"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />

                <rect
                  x="90"
                  y="70"
                  width="90"
                  height="70"
                  rx="4"
                  fill="#fbcfa0"
                />

                <rect
                  x="90"
                  y="70"
                  width="42"
                  height="70"
                  rx="4"
                  fill="#f6b876"
                />

                <path
                  d="M120 70 L120 100 L108 92 L96 100 L96 70 Z"
                  fill="#e2985a"
                />

                <circle
                  cx="185"
                  cy="52"
                  r="18"
                  fill="#22c55e"
                />

                <path
                  d="M177 52 L183 58 L194 45"
                  stroke="#fff"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* AMOUNT TO PAY */}

          <div className="cod-amountbox">
            <div className="cod-amountbox__left">
              <div className="cod-amountbox__iconwrap">
                <CreditCard
                  size={20}
                  className="cod-icon-blue"
                />
              </div>

              <span className="cod-amountbox__label">
                Amount to Pay
              </span>
            </div>

            <span className="cod-amountbox__value">
              ৳{total.toLocaleString()}
            </span>
          </div>

          {/* CUSTOMER INFO */}

          <div className="cod-infobox">
            <div className="cod-infobox__head">
              <div className="cod-infobox__iconwrap">
                <Home
                  size={18}
                  className="cod-icon-blue"
                />
              </div>

              <h3 className="cod-infobox__title">
                Delivery Information
              </h3>
            </div>

            <div className="cod-infolist">

              {/* NAME */}

              <div className="cod-inforow">
                <User
                  size={15}
                  className="cod-icon-blue"
                />

                <span className="cod-inforow__label">
                  Name:
                </span>

                <span className="cod-inforow__value">
                  {checkout.customer?.name || "-"}
                </span>
              </div>

              {/* PHONE */}

              <div className="cod-inforow">
                <Phone
                  size={15}
                  className="cod-icon-blue"
                />

                <span className="cod-inforow__label">
                  Phone:
                </span>

                <span className="cod-inforow__value">
                  {checkout.customer?.phone || "-"}
                </span>
              </div>

              {/* ADDRESS */}

              <div className="cod-inforow cod-inforow--last">
                <Home
                  size={15}
                  className="cod-icon-blue"
                />

                <span className="cod-inforow__label">
                  Address:
                </span>

               <span className="cod-inforow__value">
  {[
    checkout.customer?.district,
    checkout.customer?.address,
  ]
    .filter(Boolean)
    .join(", ") || "-"}
</span>
              </div>

            </div>
          </div>

          {/* ERROR */}

          {error && (
            <div className="cod-errorbox">
              <p>{error}</p>
            </div>
          )}

          {/* CONFIRM */}

          <button
            type="button"
            onClick={handleConfirmCOD}
            disabled={isSubmitting}
            className={`cod-confirmbtn ${
              isSubmitting
                ? "cod-confirmbtn--disabled"
                : ""
            }`}
          >
            <CreditCard size={18} />

            {isSubmitting
              ? "Confirming Order..."
              : "Confirm COD Order"}

            {!isSubmitting && (
              <ArrowRight size={18} />
            )}
          </button>

          <p className="cod-footnote">
            <ShieldCheck
              size={14}
              className="cod-icon-blue"
            />

            Your order is safe with us. You will only pay
            when you receive your order.
          </p>
        </div>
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
      * {
        box-sizing: border-box;
      }

      .cod-page {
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

      .cod-loading {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f8fafc;
      }

      .cod-loading p {
        color: #64748b;
      }

      .cod-icon-amber {
        color: #d97706;
      }

      .cod-icon-blue {
        color: #2563eb;
      }

      /* HEADER */

      .cod-header {
        border-bottom: 1px solid #e2e8f0;
        background: #fff;
      }

      .cod-header__inner {
        max-width: 900px;
        margin: 0 auto;
        padding: 20px 16px;
      }

      @media (min-width: 640px) {
        .cod-header__inner {
          padding: 20px 24px;
        }
      }

      @media (min-width: 1024px) {
        .cod-header__inner {
          padding: 20px 32px;
        }
      }

      .cod-backbtn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border: none;
        background: transparent;
        padding: 0;
        font-size: 14px;
        font-weight: 600;
        color: #2563eb;
      }

      .cod-backbtn:hover {
        color: #1d4ed8;
      }

      .cod-title {
        margin: 20px 0 0;
        font-size: 30px;
        font-weight: 800;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .cod-title {
          font-size: 36px;
        }
      }

      .cod-subtitle {
        margin: 8px 0 0;
        font-size: 14px;
        color: #64748b;
      }

      /* MAIN */

      .cod-main {
        max-width: 900px;
        margin: 0 auto;
        padding: 32px 16px;
      }

      @media (min-width: 640px) {
        .cod-main {
          padding: 32px 24px;
        }
      }

      @media (min-width: 1024px) {
        .cod-main {
          padding: 32px;
        }
      }

      .cod-card {
        border-radius: 28px;
        border: 1px solid #e2e8f0;
        background: #fff;
        padding: 24px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }

      @media (min-width: 640px) {
        .cod-card {
          padding: 36px;
        }
      }

      /* TOP ROW */

      .cod-toprow {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      @media (min-width: 768px) {
        .cod-toprow {
          flex-direction: row;
          align-items: flex-start;
          justify-content: space-between;
          gap: 20px;
        }
      }

      .cod-toprow__left {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 16px;
        flex: 1;
        min-width: 0;
      }

      @media (min-width: 768px) {
        .cod-toprow__left {
          flex-direction: row;
          align-items: flex-start;
          text-align: left;
        }
      }

      .cod-iconcircle {
        flex: none;
        width: 80px;
        height: 80px;
        border-radius: 999px;
        background: #fffbeb;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .cod-toprow__text {
        min-width: 0;
      }

      .cod-heading {
        margin: 0;
        font-size: 24px;
        font-weight: 800;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .cod-heading {
          font-size: 28px;
        }
      }

      .cod-desc {
        margin: 10px auto 0;
        max-width: 480px;
        font-size: 14px;
        line-height: 1.6;
        color: #64748b;
      }

      @media (min-width: 768px) {
        .cod-desc {
          margin-left: 0;
        }
      }

      @media (min-width: 640px) {
        .cod-desc {
          font-size: 15px;
        }
      }

      .cod-noticebox {
        margin-top: 20px;
        display: flex;
        align-items: center;
        gap: 12px;
        border-radius: 16px;
        border: 1px solid #fde68a;
        background: #fefce8;
        padding: 16px 20px;
        max-width: 480px;
      }

      .cod-noticebox__icon {
        flex: none;
      }

      .cod-noticebox__text {
        margin: 0;
        font-size: 13px;
        font-weight: 600;
        color: #92400e;
        text-align: left;
      }

      /* ILLUSTRATION */

      .cod-illustration {
        display: none;
        flex: none;
        width: 220px;
      }

      @media (min-width: 768px) {
        .cod-illustration {
          display: block;
        }
      }

      .cod-illustration__svg {
        width: 100%;
        height: auto;
      }

      /* AMOUNT TO PAY */

      .cod-amountbox {
        margin-top: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        border-radius: 16px;
        background: #eff6ff;
        padding: 20px 24px;
      }

      .cod-amountbox__left {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .cod-amountbox__iconwrap {
        flex: none;
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: #dbeafe;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .cod-amountbox__label {
        font-size: 14px;
        color: #475569;
      }

      .cod-amountbox__value {
        font-size: 26px;
        font-weight: 800;
        color: #2563eb;
      }

      /* CUSTOMER INFO */

      .cod-infobox {
        margin-top: 20px;
        border-radius: 16px;
        border: 1px solid #e2e8f0;
        padding: 20px;
      }

      .cod-infobox__head {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .cod-infobox__iconwrap {
        flex: none;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        background: #eff6ff;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .cod-infobox__title {
        margin: 0;
        font-size: 15px;
        font-weight: 700;
        color: #0f172a;
      }

      .cod-infolist {
        margin-top: 14px;
      }

      .cod-inforow {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 0;
        border-bottom: 1px dashed #e2e8f0;
        font-size: 14px;
      }

      .cod-inforow--last {
        border-bottom: none;
      }

      .cod-inforow__label {
        color: #64748b;
      }

      .cod-inforow__value {
        margin-left: 2px;
        font-weight: 700;
        color: #1e293b;
      }

      /* ERROR */

      .cod-errorbox {
        margin-top: 20px;
        border-radius: 16px;
        border: 1px solid #fecaca;
        background: #fef2f2;
        padding: 14px 18px;
      }

      .cod-errorbox p {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
        color: #dc2626;
      }

      /* CONFIRM BUTTON */

      .cod-confirmbtn {
        margin-top: 28px;
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: center;
        gap: 10px;
        border-radius: 16px;
        border: none;
        cursor: pointer;
        background: #2563eb;
        padding: 18px 24px;
        font-size: 15px;
        font-weight: 700;
        color: #fff;
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.2);
        transition: background-color 0.15s ease;
      }

      .cod-confirmbtn:hover {
        background: #1d4ed8;
      }

      .cod-confirmbtn--disabled {
        cursor: not-allowed;
        background: #93c5fd;
      }

      .cod-confirmbtn--disabled:hover {
        background: #93c5fd;
      }

      .cod-footnote {
        margin: 16px 0 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        text-align: center;
        font-size: 13px;
        color: #64748b;
      }
    `}</style>
  );
}