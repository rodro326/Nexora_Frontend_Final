import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Loader2,
  Package,
  XCircle,
  AlertTriangle,
} from "lucide-react";

import Navbar from "../../components/navbar/Navbar";
import api from "../../services/api";


const CANCEL_ORDER_STYLES = `
/* =========================================================
   RAW CSS — reproduces every Tailwind utility class used
   below. Embedded here so this is a single, self-contained
   .jsx file (no separate .css file needed).
========================================================= */

/* ---------- reset-ish base ---------- */
*, *::before, *::after { box-sizing: border-box; }

/* ---------- layout / display ---------- */
.flex { display: flex; }
.inline-flex { display: inline-flex; }
.grid { display: grid; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.flex-shrink-0 { flex-shrink: 0; }
.overflow-hidden { overflow: hidden; }
.text-center { text-align: center; }
.uppercase { text-transform: uppercase; }

/* ---------- sizing ---------- */
.min-h-screen { min-height: 100vh; }
.min-h-\[calc\(100vh-84px\)\] { min-height: calc(100vh - 84px); }
.max-w-\[1000px\] { max-width: 1000px; }
.max-w-\[1100px\] { max-width: 1100px; }
.mx-auto { margin-left: auto; margin-right: auto; }
.w-10 { width: 40px; }
.w-12 { width: 48px; }
.w-16 { width: 64px; }
.w-full { width: 100%; }
.h-10 { height: 40px; }
.h-12 { height: 48px; }
.h-16 { height: 64px; }

/* ---------- gap ---------- */
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.gap-4 { gap: 16px; }
.gap-5 { gap: 20px; }
.gap-6 { gap: 24px; }

/* ---------- grid columns ---------- */
.lg\:grid-cols-\[1\.4fr_0\.8fr\] { }
@media (min-width: 1024px) {
  .lg\:grid-cols-\[1\.4fr_0\.8fr\] { grid-template-columns: 1.4fr 0.8fr; }
}
.sm\:grid-cols-2 { }
@media (min-width: 640px) {
  .sm\:grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

/* ---------- spacing: margin ---------- */
.mt-0\.5 { margin-top: 2px; }
.mt-1 { margin-top: 4px; }
.mt-2 { margin-top: 8px; }
.mt-3 { margin-top: 12px; }
.mt-4 { margin-top: 16px; }
.mt-5 { margin-top: 20px; }
.mt-6 { margin-top: 24px; }
.mb-3 { margin-bottom: 12px; }
.mb-5 { margin-bottom: 20px; }
.mb-6 { margin-bottom: 24px; }
.pt-5 { padding-top: 20px; }

/* ---------- spacing: padding ---------- */
.p-4 { padding: 16px; }
.p-5 { padding: 20px; }
.p-8 { padding: 32px; }
.px-4 { padding-left: 16px; padding-right: 16px; }
.px-5 { padding-left: 20px; padding-right: 20px; }
.px-6 { padding-left: 24px; padding-right: 24px; }
.py-3 { padding-top: 12px; padding-bottom: 12px; }
.py-3\.5 { padding-top: 14px; padding-bottom: 14px; }
.py-6 { padding-top: 24px; padding-bottom: 24px; }
.py-8 { padding-top: 32px; padding-bottom: 32px; }
.py-10 { padding-top: 40px; padding-bottom: 40px; }

.sm\:px-6 { }
@media (min-width: 640px) {
  .sm\:px-6 { padding-left: 24px; padding-right: 24px; }
}
.sm\:p-6 { }
@media (min-width: 640px) {
  .sm\:p-6 { padding: 24px; }
}
.lg\:px-8 { }
@media (min-width: 1024px) {
  .lg\:px-8 { padding-left: 32px; padding-right: 32px; }
}

/* ---------- space-y (stack spacing via child selector) ---------- */
.space-y-3 > * + * { margin-top: 12px; }
.space-y-6 > * + * { margin-top: 24px; }

/* ---------- borders ---------- */
.border { border-width: 1px; border-style: solid; }
.border-t { border-top-width: 1px; border-top-style: solid; }
.border-b { border-bottom-width: 1px; border-bottom-style: solid; }

.border-slate-100 { border-color: #f1f5f9; }
.border-slate-200 { border-color: #e2e8f0; }
.border-red-200 { border-color: #fecaca; }
.border-green-200 { border-color: #bbf7d0; }
.border-orange-200 { border-color: #fed7aa; }

.hover\:border-blue-300:hover { border-color: #93c5fd; }

/* ---------- border radius ---------- */
.rounded-full { border-radius: 9999px; }
.rounded-xl { border-radius: 12px; }
.rounded-2xl { border-radius: 16px; }
.rounded-\[22px\] { border-radius: 22px; }
.rounded-\[26px\] { border-radius: 26px; }

/* ---------- shadow ---------- */
.shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }

/* ---------- background colors ---------- */
.bg-white { background-color: #ffffff; }
.bg-slate-50 { background-color: #f8fafc; }
.bg-slate-400 { background-color: #94a3b8; }
.bg-blue-50 { background-color: #eff6ff; }
.bg-blue-600 { background-color: #2563eb; }
.bg-green-50 { background-color: #f0fdf4; }
.bg-green-600 { background-color: #16a34a; }
.bg-red-50 { background-color: #fef2f2; }
.bg-red-600 { background-color: #dc2626; }
.bg-orange-50 { background-color: #fff7ed; }
.bg-orange-500 { background-color: #f97316; }

.hover\:bg-blue-50:hover { background-color: #eff6ff; }
.hover\:bg-blue-700:hover { background-color: #1d4ed8; }
.hover\:bg-green-700:hover { background-color: #15803d; }
.hover\:bg-orange-600:hover { background-color: #ea580c; }
.hover\:bg-red-700:hover { background-color: #b91c1c; }

/* ---------- text colors ---------- */
.text-white { color: #ffffff; }
.text-slate-400 { color: #94a3b8; }
.text-slate-500 { color: #64748b; }
.text-slate-700 { color: #334155; }
.text-slate-800 { color: #1e293b; }
.text-slate-900 { color: #0f172a; }
.text-blue-600 { color: #2563eb; }
.text-green-600 { color: #16a34a; }
.text-green-700 { color: #15803d; }
.text-green-800 { color: #166534; }
.text-red-500 { color: #ef4444; }
.text-red-600 { color: #dc2626; }
.text-red-700 { color: #b91c1c; }
.text-red-800 { color: #991b1b; }
.text-orange-600 { color: #ea580c; }
.text-orange-700 { color: #c2410c; }
.text-orange-800 { color: #9a3412; }

.hover\:text-blue-600:hover { color: #2563eb; }
.hover\:text-blue-700:hover { color: #1d4ed8; }

/* ---------- typography ---------- */
.text-xs { font-size: 12px; line-height: 16px; }
.text-sm { font-size: 14px; line-height: 20px; }
.text-lg { font-size: 18px; line-height: 28px; }
.text-xl { font-size: 20px; line-height: 28px; }
.text-2xl { font-size: 24px; line-height: 32px; }

.sm\:text-3xl { }
@media (min-width: 640px) {
  .sm\:text-3xl { font-size: 30px; line-height: 36px; }
}

.leading-5 { line-height: 20px; }
.leading-6 { line-height: 24px; }

.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }

/* ---------- interaction ---------- */
.cursor-pointer { cursor: pointer; }
.cursor-not-allowed { cursor: not-allowed; }
.transition { transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, box-shadow; transition-duration: 150ms; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }

/* ---------- animation ---------- */
.animate-spin { animation: co-spin 1s linear infinite; }
@keyframes co-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ---------- native element resets used as buttons/headers ---------- */
button {
  font-family: inherit;
}

`;

