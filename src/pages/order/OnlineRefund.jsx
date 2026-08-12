import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  CreditCard,
  Loader2,
  RotateCcw,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import Navbar from "../../components/navbar/Navbar";
import api from "../../services/api";


const REFUND_STYLES = `
/* =========================================================
   RAW CSS — reproduces every Tailwind utility class used
   below. Embedded as a single self-contained .jsx file.
========================================================= */

*, *::before, *::after { box-sizing: border-box; }

/* ---------- display / layout ---------- */
.flex { display: flex; }
.inline-flex { display: inline-flex; }
.grid { display: grid; }
.block { display: block; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.flex-shrink-0 { flex-shrink: 0; }
.text-center { text-align: center; }

/* ---------- sizing ---------- */
.min-h-screen { min-height: 100vh; }
.min-h-\[calc\(100vh-84px\)\] { min-height: calc(100vh - 84px); }
.max-w-\[900px\] { max-width: 900px; }
.max-w-\[1000px\] { max-width: 1000px; }
.mx-auto { margin-left: auto; margin-right: auto; }
.w-12 { width: 48px; }
.w-full { width: 100%; }
.h-12 { height: 48px; }
.h-fit { height: fit-content; }

/* ---------- grid columns ---------- */
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.lg\:grid-cols-\[1fr_350px\] { }
@media (min-width: 1024px) {
  .lg\:grid-cols-\[1fr_350px\] { grid-template-columns: 1fr 350px; }
}

/* ---------- gap ---------- */
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.gap-4 { gap: 16px; }
.gap-6 { gap: 24px; }

/* ---------- margin ---------- */
.ml-1 { margin-left: 4px; }
.mt-0\.5 { margin-top: 2px; }
.mt-1 { margin-top: 4px; }
.mt-2 { margin-top: 8px; }
.mt-4 { margin-top: 16px; }
.mt-5 { margin-top: 20px; }
.mt-6 { margin-top: 24px; }
.mb-2 { margin-bottom: 8px; }
.mb-6 { margin-bottom: 24px; }
.pt-4 { padding-top: 16px; }

/* ---------- padding ---------- */
.p-4 { padding: 16px; }
.p-5 { padding: 20px; }
.p-6 { padding: 24px; }
.p-8 { padding: 32px; }
.px-4 { padding-left: 16px; padding-right: 16px; }
.px-5 { padding-left: 20px; padding-right: 20px; }
.py-3 { padding-top: 12px; padding-bottom: 12px; }
.py-4 { padding-top: 16px; padding-bottom: 16px; }
.py-7 { padding-top: 28px; padding-bottom: 28px; }
.py-8 { padding-top: 32px; padding-bottom: 32px; }
.py-12 { padding-top: 48px; padding-bottom: 48px; }

.sm\:px-6 { }
@media (min-width: 640px) {
  .sm\:px-6 { padding-left: 24px; padding-right: 24px; }
}
.sm\:p-7 { }
@media (min-width: 640px) {
  .sm\:p-7 { padding: 28px; }
}
.lg\:px-8 { }
@media (min-width: 1024px) {
  .lg\:px-8 { padding-left: 32px; padding-right: 32px; }
}

/* ---------- space-y (stack spacing) ---------- */
.space-y-4 > * + * { margin-top: 16px; }
.space-y-5 > * + * { margin-top: 20px; }

/* ---------- borders ---------- */
.border { border-width: 1px; border-style: solid; border-color: #e2e8f0; }
.border-t { border-top-width: 1px; border-top-style: solid; }
.border-b { border-bottom-width: 1px; border-bottom-style: solid; }

.border-slate-100 { border-color: #f1f5f9; }
.border-slate-200 { border-color: #e2e8f0; }
.border-red-200 { border-color: #fecaca; }
.border-green-200 { border-color: #bbf7d0; }
.border-orange-200 { border-color: #fed7aa; }

.focus\:border-blue-500:focus { border-color: #3b82f6; }

/* ---------- border radius ---------- */
.rounded-xl { border-radius: 12px; }
.rounded-2xl { border-radius: 16px; }
.rounded-\[24px\] { border-radius: 24px; }
.rounded-\[26px\] { border-radius: 26px; }

/* ---------- shadow ---------- */
.shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }

/* ---------- background colors ---------- */
.bg-white { background-color: #ffffff; }
.bg-slate-50 { background-color: #f8fafc; }
.bg-slate-300 { background-color: #cbd5e1; }
.bg-blue-600 { background-color: #2563eb; }
.bg-green-50 { background-color: #f0fdf4; }
.bg-red-50 { background-color: #fef2f2; }
.bg-orange-50 { background-color: #fff7ed; }
.bg-orange-500 { background-color: #f97316; }

.hover\:bg-blue-700:hover { background-color: #1d4ed8; }
.hover\:bg-orange-600:hover { background-color: #ea580c; }
.focus\:bg-white:focus { background-color: #ffffff; }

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
.text-orange-500 { color: #f97316; }
.text-orange-600 { color: #ea580c; }
.text-orange-700 { color: #c2410c; }
.text-orange-800 { color: #9a3412; }
.text-red-500 { color: #ef4444; }
.text-red-600 { color: #dc2626; }
.text-red-700 { color: #b91c1c; }
.text-red-800 { color: #991b1b; }

.hover\:text-blue-700:hover { color: #1d4ed8; }

/* ---------- typography ---------- */
.text-xs { font-size: 12px; line-height: 16px; }
.text-sm { font-size: 14px; line-height: 20px; }
.text-xl { font-size: 20px; line-height: 28px; }
.text-2xl { font-size: 24px; line-height: 32px; }

.sm\:text-3xl { }
@media (min-width: 640px) {
  .sm\:text-3xl { font-size: 30px; line-height: 36px; }
}

.leading-5 { line-height: 20px; }
.leading-6 { line-height: 24px; }

.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }

/* ---------- form controls ---------- */
.outline-none { outline: none; }
.resize-none { resize: none; }

.focus\:ring-4:focus { box-shadow: 0 0 0 4px var(--co-ring-color, rgba(239, 246, 255, 1)); }
.focus\:ring-blue-50:focus { --co-ring-color: #eff6ff; }

.disabled\:cursor-not-allowed:disabled { cursor: not-allowed; }
.disabled\:opacity-60:disabled { opacity: 0.6; }

select, textarea, button, input {
  font-family: inherit;
}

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

`;

