import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Printer,
  CheckCircle2,
  Package,
  FileText,
  Hash,
  Calendar,
  User,
  CreditCard,
  ShoppingCart,
  ShieldCheck,
  AlertCircle,
  Wallet,
  Loader2,
} from "lucide-react";

import api from "../../services/api";

export default function Invoice() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
  const parseNotes = (notes) => {
    if (!notes) return {};

    if (typeof notes === "object") {
      return notes;
    }

    try {
      return JSON.parse(notes);
    } catch (error) {
      return {};
    }
  };

  // Payment method
  const getPaymentMethodType = (currentOrder) => {
    if (!currentOrder) return "";

    const notes = parseNotes(currentOrder.notes);

    const method =
      currentOrder.payment_method ||
      currentOrder.paymentMethod ||
      notes.payment_method ||
      notes.paymentMethod ||
      "";

    const value = String(method).toLowerCase().trim();

    if (
      value === "cod" ||
      value === "cash" ||
      value === "cash_on_delivery" ||
      value === "cash on delivery"
    ) {
      return "cod";
    }

    if (
      value === "online" ||
      value === "card" ||
      value === "online_payment" ||
      value === "online banking" ||
      value === "online_banking"
    ) {
      return "online";
    }

    return value;
  };

  // Payment label
  const getPaymentMethodLabel = (method) => {
    if (method === "cod") {
      return "Cash on Delivery";
    }

    if (method === "online") {
      return "Online Payment";
    }

    return method || "Unknown";
  };

  // Payment status
  const getDisplayPaymentStatus = (currentOrder) => {
    if (!currentOrder) return "unpaid";

    const paymentStatus = String(
      currentOrder.payment_status ||
        currentOrder.paymentStatus ||
        ""
    )
      .toLowerCase()
      .trim();

    const method = getPaymentMethodType(currentOrder);
    const notes = parseNotes(currentOrder.notes);

    const technicianReceived = isTrueValue(
      currentOrder.technician_received ??
        currentOrder.technicianReceived
    );

    const adminReceived = isTrueValue(
      currentOrder.admin_received ??
        currentOrder.adminReceived ??
        notes.admin_received ??
        notes.adminReceived
    );

    // Refunded
    if (paymentStatus === "refunded") {
      return "refunded";
    }

    // Failed
    if (
      paymentStatus === "failed" ||
      paymentStatus === "cancelled"
    ) {
      return "failed";
    }

    // COD complete when technician receives cash
    if (method === "cod" && technicianReceived) {
      return "complete";
    }

    // Online complete when admin receives payment
    if (method === "online" && adminReceived) {
      return "complete";
    }

    // Existing complete values
    if (
      paymentStatus === "paid" ||
      paymentStatus === "received" ||
      paymentStatus === "complete" ||
      paymentStatus === "completed"
    ) {
      return "complete";
    }

    return "unpaid";
  };

  // Status label
  const getPaymentStatusLabel = (status) => {
    switch (status) {
      case "complete":
        return "Complete";

      case "refunded":
        return "Refunded";

      case "failed":
        return "Failed";

      default:
        return "Unpaid";
    }
  };

  // Fetch order
  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: {
            from: id ? `/invoice/${id}` : "/invoice",
          },
        });

        return;
      }

      try {
        setLoading(true);
        setError("");

        // Order Details page 
        const stateOrder = location.state?.order;

        if (stateOrder) {
          setOrder(stateOrder);
        }

        // Actual order id
        const orderId =
          stateOrder?.id ||
          stateOrder?.order_id ||
          stateOrder?.orderId ||
          id;

        if (!orderId) {
          setError("Order information was not found.");
          return;
        }

        // Latest order data API 
        const response = await api.get(`/orders/${orderId}`);

        if (response.data?.order) {
          setOrder(response.data.order);
        } else if (stateOrder) {
          setOrder(stateOrder);
        } else {
          setError("Unable to load order information.");
        }
      } catch (error) {
        console.error("Invoice order error:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login", {
            state: {
              from: id ? `/invoice/${id}` : "/invoice",
            },
          });

          return;
        }

        // State order 
        if (location.state?.order) {
          setOrder(location.state.order);
        } else {
          setError(
            error.response?.data?.message ||
              "Unable to load invoice."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, location.state, navigate]);

  // Loading
  if (loading) {
    return (
      <div className="inv-loading">
        <Loader2 size={34} className="inv-loading__spinner" />
        <p>Loading invoice...</p>
        <PrintStyles />
      </div>
    );
  }

  // Error
  if (!order || error) {
    return (
      <div className="inv-errorpage">
        <PrintStyles />

        <div className="inv-errorcard">
          <div className="inv-errorcard__icon">
            <AlertCircle size={30} />
          </div>

          <h2>Invoice Not Found</h2>

          <p>{error || "Unable to load invoice information."}</p>

          <button
            type="button"
            onClick={() => navigate("/my-orders")}
            className="inv-backbtn"
          >
            <ArrowLeft size={17} />
            Back to My Orders
          </button>
        </div>
      </div>
    );
  }

  const notes = parseNotes(order.notes);

  const customer = order.customer || {};

  const paymentMethodType = getPaymentMethodType(order);
  const paymentMethod = getPaymentMethodLabel(paymentMethodType);

  const paymentStatus = getDisplayPaymentStatus(order);
  const paymentStatusLabel =
    getPaymentStatusLabel(paymentStatus);

  const orderId =
    order.order_number ||
    order.orderNumber ||
    order.id ||
    "-";

  const invoiceNumber =
    order.invoice_number ||
    order.invoiceNumber ||
    `INV-${String(order.id || orderId).replace(
      "NEXO-",
      ""
    )}`;

  const orderDate = order.created_at
    ? new Date(order.created_at)
    : new Date();

  const formattedDate = orderDate.toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const customerName =
    customer.name ||
    order.customer_name ||
    notes.name ||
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
    notes.address ||
    "-";

  const items = Array.isArray(order.items)
    ? order.items
    : [];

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
  const itemAmounts = items.map((item) => {
    const price = moneyValue(item.unit_price, item.unitPrice, item.price);
    const qty = moneyValue(item.quantity);
    return moneyValue(item.subtotal, item.total,
      price !== null && qty !== null ? price * qty : null);
  });
  const subtotalAmount = moneyValue(order.subtotal, order.sub_total, order.subTotal, notes?.subtotal,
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

  const transactionId =
    order.transaction_id ||
    order.transactionId ||
    notes.transaction_id ||
    notes.transactionId ||
    null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="inv-page">
      <PrintStyles />

      {/* ACTION BAR */}
      <div className="invoice-actions inv-actionbar">
        <div className="inv-actionbar__inner">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inv-backbtn"
          >
            <ArrowLeft size={17} />
            Back to Order
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inv-printbtn"
          >
            <Printer size={17} />
            Print Invoice
          </button>
        </div>
      </div>

      {/* INVOICE */}
      <main className="inv-main">
        <div className="invoice-paper inv-paper">

          {/* HEADER */}
          <div className="inv-head">
            <div className="inv-head__row">

              {/* BRAND */}
              <div className="inv-brand">
                <div className="inv-brand__top">
                  <div className="inv-brand__iconwrap">
                    <Package
                      size={22}
                      className="inv-icon-blue"
                    />
                  </div>

                  <div>
                    <h1 className="inv-brand__name">
                      NEXORA
                    </h1>

                    <p className="inv-brand__sub">
                      Mobile &amp; Electroniccs
                    </p>
                  </div>
                </div>

                <p className="inv-brand__desc">
                  Mobile and Electronics
                </p>
              </div>

              {/* INVOICE DETAILS */}
              <div className="inv-details">
                <h2 className="inv-details__title">
                  INVOICE
                </h2>

                <div className="inv-details__list">

                  <div className="inv-details__row">
                    <span className="inv-details__iconwrap">
                      <FileText
                        size={13}
                        className="inv-icon-blue"
                      />
                    </span>

                    <span className="inv-details__label">
                      Invoice No:
                    </span>

                    <span className="inv-details__value inv-text-blue">
                      {invoiceNumber}
                    </span>
                  </div>

                  <div className="inv-details__row">
                    <span className="inv-details__iconwrap">
                      <Hash
                        size={13}
                        className="inv-icon-blue"
                      />
                    </span>

                    <span className="inv-details__label">
                      Order ID:
                    </span>

                    <span className="inv-details__value inv-text-blue">
                      {orderId}
                    </span>
                  </div>

                  <div className="inv-details__row">
                    <span className="inv-details__iconwrap">
                      <Calendar
                        size={13}
                        className="inv-icon-blue"
                      />
                    </span>

                    <span className="inv-details__label">
                      Date:
                    </span>

                    <span className="inv-details__value">
                      {formattedDate}
                    </span>
                  </div>

                </div>
              </div>
            </div>
          </div>

          {/* CUSTOMER + PAYMENT */}
          <div className="inv-grid2">

            {/* CUSTOMER */}
            <div className="inv-panel inv-panel--border-r">
              <div className="inv-panel__head">
                <div className="inv-panel__iconwrap">
                  <User size={17} color="#fff" />
                </div>

                <h3 className="inv-panel__title">
                  Bill To / Delivery To
                </h3>
              </div>

              <div className="inv-panel__body">
                <p className="inv-customer__name">
                  {customerName}
                </p>

                <p className="inv-customer__line">
                  {customerPhone}
                </p>

                <p className="inv-customer__line">
                  {customerAddress}
                </p>
              </div>
            </div>

            {/* PAYMENT */}
            <div className="inv-panel">
              <div className="inv-panel__head">
                <div className="inv-panel__iconwrap">
                  {paymentMethodType === "cod" ? (
                    <Wallet size={17} color="#fff" />
                  ) : (
                    <CreditCard size={17} color="#fff" />
                  )}
                </div>

                <h3 className="inv-panel__title">
                  Payment Information
                </h3>
              </div>

              <div className="inv-panel__body inv-paymentlist">

                <div className="inv-paymentrow">
                  <span className="inv-paymentrow__label">
                    Method
                  </span>

                  <span className="inv-paymentrow__value">
                    {paymentMethod}
                  </span>
                </div>

                <div className="inv-paymentrow">
                  <span className="inv-paymentrow__label">
                    Status
                  </span>

                  <span
                    className={`inv-statusbadge ${
                      paymentStatus === "complete"
                        ? "inv-statusbadge--paid"
                        : paymentStatus === "refunded"
                        ? "inv-statusbadge--refunded"
                        : paymentStatus === "failed"
                        ? "inv-statusbadge--failed"
                        : "inv-statusbadge--unpaid"
                    }`}
                  >
                    {paymentStatus === "complete" ? (
                      <CheckCircle2 size={13} />
                    ) : paymentStatus === "refunded" ? (
                      <CheckCircle2 size={13} />
                    ) : (
                      <AlertCircle size={13} />
                    )}

                    {paymentStatusLabel}
                  </span>
                </div>

                {transactionId && (
                  <div className="inv-paymentrow">
                    <span className="inv-paymentrow__label">
                      Transaction ID
                    </span>

                    <span className="inv-paymentrow__txid">
                      {transactionId}
                    </span>
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="inv-items">
            <div className="inv-items__head">
              <div className="inv-items__iconwrap">
                <ShoppingCart
                  size={17}
                  color="#fff"
                />
              </div>

              <h3 className="inv-items__title">
                Order Items
              </h3>
            </div>

            {/* DESKTOP TABLE */}
            <div className="inv-tablewrap">
              <table className="inv-table">
                <thead>
                  <tr>
                    <th className="inv-th inv-th--left">
                      Product
                    </th>

                   

                    <th className="inv-th inv-th--center">
                      Qty
                    </th>

                    <th className="inv-th inv-th--right">
                      Unit Price
                    </th>

                    <th className="inv-th inv-th--right">
                      Total
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item, index) => {
                    const product = item.product || {};

                    const quantity = Number(
                      item.quantity || 1
                    );

                    const unitPrice = Number(
                      item.unit_price ??
                        item.unitPrice ??
                        product.price ??
                        product.discount_price ??
                        0
                    );

                    const itemTotal = Number(
                      item.subtotal ??
                        item.total ??
                        unitPrice * quantity
                    );

                   

                    const name =
                      product.name ||
                      item.name ||
                      item.title ||
                      "Product";

                    return (
                      <tr
                        key={
                          item.id ||
                          item.product_id ||
                          index
                        }
                        className="inv-tr"
                      >
                        <td className="inv-td">
                          <p className="inv-td__name">
                            {name}
                          </p>
                        </td>

                        

                        <td className="inv-td inv-td--center">
                          {quantity}
                        </td>

                        <td className="inv-td inv-td--right">
                          ৳{unitPrice.toLocaleString()}
                        </td>

                        <td className="inv-td inv-td--right inv-td--bold">
                          ৳{itemTotal.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* MOBILE */}
            <div className="inv-mobileitems">
              {items.map((item, index) => {
                const product = item.product || {};

                const quantity = Number(
                  item.quantity || 1
                );

                const unitPrice = Number(
                  item.unit_price ??
                    item.unitPrice ??
                    product.price ??
                    product.discount_price ??
                    0
                );

                const itemTotal = Number(
                  item.subtotal ??
                    item.total ??
                    unitPrice * quantity
                );

                

                const name =
                  product.name ||
                  item.name ||
                  item.title ||
                  "Product";

                return (
                  <div
                    key={
                      item.id ||
                      item.product_id ||
                      index
                    }
                    className="inv-mobileitem"
                  >
                    <div className="inv-mobileitem__toprow">
                      <div className="inv-mobileitem__left">
                        <p className="inv-mobileitem__name">
                          {name}
                        </p>

                        
                      </div>

                      <p className="inv-mobileitem__total">
                        ৳{itemTotal.toLocaleString()}
                      </p>
                    </div>

                    <div className="inv-mobileitem__bottomrow">
                      <span>
                        Qty:{" "}
                        <strong>{quantity}</strong>
                      </span>

                      <span>
                        Unit Price:{" "}
                        <strong>
                          ৳{unitPrice.toLocaleString()}
                        </strong>
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* TOTALS */}
            <div className="inv-totalswrap">
              <div className="inv-totals">

                <div className="inv-totalrow">
                  <span className="inv-totalrow__label">Subtotal</span>
                  <span className="inv-totalrow__value">{formatMoney(subtotalAmount)}</span>
                </div>
                <div className="inv-totalrow">
                  <span className="inv-totalrow__label">VAT{vatRate !== null ? ` (${vatRate}%)` : ""}</span>
                  <span className="inv-totalrow__value">{formatMoney(vatAmount)}</span>
                </div>
                <div className="inv-totalrow">
                  <span className="inv-totalrow__label">Delivery Charge</span>
                  <span className="inv-totalrow__value">{formatMoney(deliveryCharge)}</span>
                </div>
                {estimatedBreakdown && (
                  <small className="inv-totalrow__label">Estimated VAT and delivery breakdown.</small>
                )}

                <div className="inv-grandtotal">
                  <span className="inv-grandtotal__label">
                    Grand Total
                  </span>

                  <span className="inv-grandtotal__value">
                    ৳{totalAmount.toLocaleString()}
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="inv-footer">
            <div className="inv-footer__iconwrap">
              <ShieldCheck
                size={18}
                color="#fff"
              />
            </div>

            <div>
              <p className="inv-footer__title">
                Thank you for choosing Nexora Mobile &amp;
                Electroniccs.
              </p>

              <p className="inv-footer__sub">
                This is a computer-generated invoice.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

// CSS
function PrintStyles() {
  return (
    <style>{`
      * {
        box-sizing: border-box;
      }

      .inv-page {
        min-height: 100vh;
        background: #f1f5f9;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
          Roboto, Helvetica, Arial, sans-serif;
        color: #0f172a;
      }

      .inv-loading {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background: #f1f5f9;
      }

      .inv-loading p {
        font-size: 14px;
        color: #64748b;
      }

      .inv-loading__spinner {
        color: #2563eb;
        animation: inv-spin 1s linear infinite;
      }

      @keyframes inv-spin {
        to {
          transform: rotate(360deg);
        }
      }

      .inv-errorpage {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: #f1f5f9;
      }

      .inv-errorcard {
        width: 100%;
        max-width: 500px;
        border-radius: 20px;
        border: 1px solid #fecaca;
        background: #fff;
        padding: 32px;
        text-align: center;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
      }

      .inv-errorcard__icon {
        width: 60px;
        height: 60px;
        margin: 0 auto;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fef2f2;
        color: #dc2626;
      }

      .inv-errorcard h2 {
        margin: 18px 0 0;
        font-size: 22px;
      }

      .inv-errorcard p {
        margin: 8px 0 20px;
        color: #64748b;
        font-size: 14px;
      }

      .inv-icon-blue {
        color: #2563eb;
      }

      .inv-text-blue {
        color: #2563eb;
      }

      .inv-text-green {
        color: #16a34a;
      }

      /* ACTION BAR */

      .inv-actionbar {
        border-bottom: 1px solid #e2e8f0;
        background: #fff;
      }

      .inv-actionbar__inner {
        max-width: 1024px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 16px;
      }

      @media (min-width: 640px) {
        .inv-actionbar__inner {
          padding: 16px 24px;
        }
      }

      .inv-backbtn,
      .inv-printbtn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        border-radius: 12px;
        padding: 10px 16px;
        font-size: 14px;
        font-weight: 700;
        transition: all 0.15s ease;
      }

      .inv-backbtn {
        border: 1px solid #e2e8f0;
        background: #fff;
        color: #475569;
      }

      .inv-backbtn:hover {
        background: #f8fafc;
        color: #0f172a;
      }

      .inv-printbtn {
        border: none;
        background: #2563eb;
        color: #fff;
        box-shadow: 0 4px 12px rgba(37, 99, 235, 0.18);
      }

      .inv-printbtn:hover {
        background: #1d4ed8;
      }

      /* MAIN */

      .inv-main {
        max-width: 1024px;
        margin: 0 auto;
        padding: 20px 12px;
      }

      @media (min-width: 640px) {
        .inv-main {
          padding: 32px 24px;
        }
      }

      .inv-paper {
        overflow: hidden;
        border-radius: 18px;
        border: 1px solid #e2e8f0;
        background: #fff;
        box-shadow: 0 2px 6px rgba(15, 23, 42, 0.05);
      }

      /* HEADER */

      .inv-head {
        border-bottom: 1px solid #e2e8f0;
        padding: 24px 20px;
      }

      @media (min-width: 640px) {
        .inv-head {
          padding: 32px;
        }
      }

      .inv-head__row {
        display: flex;
        flex-direction: column;
        gap: 24px;
      }

      @media (min-width: 640px) {
        .inv-head__row {
          flex-direction: row;
          align-items: flex-start;
          justify-content: space-between;
        }
      }

      .inv-brand__top {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .inv-brand__iconwrap {
        width: 44px;
        height: 44px;
        flex: none;
        border-radius: 12px;
        background: #eff6ff;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .inv-brand__name {
        margin: 0;
        font-size: 24px;
        font-weight: 800;
      }

      .inv-brand__sub {
        margin: 2px 0 0;
        font-size: 12px;
        font-weight: 700;
        color: #2563eb;
      }

      .inv-brand__desc {
        margin: 16px 0 0;
        max-width: 320px;
        font-size: 12px;
        line-height: 1.6;
        color: #64748b;
      }

      .inv-details {
        text-align: left;
      }

      @media (min-width: 640px) {
        .inv-details {
          text-align: right;
        }
      }

      .inv-details__title {
        margin: 0;
        font-size: 28px;
        font-weight: 900;
      }

      .inv-details__list {
        margin-top: 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .inv-details__row {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
      }

      @media (min-width: 640px) {
        .inv-details__row {
          justify-content: flex-end;
        }
      }

      .inv-details__iconwrap {
        width: 22px;
        height: 22px;
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        background: #eff6ff;
      }

      .inv-details__label {
        color: #94a3b8;
      }

      .inv-details__value {
        font-weight: 700;
      }

      /* CUSTOMER + PAYMENT */

      .inv-grid2 {
        display: grid;
        grid-template-columns: 1fr;
        border-bottom: 1px solid #e2e8f0;
      }

      @media (min-width: 768px) {
        .inv-grid2 {
          grid-template-columns: 1fr 1fr;
        }
      }

      .inv-panel {
        padding: 20px;
        border-bottom: 1px solid #e2e8f0;
      }

      @media (min-width: 640px) {
        .inv-panel {
          padding: 32px;
        }
      }

      @media (min-width: 768px) {
        .inv-panel {
          border-bottom: none;
        }

        .inv-panel--border-r {
          border-right: 1px solid #e2e8f0;
        }
      }

      .inv-panel__head {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .inv-panel__iconwrap {
        width: 32px;
        height: 32px;
        flex: none;
        border-radius: 999px;
        background: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .inv-panel__title {
        margin: 0;
        font-size: 15px;
        font-weight: 800;
      }

      .inv-panel__body {
        margin-top: 16px;
      }

      .inv-customer__name {
        margin: 0 0 8px;
        font-size: 16px;
        font-weight: 800;
      }

      .inv-customer__line {
        margin: 6px 0 0;
        font-size: 14px;
        color: #475569;
        line-height: 1.5;
      }

      .inv-paymentlist {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .inv-paymentrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        border-bottom: 1px dashed #e2e8f0;
        padding-bottom: 12px;
      }

      .inv-paymentrow:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }

      .inv-paymentrow__label {
        font-size: 14px;
        color: #64748b;
      }

      .inv-paymentrow__value {
        font-size: 14px;
        font-weight: 800;
      }

      .inv-paymentrow__txid {
        max-width: 180px;
        overflow: hidden;
        text-overflow: ellMobileis;
        white-space: nowrap;
        font-size: 12px;
        font-weight: 700;
        color: #334155;
      }

      /* STATUS */

      .inv-statusbadge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 800;
      }

      .inv-statusbadge--paid {
        background: #f0fdf4;
        color: #15803d;
        border: 1px solid #bbf7d0;
      }

      .inv-statusbadge--refunded {
        background: #faf5ff;
        color: #7e22ce;
        border: 1px solid #e9d5ff;
      }

      .inv-statusbadge--failed {
        background: #fef2f2;
        color: #b91c1c;
        border: 1px solid #fecaca;
      }

      .inv-statusbadge--unpaid {
        background: #fffbeb;
        color: #b45309;
        border: 1px solid #fde68a;
      }

      /* ITEMS */

      .inv-items {
        padding: 20px;
      }

      @media (min-width: 640px) {
        .inv-items {
          padding: 32px;
        }
      }

      .inv-items__head {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 20px;
      }

      .inv-items__iconwrap {
        width: 32px;
        height: 32px;
        flex: none;
        border-radius: 999px;
        background: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .inv-items__title {
        margin: 0;
        font-size: 17px;
        font-weight: 800;
      }

      .inv-tablewrap {
        display: none;
        overflow: hidden;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
      }

      @media (min-width: 640px) {
        .inv-tablewrap {
          display: block;
        }
      }

      .inv-table {
        width: 100%;
        border-collapse: collapse;
      }

      .inv-th {
        background: #eff6ff;
        padding: 14px 16px;
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #64748b;
      }

      .inv-th--left {
        text-align: left;
      }

      .inv-th--center {
        text-align: center;
      }

      .inv-th--right {
        text-align: right;
      }

      .inv-tr {
        border-top: 1px solid #f1f5f9;
      }

      .inv-td {
        padding: 14px 16px;
        font-size: 14px;
        color: #334155;
      }

      .inv-td--muted {
        color: #94a3b8;
      }

      .inv-td--center {
        text-align: center;
        font-weight: 600;
      }

      .inv-td--right {
        text-align: right;
      }

      .inv-td--bold {
        font-weight: 800;
        color: #0f172a;
      }

      .inv-td__name {
        margin: 0;
        font-weight: 700;
      }

      /* MOBILE */

      .inv-mobileitems {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      @media (min-width: 640px) {
        .inv-mobileitems {
          display: none;
        }
      }

      .inv-mobileitem {
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 16px;
      }

      .inv-mobileitem__toprow {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
      }

      .inv-mobileitem__left {
        min-width: 0;
      }

      .inv-mobileitem__name {
        margin: 0;
        font-weight: 800;
      }

      .inv-mobileitem__SKU {
        margin: 4px 0 0;
        font-size: 12px;
        color: #94a3b8;
      }

      .inv-mobileitem__total {
        margin: 0;
        white-space: nowrap;
        font-weight: 900;
      }

      .inv-mobileitem__bottomrow {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid #f1f5f9;
        display: flex;
        justify-content: space-between;
        gap: 12px;
        font-size: 12px;
        color: #64748b;
      }

      /* TOTALS */

      .inv-totalswrap {
        margin-top: 28px;
        display: flex;
        justify-content: flex-end;
      }

      .inv-totals {
        width: 100%;
        max-width: 380px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .inv-totalrow {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        font-size: 14px;
      }

      .inv-totalrow__label {
        color: #64748b;
      }

      .inv-totalrow__value {
        font-weight: 600;
      }

      .inv-grandtotal {
        border-top: 1px solid #e2e8f0;
        padding-top: 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }

      .inv-grandtotal__label {
        font-size: 16px;
        font-weight: 800;
      }

      .inv-grandtotal__value {
        font-size: 24px;
        font-weight: 900;
        color: #2563eb;
      }

      /* FOOTER */

      .inv-footer {
        border-top: 1px solid #e2e8f0;
        background: #eff6ff;
        padding: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
      }

      .inv-footer__iconwrap {
        width: 36px;
        height: 36px;
        flex: none;
        border-radius: 999px;
        background: #2563eb;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .inv-footer__title {
        margin: 0;
        font-size: 13px;
        font-weight: 700;
        color: #1e3a8a;
      }

      .inv-footer__sub {
        margin: 2px 0 0;
        font-size: 12px;
        color: #64748b;
      }

      /* PRINT */

      @media print {
        @page {
          size: A4;
          margin: 12mm;
        }

        html,
        body {
          background: #fff !important;
        }

        body {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }

        .invoice-actions {
          display: none !important;
        }

        .inv-main {
          max-width: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
        }

        .invoice-paper {
          width: 100% !important;
          border: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
        }

        .invoice-paper * {
          break-inside: avoid;
        }

        table {
          page-break-inside: auto;
        }

        tr {
          page-break-inside: avoid;
          page-break-after: auto;
        }
      }
    `}</style>
  );
}