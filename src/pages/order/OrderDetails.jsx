import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Package,
  CreditCard,
  MapPin,
  Phone,
  User,
  Printer,
  Loader2,
  CheckCircle2,
  Wallet,
  Clock,
} from "lucide-react";

import Navbar from "../../components/navbar/Navbar";
import api from "../../services/api";

export default function OrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch order
  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: {
            from: `/orders/${id}`,
          },
        });

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/orders/${id}`);

        setOrder(response.data.order);
      } catch (error) {
        console.error("Order details error:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login", {
            state: {
              from: `/orders/${id}`,
            },
          });

          return;
        }

        setError(
          error.response?.data?.message || "Unable to load order details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);

  // Boolean
  const isTrueValue = (value) => {
    return (
      value === true ||
      value === 1 ||
      value === "1" ||
      value === "true" ||
      value === "yes" ||
      value === "received"
    );
  };

  // Parse notes
  const getParsedNotes = () => {
    if (!order?.notes) {
      return {};
    }

    if (typeof order.notes === "object") {
      return order.notes;
    }

    try {
      return JSON.parse(order.notes);
    } catch (error) {
      return {};
    }
  };

  // Payment method type
  const getPaymentMethodType = () => {
    if (!order) {
      return "";
    }

    const notes = getParsedNotes();

    const method =
      order.payment_method ||
      order.paymentMethod ||
      notes.payment_method ||
      notes.paymentMethod ||
      "";

    const normalized = String(method).toLowerCase().trim();

    if (
      normalized === "cod" ||
      normalized === "cash" ||
      normalized === "cash_on_delivery" ||
      normalized === "cash on delivery"
    ) {
      return "cod";
    }

    if (
      normalized === "online" ||
      normalized === "card" ||
      normalized === "online_payment" ||
      normalized === "online banking" ||
      normalized === "online_banking"
    ) {
      return "online";
    }

    return normalized;
  };

  // Payment method label
  const getPaymentMethod = () => {
    const type = getPaymentMethodType();

    if (type === "cod") {
      return "Cash on Delivery";
    }

    if (type === "online") {
      return "Online Banking";
    }

    return type || "Unknown";
  };

  // Payment state
  const getDisplayPaymentStatus = () => {
    if (!order) {
      return "unpaid";
    }

    const paymentStatus = String(order.payment_status || "")
      .toLowerCase()
      .trim();

    const paymentMethodType = getPaymentMethodType();
    const notes = getParsedNotes();

    const technicianReceived = isTrueValue(order.technician_received);

    const adminReceived = isTrueValue(
      order.admin_received ??
        order.adminReceived ??
        notes.admin_received ??
        notes.adminReceived
    );

    // Refunded
    if (paymentStatus === "refunded") {
      return "refunded";
    }

    // Already complete
    if (
      paymentStatus === "paid" ||
      paymentStatus === "received" ||
      paymentStatus === "complete" ||
      paymentStatus === "completed"
    ) {
      return "complete";
    }

    // COD complete after technician receives cash
    if (paymentMethodType === "cod" && technicianReceived) {
      return "complete";
    }

    // Online complete after admin receives payment
    if (paymentMethodType === "online" && adminReceived) {
      return "complete";
    }

    // Failed
    if (
      paymentStatus === "failed" ||
      paymentStatus === "cancelled" ||
      paymentStatus === "canceled"
    ) {
      return "failed";
    }

    return "unpaid";
  };

  // Date format
  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  // Order status
  const getDisplayOrderStatus = () => {
    if (!order) {
      return "pending";
    }

    const paymentStatus = String(order.payment_status || "")
      .toLowerCase()
      .trim();

    if (paymentStatus === "refunded") {
      return "refunded";
    }

    return String(order.order_status || "pending").toLowerCase();
  };

  // Order status style
  const getOrderStatusStyle = (status) => {
    switch (status) {
      case "confirmed":
        return "ods-badge--blue";

      case "processing":
        return "ods-badge--indigo";

      case "assigned":
        return "ods-badge--purple";

      case "completed":
        return "ods-badge--green";

      case "refunded":
        return "ods-badge--purple";

      case "cancelled":
        return "ods-badge--red";

      default:
        return "ods-badge--amber";
    }
  };

  // Order status label
  const getOrderStatusLabel = (status) => {
    switch (status) {
      case "confirmed":
        return "Confirmed";

      case "processing":
        return "Processing";

      case "assigned":
        return "Assigned";

      case "completed":
        return "Completed";

      case "refunded":
        return "Refunded";

      case "cancelled":
        return "Cancelled";

      case "started":
        return "Started";

      case "pending":
        return "Pending";

      default:
        return status
          ? status.charAt(0).toUpperCase() + status.slice(1)
          : "Pending";
    }
  };

  // Payment status style
  const getPaymentStatusStyle = (status) => {
    switch (status) {
      case "complete":
        return "ods-badge--green";

      case "failed":
        return "ods-badge--red";

      case "refunded":
        return "ods-badge--purple";

      case "unpaid":
      default:
        return "ods-badge--amber";
    }
  };

  // Payment status label
  const getPaymentStatusLabel = (status) => {
    switch (status) {
      case "complete":
        return "Complete";

      case "failed":
        return "Failed";

      case "refunded":
        return "Refunded";

      case "unpaid":
      default:
        return "Unpaid";
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="ods-page">
        <Styles />

        <Navbar />

        <div className="ods-loadingwrap">
          <div className="ods-loadinginner">
            <Loader2 size={36} className="ods-spinner" />

            <p className="ods-loadingtext">
              Loading order details...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error
  if (error || !order) {
    return (
      <div className="ods-page">
        <Styles />

        <Navbar />

        <main className="ods-errormain">
          <div className="ods-errorcard">
            <div className="ods-errorcard__iconwrap">
              <Package size={30} className="ods-icon-red" />
            </div>

            <h1 className="ods-errorcard__title">
              Order Not Found
            </h1>

            <p className="ods-errorcard__desc">
              {error || "We couldn't find this order."}
            </p>

            <button
              type="button"
              onClick={() => navigate("/my-orders")}
              className="ods-btn ods-btn--blue"
            >
              <ArrowLeft size={17} />
              Back to My Orders
            </button>
          </div>
        </main>
      </div>
    );
  }

  const customer = order.customer || {};

  const notes = getParsedNotes();

  const totalAmount = Number(
    order.total_amount ??
      order.totalAmount ??
      order.total ??
      0
  );

  // Order price breakdown: use saved order values first.
  const moneyValue = (...values) => {
    for (const value of values) {
      if (value == null || value === "" || typeof value === "boolean") continue;
      const number = Number(value);
      if (Number.isFinite(number) && number >= 0) return number;
    }
    return null;
  };
  const roundMoney = (value) => Math.round((value + Number.EPSILON) * 100) / 100;
  const formatMoney = (value) => value == null ? "Not available" :
    `৳${value.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
  const items = Array.isArray(order.items) ? order.items : [];
  const itemAmounts = items.map((item) => {
    const price = moneyValue(item.unit_price, item.unitPrice, item.price);
    const qty = moneyValue(item.quantity);
    return moneyValue(item.subtotal, item.total,
      price !== null && qty !== null ? price * qty : null);
  });
  const subtotalAmount = moneyValue(order.subtotal, order.sub_total, notes?.subtotal,
    items.length && itemAmounts.every(value => value !== null)
      ? roundMoney(itemAmounts.reduce((sum, value) => sum + value, 0)) : null);
  let vatRate = moneyValue(order.vat_rate, order.vatRate, notes?.vat_rate, notes?.vatRate);
  let vatAmount = moneyValue(order.vat_amount, order.vatAmount, notes?.vat_amount, notes?.vatAmount);
  let deliveryCharge = moneyValue(order.delivery_charge, order.delivery_fee, order.deliveryFee,
    notes?.delivery_charge, notes?.delivery_fee, notes?.deliveryFee, notes?.delivery?.fee);
  // Recover a missing component only when the other components are known.
  if (subtotalAmount !== null) {
    if (vatAmount === null && deliveryCharge !== null) {
      const remainder = roundMoney(totalAmount - subtotalAmount - deliveryCharge);
      if (remainder >= 0) vatAmount = remainder;
    }
    if (vatAmount === null && vatRate !== null) {
      vatAmount = roundMoney(subtotalAmount * vatRate / 100);
    }
    if (deliveryCharge === null && vatAmount !== null) {
      const remainder = roundMoney(totalAmount - subtotalAmount - vatAmount);
      if (remainder >= 0) deliveryCharge = remainder;
    }
  }
  // Legacy demo orders: infer the split only if it matches the known checkout fee schedule.
  let estimatedBreakdown = false;
  if (subtotalAmount !== null && vatAmount === null && deliveryCharge === null && items.length) {
    const quantity = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);
    const inside = quantity <= 10 ? 80 : quantity <= 20 ? 100 : quantity <= 30 ? 120 : 150;
    const outside = quantity <= 2 ? 100 : quantity <= 5 ? 150 : quantity <= 10 ? 200 : 250;
    const remainder = roundMoney(totalAmount - subtotalAmount);
    const demoVat = roundMoney(subtotalAmount * 0.05);
    const inferredFee = roundMoney(remainder - demoVat);
    // Do not confuse an old VAT-free order with a VAT-inclusive order.
    if (quantity > 0 && [inside, outside].includes(inferredFee) && ![inside, outside].includes(remainder)) {
      vatAmount = demoVat;
      vatRate = 5;
      deliveryCharge = inferredFee;
      estimatedBreakdown = true;
    }
  }

  const paymentMethod = getPaymentMethod();

  const paymentMethodType = getPaymentMethodType();

  const displayPaymentStatus = getDisplayPaymentStatus();

  const displayOrderStatus = getDisplayOrderStatus();

  const customerName =
    customer.name ||
    order.customer_name ||
    order.name ||
    "-";

  const customerPhone =
    customer.phone ||
    order.phone ||
    notes.phone ||
    "-";

  const customerAddress =
    customer.address ||
    order.address ||
    order.delivery_address ||
    order.deliveryAddress ||
    notes.address ||
    notes.delivery_address ||
    notes.delivery_location ||
    "-";

  const handlePrintInvoice = () => {
    navigate("/invoice", {
      state: {
        order,
      },
    });
  };

  return (
    <div className="ods-page">
      <Styles />

      <Navbar />

      <main className="ods-main">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/my-orders")}
          className="ods-backlink"
        >
          <ArrowLeft size={17} />
          Back to My Orders
        </button>

        {/* Order Header */}
        <section className="ods-card ods-headercard">
          <div className="ods-headercard__inner">
            <div className="ods-headercard__row">
              <div>
                <div className="ods-headertags">
                  <span className="ods-orderdetailstag">
                    <Package size={17} />
                    Order Details
                  </span>

                  <span className="ods-ordernumtag">
                    {order.order_number || `Order #${order.id}`}
                  </span>
                </div>

                <h1 className="ods-pagetitle">
                  Order Details
                </h1>

                <p className="ods-placedtext">
                  Placed on {formatDate(order.created_at)}
                </p>
              </div>

              {/* Status */}
              <div className="ods-statusrow">
                <span
                  className={`ods-badge ${getOrderStatusStyle(
                    displayOrderStatus
                  )}`}
                >
                  {displayOrderStatus === "refunded" ? (
                    <CreditCard size={16} />
                  ) : displayOrderStatus === "completed" ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <Clock size={16} />
                  )}

                  {getOrderStatusLabel(displayOrderStatus)}
                </span>

                <span
                  className={`ods-badge ${getPaymentStatusStyle(
                    displayPaymentStatus
                  )}`}
                >
                  <CreditCard size={16} />

                  {getPaymentStatusLabel(displayPaymentStatus)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Delivery + Payment */}
        <section className="ods-grid2">
          {/* Delivery Information */}
          <div className="ods-card ods-infopanel">
            <div className="ods-infopanel__head">
              <div className="ods-infopanel__iconwrap ods-infopanel__iconwrap--blue">
                <MapPin size={21} className="ods-icon-blue" />
              </div>

              <div>
                <h2 className="ods-infopanel__title">
                  Delivery Information
                </h2>

                <p className="ods-infopanel__subtitle">
                  Your delivery details
                </p>
              </div>
            </div>

            <div className="ods-detaillist">
              <div className="ods-detailrow">
                <User
                  size={18}
                  className="ods-detailrow__icon"
                />

                <div>
                  <p className="ods-detailrow__label">
                    Customer Name
                  </p>

                  <p className="ods-detailrow__value">
                    {customerName}
                  </p>
                </div>
              </div>

              <div className="ods-detailrow">
                <Phone
                  size={18}
                  className="ods-detailrow__icon"
                />

                <div>
                  <p className="ods-detailrow__label">
                    Phone Number
                  </p>

                  <p className="ods-detailrow__value">
                    {customerPhone}
                  </p>
                </div>
              </div>

              <div className="ods-detailrow">
                <MapPin
                  size={18}
                  className="ods-detailrow__icon"
                />

                <div>
                  <p className="ods-detailrow__label">
                    Delivery Address
                  </p>

                  <p className="ods-detailrow__value ods-detailrow__value--wrap">
                    {customerAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Information */}
          <div className="ods-card ods-infopanel">
            <div className="ods-infopanel__head">
              <div className="ods-infopanel__iconwrap ods-infopanel__iconwrap--green">
                {paymentMethodType === "cod" ? (
                  <Wallet
                    size={21}
                    className="ods-icon-green"
                  />
                ) : (
                  <CreditCard
                    size={21}
                    className="ods-icon-green"
                  />
                )}
              </div>

              <div>
                <h2 className="ods-infopanel__title">
                  Payment Information
                </h2>

                <p className="ods-infopanel__subtitle">
                  Payment details for this order
                </p>
              </div>
            </div>

            <div className="ods-paymentlist">
              <div className="ods-paymentrow">
                <span className="ods-paymentrow__label">
                  Payment Method
                </span>

                <span className="ods-paymentrow__value">
                  {paymentMethod}
                </span>
              </div>

              <div className="ods-paymentrow">
                <span className="ods-paymentrow__label">
                  Payment Status
                </span>

                <span
                  className={`ods-badge ods-badge--sm ${getPaymentStatusStyle(
                    displayPaymentStatus
                  )}`}
                >
                  {getPaymentStatusLabel(displayPaymentStatus)}
                </span>
              </div>

              <div className="ods-paymentrow ods-paymentrow--total">
                <span className="ods-paymentrow__totallabel">
                  Order Total
                </span>

                <span className="ods-paymentrow__totalvalue">
                  ৳{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Ordered Products */}
        <section className="ods-card ods-productscard">
          <div className="ods-productscard__head">
            <div className="ods-infopanel__iconwrap ods-infopanel__iconwrap--blue">
              <Package size={21} className="ods-icon-blue" />
            </div>

            <div>
              <h2 className="ods-infopanel__title">
                Ordered Products
              </h2>

              <p className="ods-infopanel__subtitle">
                Products included in this order
              </p>
            </div>
          </div>

          <div className="ods-productslist">
            {order.items?.map((item) => {
              const product = item.product || {};

              const quantity = Number(
                item.quantity || 0
              );

              const unitPrice = Number(
                item.unit_price ??
                  item.unitPrice ??
                  0
              );

              const subtotal = Number(
                item.subtotal ??
                  item.total ??
                  unitPrice * quantity
              );

              const productImage = product.image
                ? `http://127.0.0.1:8003/uploads/products/${product.image}`
                : null;

              return (
                <div
                  key={item.id}
                  className="ods-productrow"
                >
                  {/* Product Info */}
                  <div className="ods-productinfo">
                    <div className="ods-productimg">
                      {productImage ? (
                        <img
                          src={productImage}
                          alt={product.name || "Product"}
                          className="ods-productimg__img"
                          onError={(event) => {
                            event.currentTarget.style.display =
                              "none";
                          }}
                        />
                      ) : (
                        <div className="ods-productimg__placeholder">
                          <Package
                            size={28}
                            className="ods-icon-muted"
                          />
                        </div>
                      )}
                    </div>

                    <div className="ods-productdetails">
                      <h3 className="ods-productdetails__name">
                        {product.name || "Product"}
                      </h3>

                      <div className="ods-productdetails__meta">
                        

                        <span>
                          Quantity:{" "}
                          <strong>
                            {quantity}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="ods-productprice">
                    <div>
                      <p className="ods-productprice__label">
                        Unit Price
                      </p>

                      <p className="ods-productprice__value">
                        ৳{unitPrice.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="ods-productprice__label">
                        Subtotal
                      </p>

                      <p className="ods-productprice__subtotal">
                        ৳{subtotal.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Order Summary */}
        <section className="ods-card ods-summarycard">
          <div className="ods-summarycard__band">
            <h2 className="ods-summarycard__title">
              Order Summary
            </h2>

            <p className="ods-summarycard__subtitle">
              Payment and delivery breakdown
            </p>
          </div>

          <div className="ods-summarycard__body">
            <div className="ods-summarylist">
              <div className="ods-summaryrow">
                <span className="ods-summaryrow__label">Subtotal</span>
                <span className="ods-summaryrow__value">{formatMoney(subtotalAmount)}</span>
              </div>
              <div className="ods-summaryrow">
                <span className="ods-summaryrow__label">VAT{vatRate !== null ? ` (${vatRate}%)` : ""}</span>
                <span className="ods-summaryrow__value">{formatMoney(vatAmount)}</span>
              </div>
              <div className="ods-summaryrow">
                <span className="ods-summaryrow__label">Delivery Charge</span>
                <span className="ods-summaryrow__value">{formatMoney(deliveryCharge)}</span>
              </div>
              {estimatedBreakdown && (
                <small className="ods-summaryrow__label">Estimated tax and delivery charges.</small>
              )}

              <div className="ods-summarytotal">
                <span className="ods-summarytotal__label">
                  Total
                </span>

                <span className="ods-summarytotal__value">
                  ৳{totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="ods-actions">
          <button
            type="button"
            onClick={() => navigate("/my-orders")}
            className="ods-btn ods-btn--ghost"
          >
            <ArrowLeft size={17} />
            Back to My Orders
          </button>

          <button
            type="button"
            onClick={handlePrintInvoice}
            className="ods-btn ods-btn--blue"
          >
            <Printer size={18} />
            Print Invoice
          </button>
        </div>
      </main>
    </div>
  );
}

// CSS
function Styles() {
  return (
    <style>{`
      * {
        box-sizing: border-box;
      }

      .ods-page {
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

      .ods-icon-blue {
        color: #2563eb;
      }

      .ods-icon-green {
        color: #16a34a;
      }

      .ods-icon-red {
        color: #ef4444;
      }

      .ods-icon-muted {
        color: #94a3b8;
      }

      .ods-text-green {
        color: #16a34a;
      }

      /* Loading */

      .ods-loadingwrap {
        min-height: calc(100vh - 84px);
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ods-loadinginner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
      }

      .ods-spinner {
        color: #2563eb;
        animation: ods-spin 1s linear infinite;
      }

      @keyframes ods-spin {
        to {
          transform: rotate(360deg);
        }
      }

      .ods-loadingtext {
        font-size: 14px;
        font-weight: 500;
        color: #64748b;
      }

      /* Error */

      .ods-errormain {
        max-width: 800px;
        margin: 0 auto;
        padding: 40px 16px;
      }

      @media (min-width: 640px) {
        .ods-errormain {
          padding: 40px 24px;
        }
      }

      .ods-errorcard {
        border-radius: 26px;
        border: 1px solid #fecaca;
        background: #fff;
        padding: 32px;
        text-align: center;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }

      .ods-errorcard__iconwrap {
        margin: 0 auto;
        width: 64px;
        height: 64px;
        border-radius: 999px;
        background: #fef2f2;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ods-errorcard__title {
        margin: 20px 0 0;
        font-size: 20px;
        font-weight: 800;
        color: #0f172a;
      }

      .ods-errorcard__desc {
        margin: 8px 0 0;
        font-size: 14px;
        color: #64748b;
      }

      /* Main */

      .ods-main {
        max-width: 1200px;
        margin: 0 auto;
        padding: 28px 16px;
      }

      @media (min-width: 640px) {
        .ods-main {
          padding: 36px 24px;
        }
      }

      @media (min-width: 1024px) {
        .ods-main {
          padding: 36px 32px;
        }
      }

      .ods-backlink {
        margin-bottom: 24px;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border: none;
        background: transparent;
        padding: 0;
        font-size: 14px;
        font-weight: 700;
        color: #2563eb;
        transition: color 0.15s ease;
      }

      .ods-backlink:hover {
        color: #1d4ed8;
      }

      .ods-card {
        overflow: hidden;
        border-radius: 26px;
        border: 1px solid #e2e8f0;
        background: #fff;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }

      /* Header */

      .ods-headercard__inner {
        padding: 24px;
      }

      @media (min-width: 640px) {
        .ods-headercard__inner {
          padding: 32px;
        }
      }

      .ods-headercard__row {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      @media (min-width: 1024px) {
        .ods-headercard__row {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
        }
      }

      .ods-headertags {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
      }

      .ods-orderdetailstag {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border-radius: 12px;
        background: #2563eb;
        padding: 8px 16px;
        font-size: 14px;
        font-weight: 800;
        color: #fff;
      }

      .ods-ordernumtag {
        font-size: 14px;
        font-weight: 700;
        color: #475569;
      }

      .ods-pagetitle {
        margin: 16px 0 0;
        font-size: 26px;
        font-weight: 800;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .ods-pagetitle {
          font-size: 32px;
        }
      }

      .ods-placedtext {
        margin: 8px 0 0;
        font-size: 14px;
        color: #64748b;
      }

      .ods-statusrow {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }

      .ods-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        border-radius: 999px;
        border: 1px solid;
        padding: 8px 16px;
        font-size: 14px;
        font-weight: 700;
      }

      .ods-badge--sm {
        padding: 4px 12px;
        font-size: 12px;
        gap: 0;
      }

      .ods-badge--blue {
        border-color: #bfdbfe;
        background: #eff6ff;
        color: #1d4ed8;
      }

      .ods-badge--indigo {
        border-color: #c7d2fe;
        background: #eef2ff;
        color: #4338ca;
      }

      .ods-badge--purple {
        border-color: #e9d5ff;
        background: #faf5ff;
        color: #7e22ce;
      }

      .ods-badge--green {
        border-color: #bbf7d0;
        background: #f0fdf4;
        color: #15803d;
      }

      .ods-badge--red {
        border-color: #fecaca;
        background: #fef2f2;
        color: #b91c1c;
      }

      .ods-badge--amber {
        border-color: #fde68a;
        background: #fffbeb;
        color: #b45309;
      }

      /* Grid */

      .ods-grid2 {
        margin-top: 24px;
        display: grid;
        grid-template-columns: 1fr;
        gap: 24px;
      }

      @media (min-width: 1024px) {
        .ods-grid2 {
          grid-template-columns: 1fr 1fr;
        }
      }

      .ods-infopanel {
        padding: 24px;
      }

      .ods-infopanel__head {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .ods-infopanel__iconwrap {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ods-infopanel__iconwrap--blue {
        background: #eff6ff;
      }

      .ods-infopanel__iconwrap--green {
        background: #f0fdf4;
      }

      .ods-infopanel__title {
        margin: 0;
        font-size: 16px;
        font-weight: 800;
        color: #0f172a;
      }

      .ods-infopanel__subtitle {
        margin: 0;
        font-size: 12px;
        color: #94a3b8;
      }

      .ods-detaillist {
        margin-top: 24px;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .ods-detailrow {
        display: flex;
        gap: 12px;
      }

      .ods-detailrow__icon {
        margin-top: 2px;
        flex: none;
        color: #94a3b8;
      }

      .ods-detailrow__label {
        margin: 0;
        font-size: 12px;
        color: #94a3b8;
      }

      .ods-detailrow__value {
        margin: 4px 0 0;
        font-weight: 600;
        color: #1e293b;
      }

      .ods-detailrow__value--wrap {
        line-height: 1.5;
      }

      /* Payment */

      .ods-paymentlist {
        margin-top: 24px;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .ods-paymentrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }

      .ods-paymentrow__label {
        font-size: 14px;
        color: #64748b;
      }

      .ods-paymentrow__value {
        text-align: right;
        font-size: 14px;
        font-weight: 700;
        color: #1e293b;
      }

      .ods-paymentrow--total {
        border-top: 1px solid #f1f5f9;
        padding-top: 20px;
      }

      .ods-paymentrow__totallabel {
        font-size: 14px;
        font-weight: 600;
        color: #475569;
      }

      .ods-paymentrow__totalvalue {
        font-size: 20px;
        font-weight: 800;
        color: #2563eb;
      }

      /* Products */

      .ods-productscard {
        margin-top: 24px;
      }

      .ods-productscard__head {
        display: flex;
        align-items: center;
        gap: 12px;
        border-bottom: 1px solid #f1f5f9;
        padding: 24px;
      }

      .ods-productslist {
        width: 100%;
      }

      .ods-productrow {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 20px;
        border-bottom: 1px solid #f1f5f9;
      }

      .ods-productrow:last-child {
        border-bottom: none;
      }

      @media (min-width: 640px) {
        .ods-productrow {
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          padding: 24px;
        }
      }

      .ods-productinfo {
        display: flex;
        min-width: 0;
        align-items: center;
        gap: 16px;
      }

      .ods-productimg {
        flex: none;
        width: 80px;
        height: 80px;
        overflow: hidden;
        border-radius: 12px;
        border: 1px solid #e2e8f0;
        background: #f1f5f9;
      }

      .ods-productimg__img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .ods-productimg__placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .ods-productdetails {
        min-width: 0;
      }

      .ods-productdetails__name {
        margin: 0;
        overflow: hidden;
        text-overflow: ellMobileis;
        white-space: nowrap;
        font-size: 16px;
        font-weight: 800;
        color: #1e293b;
      }

      .ods-productdetails__meta {
        margin-top: 8px;
        display: flex;
        flex-wrap: wrap;
        gap: 8px 16px;
        font-size: 12px;
        color: #64748b;
      }

      .ods-productdetails__meta strong {
        color: #334155;
      }

      .ods-productprice {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 32px;
      }

      @media (min-width: 640px) {
        .ods-productprice {
          justify-content: flex-end;
        }
      }

      .ods-productprice__label {
        margin: 0;
        font-size: 12px;
        color: #94a3b8;
      }

      .ods-productprice__value {
        margin: 4px 0 0;
        font-weight: 700;
        color: #334155;
      }

      .ods-productprice__subtotal {
        margin: 4px 0 0;
        font-size: 18px;
        font-weight: 800;
        color: #2563eb;
      }

      /* Summary */

      .ods-summarycard {
        margin-top: 24px;
      }

      .ods-summarycard__band {
        background: linear-gradient(
          to right,
          #fffbeb,
          #fefce8
        );
        padding: 24px 28px;
      }

      .ods-summarycard__title {
        margin: 0;
        font-size: 18px;
        font-weight: 800;
        color: #0f172a;
      }

      .ods-summarycard__subtitle {
        margin: 4px 0 0;
        font-size: 12px;
        color: #94a3b8;
      }

      .ods-summarycard__body {
        padding: 24px 28px;
      }

      .ods-summarylist {
        max-width: 480px;
        margin-left: auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .ods-summaryrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
      }

      .ods-summaryrow__label {
        color: #64748b;
      }

      .ods-summaryrow__value {
        font-weight: 600;
        color: #1e293b;
      }

      .ods-summarytotal {
        border-top: 1px solid #f1f5f9;
        padding-top: 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .ods-summarytotal__label {
        font-size: 18px;
        font-weight: 800;
        color: #0f172a;
      }

      .ods-summarytotal__value {
        font-size: 24px;
        font-weight: 800;
        color: #2563eb;
      }

      /* Actions */

      .ods-actions {
        margin-top: 24px;
        display: flex;
        flex-direction: column-reverse;
        gap: 12px;
      }

      @media (min-width: 640px) {
        .ods-actions {
          flex-direction: row;
          justify-content: flex-end;
        }
      }

      .ods-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        border-radius: 12px;
        padding: 14px 24px;
        font-size: 14px;
        font-weight: 700;
        border: none;
        transition: all 0.15s ease;
      }

      .ods-btn--ghost {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #334155;
      }

      .ods-btn--ghost:hover {
        border-color: #93c5fd;
        background: #eff6ff;
        color: #2563eb;
      }

      .ods-btn--blue {
        background: #2563eb;
        color: #fff;
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.2);
      }

      .ods-btn--blue:hover {
        background: #1d4ed8;
      }
    `}</style>
  );
}