export default function OnlineRefund() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");

  // =====================================================
  // FETCH ORDER
  // =====================================================

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", {
          state: {
            from: `/orders/${id}/refund`,
          },
        });

        return;
      }

      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `/orders/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (
          !response.data?.success ||
          !response.data?.order
        ) {
          throw new Error(
            "Order information could not be loaded."
          );
        }

        setOrder(response.data.order);

      } catch (err) {
        console.error(
          "Refund order fetch error:",
          err
        );

        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          navigate("/login", {
            state: {
              from: `/orders/${id}/refund`,
            },
          });

          return;
        }

        if (err.response?.status === 404) {
          setError("Order not found.");
        } else {
          setError(
            err.response?.data?.message ||
              "Unable to load order information."
          );
        }

      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id, navigate]);


  // =====================================================
  // CALCULATE REFUND ELIGIBILITY
  // =====================================================

  const refundInfo = useMemo(() => {
    if (!order) {
      return {
        eligible: false,
        finePercent: 0,
        fineAmount: 0,
        refundAmount: 0,
        elapsedMinutes: 0,
        period: "",
      };
    }

    const createdTime =
      new Date(order.created_at).getTime();

    const now =
      new Date().getTime();

    const elapsedMinutes = Math.max(
      0,
      Math.floor(
        (now - createdTime) / 60000
      )
    );

    const totalAmount =
      Number(order.total_amount || 0);

    let eligible = false;
    let finePercent = 0;
    let period = "";

    // 0 - 30 minutes
    if (elapsedMinutes <= 30) {
      eligible = true;
      finePercent = 0;
      period = "Within 30 minutes";

    // 30 minutes - 3 hours
    } else if (elapsedMinutes <= 180) {
      eligible = true;
      finePercent = 10;
      period = "30 minutes to 3 hours";

    // More than 3 hours
    } else {
      eligible = false;
      finePercent = 0;
      period = "Refund period expired";
    }

    const fineAmount =
      (totalAmount * finePercent) / 100;

    const refundAmount =
      totalAmount - fineAmount;

    return {
      eligible,
      finePercent,
      fineAmount,
      refundAmount,
      elapsedMinutes,
      period,
    };
  }, [order]);


  // =====================================================
  // PAYMENT METHOD CHECK
  // =====================================================

  const getPaymentMethod = () => {
    if (!order?.notes) {
      return null;
    }

    try {
      const notes =
        typeof order.notes === "string"
          ? JSON.parse(order.notes)
          : order.notes;

      return notes?.payment_method || null;

    } catch {
      return null;
    }
  };


  // =====================================================
  // SUBMIT REFUND
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!refundInfo.eligible) {
      alert(
        "This order is no longer eligible for a refund."
      );

      return;
    }

    if (!reason.trim()) {
      alert("Please select a refund reason.");

      return;
    }

    const token =
      localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: {
          from: `/orders/${id}/refund`,
        },
      });

      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const response = await api.post(
        `/orders/${id}/refund`,
        {
          reason: reason,
          description:
            description.trim() || null,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      if (!response.data?.success) {
        throw new Error(
          response.data?.message ||
            "Refund request failed."
        );
      }

      alert(
        "Refund request submitted successfully."
      );

      navigate(`/orders/${id}`);

    } catch (err) {
      console.error(
        "Refund submission error:",
        err
      );

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", {
          state: {
            from: `/orders/${id}/refund`,
          },
        });

        return;
      }

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to submit refund request."
      );

    } finally {
      setSubmitting(false);
    }
  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">

        <style>{REFUND_STYLES}</style>
        <Navbar />

        <div className="flex min-h-[calc(100vh-84px)] items-center justify-center">

          <div className="flex flex-col items-center gap-3">

            <Loader2
              size={34}
              className="animate-spin text-blue-600"
            />

            <p className="text-sm font-medium text-slate-500">
              Loading refund information...
            </p>

          </div>

        </div>

      </div>
    );
  }


  // =====================================================
  // ERROR
  // =====================================================

  if (error && !order) {
    return (
      <div className="min-h-screen bg-slate-50">

        <style>{REFUND_STYLES}</style>
        <Navbar />

        <main className="mx-auto max-w-[900px] px-4 py-12 sm:px-6">

          <div className="rounded-[26px] border border-red-200 bg-white p-8 text-center shadow-sm">

            <AlertCircle
              size={45}
              className="mx-auto text-red-500"
            />

            <h1 className="mt-4 text-xl font-extrabold text-slate-900">
              Unable to Load Refund
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              {error}
            </p>

            <button
              type="button"
              onClick={() =>
                navigate("/my-orders")
              }
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              <ArrowLeft size={17} />
              Back to My Orders
            </button>

          </div>

        </main>

      </div>
    );
  }


  const paymentMethod =
    getPaymentMethod();

  const isOnlinePaid =
    paymentMethod === "online" &&
    order?.payment_status === "paid";


  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-slate-50">

      <style>{REFUND_STYLES}</style>
        <Navbar />


      {/* =================================================
          HEADER
      ================================================== */}

      <header className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-[1000px] px-4 py-7 sm:px-6 lg:px-8">

          <button
            type="button"
            onClick={() =>
              navigate(`/orders/${id}`)
            }
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Order Details
          </button>

          <div className="mt-5 flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50">

              <RotateCcw
                size={24}
                className="text-orange-600"
              />

            </div>

            <div>

              <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Request Refund
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Submit a refund request for your online payment.
              </p>

            </div>

          </div>

        </div>

      </header>


      {/* =================================================
          MAIN
      ================================================== */}

      <main className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 lg:px-8">

        {/* ===============================================
            NOT ONLINE PAID
        ================================================ */}

        {!isOnlinePaid && (
          <div className="mb-6 rounded-[24px] border border-red-200 bg-red-50 p-5">

            <div className="flex items-start gap-3">

              <AlertCircle
                size={21}
                className="mt-0.5 flex-shrink-0 text-red-600"
              />

              <div>

                <h2 className="font-bold text-red-800">
                  Refund Not Available
                </h2>

                <p className="mt-1 text-sm leading-6 text-red-700">
                  Refund is available only for
                  successfully paid online orders.
                </p>

              </div>

            </div>

          </div>
        )}


        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_350px]">

          {/* ===============================================
              REFUND FORM
          ================================================ */}

          <section className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

            <div className="flex items-center gap-3">

              <ShieldCheck
                size={22}
                className="text-green-600"
              />

              <h2 className="text-xl font-extrabold text-slate-900">
                Refund Request
              </h2>

            </div>


            {/* ORDER NUMBER */}

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">

              <p className="text-xs text-slate-400">
                Order Number
              </p>

              <p className="mt-1 font-extrabold text-slate-900">
                {order?.order_number}
              </p>

            </div>


            {/* REFUND ELIGIBILITY */}

            <div
              className={`mt-5 rounded-2xl border p-4 ${
                refundInfo.eligible
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }`}
            >

              <div className="flex items-start gap-3">

                {refundInfo.eligible ? (
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 flex-shrink-0 text-green-600"
                  />
                ) : (
                  <AlertCircle
                    size={21}
                    className="mt-0.5 flex-shrink-0 text-red-600"
                  />
                )}

                <div>

                  <p
                    className={`font-bold ${
                      refundInfo.eligible
                        ? "text-green-800"
                        : "text-red-800"
                    }`}
                  >
                    {refundInfo.eligible
                      ? "Refund Eligible"
                      : "Refund Not Eligible"}
                  </p>

                  <p
                    className={`mt-1 text-sm ${
                      refundInfo.eligible
                        ? "text-green-700"
                        : "text-red-700"
                    }`}
                  >
                    {refundInfo.period}
                  </p>

                </div>

              </div>

            </div>


            {/* REASON */}

            <form
              onSubmit={handleSubmit}
              className="mt-6"
            >

              <label className="mb-2 block text-sm font-bold text-slate-700">
                Refund Reason
              </label>

              <select
                value={reason}
                onChange={(e) =>
                  setReason(e.target.value)
                }
                disabled={
                  !refundInfo.eligible ||
                  !isOnlinePaid ||
                  submitting
                }
                className="w-full cursor-pointer rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
              >

                <option value="">
                  Select a reason
                </option>

                <option value="Changed my mind">
                  Changed my mind
                </option>

                <option value="Ordered by mistake">
                  Ordered by mistake
                </option>

                <option value="Found a better price">
                  Found a better price
                </option>

                <option value="Product no longer needed">
                  Product no longer needed
                </option>

                <option value="Incorrect order">
                  Incorrect order
                </option>

                <option value="Other">
                  Other
                </option>

              </select>


              {/* DESCRIPTION */}

              <label className="mt-5 mb-2 block text-sm font-bold text-slate-700">
                Additional Details
                <span className="ml-1 font-normal text-slate-400">
                  (Optional)
                </span>
              </label>

              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(
                    e.target.value
                  )
                }
                disabled={
                  !refundInfo.eligible ||
                  !isOnlinePaid ||
                  submitting
                }
                rows={5}
                placeholder="Tell us why you want to request a refund..."
                className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
              />


              {/* ERROR */}

              {error && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4">

                  <p className="text-sm font-semibold text-red-700">
                    {error}
                  </p>

                </div>
              )}


              {/* SUBMIT */}

              <button
                type="submit"
                disabled={
                  !refundInfo.eligible ||
                  !isOnlinePaid ||
                  submitting
                }
                className={`mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-4 text-sm font-extrabold text-white shadow-sm transition ${
                  !refundInfo.eligible ||
                  !isOnlinePaid ||
                  submitting
                    ? "cursor-not-allowed bg-slate-300"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
              >

                {submitting ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />

                    Submitting...
                  </>
                ) : (
                  <>
                    <RotateCcw size={18} />

                    Submit Refund Request
                  </>
                )}

              </button>

            </form>

          </section>


          {/* ===============================================
              REFUND SUMMARY
          ================================================ */}

          <aside className="h-fit space-y-5">

            {/* AMOUNT */}

            <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <CreditCard
                  size={21}
                  className="text-blue-600"
                />

                <h2 className="font-extrabold text-slate-900">
                  Refund Summary
                </h2>

              </div>


              <div className="mt-6 space-y-4">

                <div className="flex justify-between text-sm">

                  <span className="text-slate-500">
                    Original Amount
                  </span>

                  <span className="font-bold text-slate-800">
                    ৳
                    {Number(
                      order?.total_amount || 0
                    ).toLocaleString()}
                  </span>

                </div>


                <div className="flex justify-between text-sm">

                  <span className="text-slate-500">
                    Fine
                  </span>

                  <span
                    className={`font-bold ${
                      refundInfo.finePercent > 0
                        ? "text-red-600"
                        : "text-green-600"
                    }`}
                  >
                    {refundInfo.finePercent}%
                  </span>

                </div>


                <div className="flex justify-between text-sm">

                  <span className="text-slate-500">
                    Fine Amount
                  </span>

                  <span className="font-bold text-red-600">
                    {refundInfo.fineAmount > 0
                      ? `- ৳${refundInfo.fineAmount.toLocaleString()}`
                      : "৳0"}
                  </span>

                </div>


                <div className="border-t border-slate-100 pt-4">

                  <div className="flex items-center justify-between">

                    <span className="font-extrabold text-slate-900">
                      Refund Amount
                    </span>

                    <span className="text-xl font-extrabold text-green-600">
                      ৳
                      {refundInfo.refundAmount.toLocaleString()}
                    </span>

                  </div>

                </div>

              </div>

            </div>


            {/* POLICY */}

            <div className="rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">

                <Clock3
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="font-extrabold text-slate-900">
                  Refund Policy
                </h2>

              </div>


              <div className="mt-5 space-y-4">

                <div className="rounded-2xl border border-green-200 bg-green-50 p-4">

                  <p className="text-sm font-bold text-green-800">
                    Within 30 minutes
                  </p>

                  <p className="mt-1 text-xs leading-5 text-green-700">
                    Refund is available with
                    <strong> 0% fine</strong>.
                  </p>

                </div>


                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">

                  <p className="text-sm font-bold text-orange-800">
                    30 minutes – 3 hours
                  </p>

                  <p className="mt-1 text-xs leading-5 text-orange-700">
                    Refund is available with
                    <strong> 10% fine</strong>.
                  </p>

                </div>


                <div className="rounded-2xl border border-red-200 bg-red-50 p-4">

                  <p className="text-sm font-bold text-red-800">
                    After 3 hours
                  </p>

                  <p className="mt-1 text-xs leading-5 text-red-700">
                    This order is no longer eligible
                    for a refund.
                  </p>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </main>

    </div>
  );
}