export default function CancelOrder() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  // =====================================================
  // FETCH ORDER
  // =====================================================

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: {
            from: `/orders/${id}/cancel`,
          },
        });

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/orders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data?.success) {
          setOrder(response.data.order);
        } else {
          setError(
            response.data?.message ||
              "Unable to load this order."
          );
        }

      } catch (error) {
        console.error(
          "Cancel order fetch error:",
          error
        );

        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login", {
            state: {
              from: `/orders/${id}/cancel`,
            },
          });

          return;
        }

        setError(
          error.response?.data?.message ||
            "Unable to load this order."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);


  // =====================================================
  // GET PAYMENT METHOD
  // =====================================================

  const getPaymentMethod = (currentOrder) => {
    if (!currentOrder?.notes) {
      return null;
    }

    try {
      const notes =
        typeof currentOrder.notes === "string"
          ? JSON.parse(currentOrder.notes)
          : currentOrder.notes;

      return notes?.payment_method || null;

    } catch (error) {
      console.error(
        "Payment method parse error:",
        error
      );

      return null;
    }
  };


  // =====================================================
  // DATE FORMAT
  // =====================================================

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString(
      "en-BD",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };


  // =====================================================
  // CANCEL ORDER
  // =====================================================

  const handleCancel = async () => {
    if (!order) {
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: {
          from: `/orders/${id}/cancel`,
        },
      });

      return;
    }

    try {
      setCancelling(true);
      setError("");
      setSuccess(null);

      const response = await api.post(
        `/orders/${order.id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data?.success) {
        setSuccess(response.data);

        setOrder((previousOrder) => ({
          ...previousOrder,
          order_status: "cancelled",
        }));

      } else {
        setError(
          response.data?.message ||
            "Unable to cancel this order."
        );
      }

    } catch (error) {
      console.error(
        "Cancel order error:",
        error
      );

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", {
          state: {
            from: `/orders/${id}/cancel`,
          },
        });

        return;
      }

      setError(
        error.response?.data?.message ||
          "Unable to cancel this order."
      );

    } finally {
      setCancelling(false);
    }
  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">

        <style>{CANCEL_ORDER_STYLES}</style>
        <Navbar />

        <div className="flex min-h-[calc(100vh-84px)] items-center justify-center">

          <div className="flex flex-col items-center gap-3">

            <Loader2
              size={36}
              className="animate-spin text-blue-600"
            />

            <p className="text-sm font-semibold text-slate-500">
              Loading order information...
            </p>

          </div>

        </div>

      </div>
    );
  }


  // =====================================================
  // ORDER NOT FOUND
  // =====================================================

  if (!order) {
    return (
      <div className="min-h-screen bg-slate-50">

        <style>{CANCEL_ORDER_STYLES}</style>
        <Navbar />

        <main className="mx-auto max-w-[1000px] px-4 py-10 sm:px-6 lg:px-8">

          <div className="rounded-[26px] border border-red-200 bg-white p-8 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">

              <XCircle
                size={32}
                className="text-red-500"
              />

            </div>

            <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
              Order Not Found
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {error ||
                "We couldn't find this order."}
            </p>

            <button
              type="button"
              onClick={() => navigate("/my-orders")}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              <ArrowLeft size={17} />
              Back to My Orders
            </button>

          </div>

        </main>

      </div>
    );
  }


  // =====================================================
  // PAYMENT METHOD
  // =====================================================

  const paymentMethod =
    getPaymentMethod(order);

  const isCod =
    paymentMethod === "cod";

  const isPending =
    order.order_status === "pending";

  const isCancelled =
    order.order_status === "cancelled";


  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-slate-50">

      <style>{CANCEL_ORDER_STYLES}</style>
        <Navbar />


      {/* =================================================
          HEADER
      ================================================== */}

      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6 lg:px-8">

          <button
            type="button"
            onClick={() =>
              navigate(`/orders/${order.id}`)
            }
            className="mb-5 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Order Details
          </button>


          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50">

              <XCircle
                size={25}
                className="text-red-500"
              />

            </div>

            <div>

              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Cancel Order
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Cancel your Cash on Delivery order.
              </p>

            </div>

          </div>

        </div>

      </header>


      {/* =================================================
          MAIN
      ================================================== */}

      <main className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 lg:px-8">

        {/* =================================================
            SUCCESS
        ================================================== */}

        {success && (
          <div className="mb-6 rounded-[22px] border border-green-200 bg-green-50 p-5">

            <div className="flex items-start gap-3">

              <CheckCircle2
                size={24}
                className="mt-0.5 flex-shrink-0 text-green-600"
              />

              <div>

                <h2 className="font-extrabold text-green-800">
                  Order Cancelled Successfully
                </h2>

                <p className="mt-1 text-sm text-green-700">
                  {success.message ||
                    "Your COD order has been cancelled successfully."}
                </p>

                {success.fine_percent !== undefined && (
                  <p className="mt-2 text-sm font-bold text-green-800">
                    Cancellation Fine:{" "}
                    {success.fine_percent}%
                  </p>
                )}

              </div>

            </div>


            <button
              type="button"
              onClick={() =>
                navigate("/my-orders")
              }
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
            >
              <ArrowLeft size={17} />
              Back to My Orders
            </button>

          </div>
        )}


        {/* =================================================
            ERROR
        ================================================== */}

        {error && !success && (
          <div className="mb-6 rounded-[22px] border border-red-200 bg-red-50 p-5">

            <div className="flex items-start gap-3">

              <AlertTriangle
                size={22}
                className="mt-0.5 flex-shrink-0 text-red-600"
              />

              <div>

                <h2 className="font-extrabold text-red-800">
                  Unable to Cancel Order
                </h2>

                <p className="mt-1 text-sm text-red-700">
                  {error}
                </p>

              </div>

            </div>

          </div>
        )}


        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">


          {/* =================================================
              LEFT SIDE
          ================================================== */}

          <div className="space-y-6">


            {/* ORDER INFORMATION */}

            <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm">

              <div className="border-b border-slate-100 p-5 sm:p-6">

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">

                    <Package
                      size={21}
                      className="text-blue-600"
                    />

                  </div>

                  <div>

                    <h2 className="text-lg font-extrabold text-slate-900">
                      Order Information
                    </h2>

                    <p className="text-sm text-slate-500">
                      Order details
                    </p>

                  </div>

                </div>

              </div>


              <div className="p-5 sm:p-6">

                <div className="grid gap-5 sm:grid-cols-2">

                  <div>

                    <p className="text-xs font-medium text-slate-400">
                      Order Number
                    </p>

                    <p className="mt-1 font-extrabold text-slate-800">
                      {order.order_number}
                    </p>

                  </div>


                  <div>

                    <p className="text-xs font-medium text-slate-400">
                      Order Date
                    </p>

                    <p className="mt-1 font-semibold text-slate-700">
                      {formatDate(
                        order.created_at
                      )}
                    </p>

                  </div>


                  <div>

                    <p className="text-xs font-medium text-slate-400">
                      Payment Method
                    </p>

                    <p className="mt-1 font-bold uppercase text-slate-700">
                      {paymentMethod ||
                        "Unknown"}
                    </p>

                  </div>


                  <div>

                    <p className="text-xs font-medium text-slate-400">
                      Order Total
                    </p>

                    <p className="mt-1 text-xl font-extrabold text-blue-600">
                      ৳
                      {Number(
                        order.total_amount || 0
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>


                {/* PRODUCTS */}

                <div className="mt-6 border-t border-slate-100 pt-5">

                  <p className="mb-3 text-sm font-extrabold text-slate-800">
                    Ordered Products
                  </p>

                  <div className="space-y-3">

                    {order.items?.map(
                      (item) => {

                        const product =
                          item.product || {};

                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
                          >

                            <div>

                              <p className="font-bold text-slate-800">
                                {product.name ||
                                  "Product"}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                SKU:{" "}
                                {product.sku ||
                                  "-"}
                                {" • "}
                                Quantity:{" "}
                                {item.quantity}
                              </p>

                            </div>

                            <p className="font-extrabold text-slate-700">
                              ৳
                              {Number(
                                item.subtotal || 0
                              ).toLocaleString()}
                            </p>

                          </div>
                        );
                      }
                    )}

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                CANCEL WARNING
            ================================================== */}

            <div className="rounded-[26px] border border-red-200 bg-red-50 p-5 sm:p-6">

              <div className="flex items-start gap-3">

                <AlertTriangle
                  size={23}
                  className="mt-0.5 flex-shrink-0 text-red-500"
                />

                <div>

                  <h2 className="font-extrabold text-red-800">
                    Cancel this order?
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-red-700">
                    Once your COD order is cancelled,
                    you will not be able to restore it
                    from this page.
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* =================================================
              RIGHT SIDE
          ================================================== */}

          <div className="space-y-6">


            {/* =================================================
                CANCELLATION POLICY
            ================================================== */}

            <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">

                  <Clock3
                    size={21}
                    className="text-orange-600"
                  />

                </div>

                <div>

                  <h2 className="text-lg font-extrabold text-slate-900">
                    Cancellation Policy
                  </h2>

                  <p className="text-sm text-slate-500">
                    COD cancellation rules
                  </p>

                </div>

              </div>


              <div className="mt-5 space-y-3">


                {/* 30 MINUTES */}

                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">

                  <div className="flex items-start gap-3">

                    <CheckCircle2
                      size={19}
                      className="mt-0.5 flex-shrink-0 text-green-600"
                    />

                    <div>

                      <p className="font-extrabold text-green-800">
                        Within 30 minutes
                      </p>

                      <p className="mt-1 text-xs leading-5 text-green-700">
                        You can cancel your COD
                        order without any fine.
                      </p>

                      <p className="mt-2 text-xs font-extrabold text-green-800">
                        Fine: 0%
                      </p>

                    </div>

                  </div>

                </div>


                {/* 30 MIN - 3 HOURS */}

                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">

                  <div className="flex items-start gap-3">

                    <Clock3
                      size={19}
                      className="mt-0.5 flex-shrink-0 text-orange-600"
                    />

                    <div>

                      <p className="font-extrabold text-orange-800">
                        30 minutes – 3 hours
                      </p>

                      <p className="mt-1 text-xs leading-5 text-orange-700">
                        Cancellation is available
                        with a 10% fine.
                      </p>

                      <p className="mt-2 text-xs font-extrabold text-orange-800">
                        Fine: 10%
                      </p>

                    </div>

                  </div>

                </div>


                {/* AFTER 3 HOURS */}

                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">

                  <div className="flex items-start gap-3">

                    <XCircle
                      size={19}
                      className="mt-0.5 flex-shrink-0 text-red-600"
                    />

                    <div>

                      <p className="font-extrabold text-red-800">
                        After 3 hours
                      </p>

                      <p className="mt-1 text-xs leading-5 text-red-700">
                        This order is no longer
                        eligible for cancellation.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* =================================================
                ACTION
            ================================================== */}

            <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

              {isCancelled ? (

                <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-center">

                  <CheckCircle2
                    size={30}
                    className="mx-auto text-green-600"
                  />

                  <p className="mt-3 font-extrabold text-green-800">
                    This order is already cancelled.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate("/my-orders")
                    }
                    className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    <ArrowLeft size={17} />
                    My Orders
                  </button>

                </div>

              ) : !isCod ? (

                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">

                  <p className="text-sm font-bold text-orange-800">
                    This is not a COD order.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/orders/${order.id}/refund`
                      )
                    }
                    className="mt-4 w-full rounded-xl bg-orange-500 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-orange-600"
                  >
                    Go to Refund Page
                  </button>

                </div>

              ) : !isPending ? (

                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">

                  <p className="text-sm font-bold leading-6 text-red-700">
                    This order cannot be cancelled
                    because its current status is{" "}
                    <strong>
                      {order.order_status}
                    </strong>
                    .
                  </p>

                </div>

              ) : (

                <>

                  <button
                    type="button"
                    onClick={handleCancel}
                    disabled={cancelling}
                    className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold text-white transition ${
                      cancelling
                        ? "cursor-not-allowed bg-slate-400"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >

                    {cancelling ? (
                      <>
                        <Loader2
                          size={18}
                          className="animate-spin"
                        />

                        Cancelling Order...
                      </>
                    ) : (
                      <>
                        <XCircle size={18} />

                        Confirm Cancel Order
                      </>
                    )}

                  </button>


                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/orders/${order.id}`
                      )
                    }
                    disabled={cancelling}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                  >

                    <ArrowLeft size={17} />

                    Keep My Order

                  </button>

                </>

              )}

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}