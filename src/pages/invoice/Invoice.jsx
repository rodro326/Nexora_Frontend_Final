import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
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
} from "lucide-react";

export default function Invoice() {
  const navigate = useNavigate();

  const [checkout, setCheckout] = useState(null);
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    const storedCheckout = localStorage.getItem("molla_checkout");
    const storedPayment = localStorage.getItem("molla_payment");

    if (!storedCheckout || !storedPayment) {
      navigate("/cart");
      return;
    }

    try {
      setCheckout(JSON.parse(storedCheckout));
      setPayment(JSON.parse(storedPayment));
    } catch (error) {
      console.error("Failed to load invoice:", error);
      navigate("/cart");
    }
  }, [navigate]);

  if (!checkout || !payment) {
    return (
      <div className="inv-loading">
        <p>Loading invoice...</p>
        <PrintStyles />
      </div>
    );
  }

  const isPaid = payment.status === "PAID";

  const orderId = payment.orderId || `MOLLA-${Date.now().toString().slice(-8)}`;

  const invoiceNumber =
    payment.invoiceNumber || `INV-${orderId.replace("MOLLA-", "")}`;

  const orderDate = payment.orderDate ? new Date(payment.orderDate) : new Date();

  const formattedDate = orderDate.toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const items = checkout.items || [];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="inv-page">
      <PrintStyles />

      {/* TOP ACTION BAR */}
      <div className="invoice-actions inv-actionbar">
        <div className="inv-actionbar__inner">
          <button
            type="button"
            onClick={() => navigate("/order-success")}
            className="inv-backbtn"
          >
            <ArrowLeft size={17} />
            Back to Order
          </button>

          <button type="button" onClick={handlePrint} className="inv-printbtn">
            <Printer size={17} />
            Print Invoice
          </button>
        </div>
      </div>

      {/* INVOICE */}
      <main className="inv-main">
        <div className="invoice-paper inv-paper">
          {/* INVOICE HEADER */}
          <div className="inv-head">
            <div className="inv-head__row">
              {/* BRAND */}
              <div className="inv-brand">
                <div className="inv-brand__top">
                  <div className="inv-brand__iconwrap">
                    <Package size={22} className="inv-icon-blue" />
                  </div>
                  <div>
                    <h1 className="inv-brand__name">MOLLA</h1>
                    <p className="inv-brand__sub">IPS &amp; Solar House</p>
                  </div>
                </div>

                <p className="inv-brand__desc">
                  Quality IPS, battery and solar solutions with reliable
                  installation service.
                </p>
              </div>

              {/* INVOICE DETAILS */}
              <div className="inv-details">
                <h2 className="inv-details__title">INVOICE</h2>

                <div className="inv-details__list">
                  <div className="inv-details__row">
                    <span className="inv-details__iconwrap">
                      <FileText size={13} className="inv-icon-blue" />
                    </span>
                    <span className="inv-details__label">Invoice No:</span>
                    <span className="inv-details__value inv-text-blue">
                      {invoiceNumber}
                    </span>
                  </div>

                  <div className="inv-details__row">
                    <span className="inv-details__iconwrap">
                      <Hash size={13} className="inv-icon-blue" />
                    </span>
                    <span className="inv-details__label">Order ID:</span>
                    <span className="inv-details__value inv-text-blue">
                      {orderId}
                    </span>
                  </div>

                  <div className="inv-details__row">
                    <span className="inv-details__iconwrap">
                      <Calendar size={13} className="inv-icon-blue" />
                    </span>
                    <span className="inv-details__label">Date:</span>
                    <span className="inv-details__value">{formattedDate}</span>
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
                <h3 className="inv-panel__title">Bill To / Delivery To</h3>
              </div>

              <div className="inv-panel__body">
                <p className="inv-customer__name">
                  {checkout.customer?.name || "-"}
                </p>
                <p className="inv-customer__line">
                  {checkout.customer?.phone || "-"}
                </p>
                <p className="inv-customer__line">
                  {checkout.customer?.address || "-"}
                </p>
              </div>
            </div>

            {/* PAYMENT */}
            <div className="inv-panel">
              <div className="inv-panel__head">
                <div className="inv-panel__iconwrap">
                  <CreditCard size={17} color="#fff" />
                </div>
                <h3 className="inv-panel__title">Payment Information</h3>
              </div>

              <div className="inv-panel__body inv-paymentlist">
                <div className="inv-paymentrow">
                  <span className="inv-paymentrow__label">Method</span>
                  <span className="inv-paymentrow__value">
                    {isPaid ? "Online Payment" : "Cash on Delivery"}
                  </span>
                </div>

                <div className="inv-paymentrow">
                  <span className="inv-paymentrow__label">Status</span>
                  <span
                    className={`inv-statusbadge ${
                      isPaid ? "inv-statusbadge--paid" : "inv-statusbadge--unpaid"
                    }`}
                  >
                    {isPaid ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
                    {isPaid ? "PAID" : "UNPAID"}
                  </span>
                </div>

                {payment.transactionId && (
                  <div className="inv-paymentrow">
                    <span className="inv-paymentrow__label">Transaction ID</span>
                    <span className="inv-paymentrow__txid">
                      {payment.transactionId}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PRODUCT TABLE */}
          <div className="inv-items">
            <div className="inv-items__head">
              <div className="inv-items__iconwrap">
                <ShoppingCart size={17} color="#fff" />
              </div>
              <h3 className="inv-items__title">Order Items</h3>
            </div>

            {/* DESKTOP TABLE */}
            <div className="inv-tablewrap">
              <table className="inv-table">
                <thead>
                  <tr>
                    <th className="inv-th inv-th--left">Product</th>
                    <th className="inv-th inv-th--left">SKU</th>
                    <th className="inv-th inv-th--center">Qty</th>
                    <th className="inv-th inv-th--right">Unit Price</th>
                    <th className="inv-th inv-th--right">Total</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item, index) => {
                    const quantity = Number(item.quantity || 1);

                    const unitPrice = Number(
                      item.discount_price ?? item.discountPrice ?? item.price ?? 0
                    );

                    const itemTotal = unitPrice * quantity;

                    const sku =
                      item.sku ||
                      item.SKU ||
                      item.skuNumber ||
                      item.sku_number ||
                      "-";

                    return (
                      <tr key={item.id || item.product_id || index} className="inv-tr">
                        <td className="inv-td">
                          <p className="inv-td__name">
                            {item.name || item.title || "Product"}
                          </p>
                        </td>
                        <td className="inv-td inv-td--muted">{sku}</td>
                        <td className="inv-td inv-td--center">{quantity}</td>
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

            {/* MOBILE ITEMS */}
            <div className="inv-mobileitems">
              {items.map((item, index) => {
                const quantity = Number(item.quantity || 1);

                const unitPrice = Number(
                  item.discount_price ?? item.discountPrice ?? item.price ?? 0
                );

                const itemTotal = unitPrice * quantity;

                const sku =
                  item.sku || item.SKU || item.skuNumber || item.sku_number || "-";

                return (
                  <div
                    key={item.id || item.product_id || index}
                    className="inv-mobileitem"
                  >
                    <div className="inv-mobileitem__toprow">
                      <div className="inv-mobileitem__left">
                        <p className="inv-mobileitem__name">
                          {item.name || item.title || "Product"}
                        </p>
                        <p className="inv-mobileitem__sku">SKU: {sku}</p>
                      </div>
                      <p className="inv-mobileitem__total">
                        ৳{itemTotal.toLocaleString()}
                      </p>
                    </div>

                    <div className="inv-mobileitem__bottomrow">
                      <span>
                        Qty: <strong>{quantity}</strong>
                      </span>
                      <span>
                        Unit Price: <strong>৳{unitPrice.toLocaleString()}</strong>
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
                  <span className="inv-totalrow__value">
                    ৳{Number(checkout.subtotal || 0).toLocaleString()}
                  </span>
                </div>

                <div className="inv-totalrow">
                  <span className="inv-totalrow__label">Delivery</span>
                  <span className="inv-totalrow__value">
                    ৳{Number(checkout.deliveryFee || 0).toLocaleString()}
                  </span>
                </div>

                <div className="inv-totalrow">
                  <span className="inv-totalrow__label">Installation</span>
                  <span className="inv-totalrow__value inv-text-green">Free</span>
                </div>

                <div className="inv-grandtotal">
                  <span className="inv-grandtotal__label">Grand Total</span>
                  <span className="inv-grandtotal__value">
                    ৳{Number(checkout.total || 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="inv-footer">
            <div className="inv-footer__iconwrap">
              <ShieldCheck size={18} color="#fff" />
            </div>
            <div>
              <p className="inv-footer__title">
                Thank you for choosing Molla IPS &amp; Solar House.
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

// =====================================================
// STYLES (raw CSS + print rules)
// =====================================================

function PrintStyles() {
  return (
    <style>{`
      * { box-sizing: border-box; }

      .inv-page {
        min-height: 100vh;
        background: #f1f5f9;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        color: #0f172a;
      }

      .inv-loading {
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #f1f5f9;
        padding: 0 16px;
      }
      .inv-loading p { font-size: 14px; color: #64748b; }

      .inv-icon-blue { color: #2563eb; }
      .inv-text-blue { color: #2563eb; }
      .inv-text-green { color: #16a34a; }

      /* ACTION BAR */
      .inv-actionbar { border-bottom: 1px solid #e2e8f0; background: #fff; }
      .inv-actionbar__inner {
        max-width: 1024px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 16px;
      }
      @media (min-width: 640px) { .inv-actionbar__inner { padding: 16px 24px; } }
      @media (min-width: 1024px) { .inv-actionbar__inner { padding: 16px 32px; } }

      .inv-backbtn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border: none;
        border-radius: 12px;
        background: transparent;
        padding: 8px 12px;
        font-size: 14px;
        font-weight: 600;
        color: #475569;
        transition: all 0.15s ease;
      }
      .inv-backbtn:hover { background: #f1f5f9; color: #0f172a; }

      .inv-printbtn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        border: none;
        border-radius: 12px;
        background: #2563eb;
        padding: 10px 16px;
        font-size: 14px;
        font-weight: 700;
        color: #fff;
        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        transition: background-color 0.15s ease;
      }
      .inv-printbtn:hover { background: #1d4ed8; }

      /* MAIN */
      .inv-main {
        max-width: 1024px;
        margin: 0 auto;
        padding: 20px 12px;
      }
      @media (min-width: 640px) { .inv-main { padding: 32px 24px; } }
      @media (min-width: 1024px) { .inv-main { padding: 32px 32px; } }

      .inv-paper {
        overflow: hidden;
        border-radius: 16px;
        border: 1px solid #e2e8f0;
        background: #fff;
        box-shadow: 0 1px 2px rgba(0,0,0,0.05);
      }
      @media (min-width: 640px) { .inv-paper { border-radius: 20px; } }

      /* HEAD */
      .inv-head { border-bottom: 1px solid #e2e8f0; padding: 24px 20px; }
      @media (min-width: 640px) { .inv-head { padding: 32px; } }
      @media (min-width: 1024px) { .inv-head { padding: 32px 40px; } }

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

      .inv-brand__top { display: flex; align-items: center; gap: 12px; }
      .inv-brand__iconwrap {
        flex: none;
        width: 44px; height: 44px;
        border-radius: 12px;
        background: #eff6ff;
        display: flex; align-items: center; justify-content: center;
      }
      .inv-brand__name { margin: 0; font-size: 24px; font-weight: 800; color: #0f172a; }
      .inv-brand__sub { margin: 2px 0 0; font-size: 12px; font-weight: 700; color: #2563eb; }
      .inv-brand__desc {
        margin: 16px 0 0;
        max-width: 320px;
        font-size: 12px;
        line-height: 1.6;
        color: #64748b;
      }

      .inv-details { }
      @media (min-width: 640px) { .inv-details { text-align: right; } }
      .inv-details__title {
        margin: 0;
        font-size: 26px;
        font-weight: 900;
        letter-spacing: 0.02em;
        color: #0f172a;
      }
      @media (min-width: 640px) { .inv-details__title { font-size: 30px; } }

      .inv-details__list { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; }
      .inv-details__row {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
      }
      @media (min-width: 640px) { .inv-details__row { justify-content: flex-end; } }
      .inv-details__iconwrap {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px; height: 22px;
        border-radius: 6px;
        background: #eff6ff;
        flex: none;
      }
      .inv-details__label { color: #94a3b8; }
      .inv-details__value { font-weight: 700; color: #1e293b; }

      /* GRID 2 (CUSTOMER + PAYMENT) */
      .inv-grid2 {
        display: grid;
        grid-template-columns: 1fr;
        border-bottom: 1px solid #e2e8f0;
      }
      @media (min-width: 768px) { .inv-grid2 { grid-template-columns: 1fr 1fr; } }

      .inv-panel { padding: 20px; border-bottom: 1px solid #e2e8f0; }
      @media (min-width: 640px) { .inv-panel { padding: 32px; } }
      @media (min-width: 768px) { .inv-panel { border-bottom: none; } }
      .inv-panel--border-r { }
      @media (min-width: 768px) {
        .inv-panel--border-r { border-right: 1px solid #e2e8f0; }
      }

      .inv-panel__head { display: flex; align-items: center; gap: 10px; }
      .inv-panel__iconwrap {
        flex: none;
        width: 32px; height: 32px;
        border-radius: 999px;
        background: #2563eb;
        display: flex; align-items: center; justify-content: center;
      }
      .inv-panel__title {
        margin: 0;
        font-size: 15px;
        font-weight: 800;
        color: #0f172a;
      }

      .inv-panel__body { margin-top: 16px; }
      .inv-customer__name { margin: 0 0 8px; font-size: 16px; font-weight: 800; color: #0f172a; }
      .inv-customer__line { margin: 6px 0 0; font-size: 14px; color: #475569; }

      .inv-paymentlist { display: flex; flex-direction: column; gap: 14px; }
      .inv-paymentrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        border-bottom: 1px dashed #e2e8f0;
        padding-bottom: 12px;
      }
      .inv-paymentrow:last-child { border-bottom: none; padding-bottom: 0; }
      .inv-paymentrow__label { font-size: 14px; color: #64748b; }
      .inv-paymentrow__value { font-size: 14px; font-weight: 800; color: #0f172a; }
      .inv-paymentrow__txid {
        max-width: 180px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 12px;
        font-weight: 700;
        color: #334155;
      }

      .inv-statusbadge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 800;
        border: 1px solid transparent;
      }
      .inv-statusbadge--paid { background: #f0fdf4; color: #16a34a; }
      .inv-statusbadge--unpaid { background: #fffbeb; color: #d97706; border-color: #fde68a; }

      /* ITEMS */
      .inv-items { padding: 20px; }
      @media (min-width: 640px) { .inv-items { padding: 32px; } }
      @media (min-width: 1024px) { .inv-items { padding: 32px 40px; } }

      .inv-items__head { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; }
      .inv-items__iconwrap {
        flex: none;
        width: 32px; height: 32px;
        border-radius: 999px;
        background: #2563eb;
        display: flex; align-items: center; justify-content: center;
      }
      .inv-items__title { margin: 0; font-size: 17px; font-weight: 800; color: #0f172a; }

      .inv-tablewrap {
        display: none;
        overflow: hidden;
        border-radius: 14px;
        border: 1px solid #e2e8f0;
      }
      @media (min-width: 640px) { .inv-tablewrap { display: block; } }

      .inv-table { width: 100%; border-collapse: collapse; }
      .inv-th {
        background: #eff6ff;
        padding: 14px 16px;
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        color: #64748b;
      }
      .inv-th--left { text-align: left; }
      .inv-th--center { text-align: center; }
      .inv-th--right { text-align: right; }

      .inv-tr { border-top: 1px solid #f1f5f9; }
      .inv-td { padding: 14px 16px; font-size: 14px; color: #334155; }
      .inv-td--muted { color: #94a3b8; font-weight: 500; }
      .inv-td--center { text-align: center; font-weight: 600; color: #334155; }
      .inv-td--right { text-align: right; color: #334155; }
      .inv-td--bold { font-weight: 800; color: #0f172a; }
      .inv-td__name { margin: 0; font-weight: 700; color: #1e293b; }

      /* MOBILE ITEMS */
      .inv-mobileitems { display: flex; flex-direction: column; gap: 12px; }
      @media (min-width: 640px) { .inv-mobileitems { display: none; } }

      .inv-mobileitem {
        border-radius: 14px;
        border: 1px solid #e2e8f0;
        padding: 16px;
      }
      .inv-mobileitem__toprow {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
      }
      .inv-mobileitem__left { min-width: 0; }
      .inv-mobileitem__name { margin: 0; font-weight: 800; color: #1e293b; }
      .inv-mobileitem__sku { margin: 4px 0 0; font-size: 12px; color: #94a3b8; }
      .inv-mobileitem__total {
        margin: 0;
        white-space: nowrap;
        font-size: 14px;
        font-weight: 900;
        color: #0f172a;
      }
      .inv-mobileitem__bottomrow {
        margin-top: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-top: 1px solid #f1f5f9;
        padding-top: 12px;
        font-size: 12px;
        color: #64748b;
      }

      /* TOTALS */
      .inv-totalswrap { margin-top: 28px; display: flex; justify-content: flex-end; }
      .inv-totals { width: 100%; max-width: 380px; display: flex; flex-direction: column; gap: 12px; }
      .inv-totalrow { display: flex; justify-content: space-between; gap: 16px; font-size: 14px; }
      .inv-totalrow__label { color: #64748b; }
      .inv-totalrow__value { font-weight: 600; color: #1e293b; }

      .inv-grandtotal {
        border-top: 1px solid #e2e8f0;
        padding-top: 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
      .inv-grandtotal__label { font-size: 16px; font-weight: 800; color: #0f172a; }
      .inv-grandtotal__value { font-size: 24px; font-weight: 900; color: #2563eb; }

      /* FOOTER */
      .inv-footer {
        border-top: 1px solid #e2e8f0;
        background: #eff6ff;
        padding: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        text-align: left;
      }
      @media (min-width: 640px) { .inv-footer { padding: 20px 32px; } }
      .inv-footer__iconwrap {
        flex: none;
        width: 36px; height: 36px;
        border-radius: 999px;
        background: #2563eb;
        display: flex; align-items: center; justify-content: center;
      }
      .inv-footer__title { margin: 0; font-size: 13px; font-weight: 700; color: #1e3a8a; }
      .inv-footer__sub { margin: 2px 0 0; font-size: 12px; color: #64748b; }

      /* PRINT */
      @media print {
        @page { size: A4; margin: 12mm; }

        html, body { background: white !important; }

        body {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }

        .invoice-actions { display: none !important; }

        .inv-main { max-width: 100% !important; padding: 0 !important; margin: 0 !important; }

        .invoice-paper {
          border: none !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          width: 100% !important;
        }

        .invoice-paper * { break-inside: avoid; }

        table { page-break-inside: auto; }
        tr { page-break-inside: avoid; page-break-after: auto; }
      }
    `}</style>
  );
}