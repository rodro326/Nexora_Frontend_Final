import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Filter,
  Eye,
  Package,
  RefreshCw,
  ChevronDown,
  ShoppingBag,
} from "lucide-react";

// =====================================================
// ADMIN ORDERS
// =====================================================

export default function Orders() {
  const navigate = useNavigate();

  // =====================================================
  // STATES
  // =====================================================

  const [orders, setOrders] = useState([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("all");

  const [paymentFilter, setPaymentFilter] =
    useState("all");

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  // =====================================================
  // API BASE URL
  // =====================================================

  const API_URL =
    "http://127.0.0.1:8003/api";

  // =====================================================
  // FETCH ADMIN ORDERS
  // =====================================================

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      // IMPORTANT:
      // Admin has a separate authentication token.
      const token =
        localStorage.getItem("admin_token");

      if (!token) {
        setError(
          "Admin authentication token not found."
        );

        setLoading(false);
        return;
      }

      const response = await fetch(
        `${API_URL}/admin/orders`,
        {
          method: "GET",

          headers: {
            Accept:
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
          "Failed to load orders."
        );
      }

      if (!data.success) {
        throw new Error(
          data?.message ||
          "Failed to load orders."
        );
      }

      setOrders(
        Array.isArray(data.orders)
          ? data.orders
          : []
      );

    } catch (err) {

      console.error(
        "Admin orders error:",
        err
      );

      setError(
        err.message ||
        "Something went wrong while loading orders."
      );

    } finally {

      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    fetchOrders();
  }, []);

  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (amount) => {
    return `৳${Number(
      amount || 0
    ).toLocaleString("en-BD")}`;
  };

  // =====================================================
  // FORMAT DATE
  // =====================================================

  const formatDate = (date) => {

    if (!date) {
      return "-";
    }

    return new Date(
      date
    ).toLocaleDateString(
      "en-BD",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // =====================================================
  // STATUS STYLE
  // =====================================================

  const getStatusStyle = (status) => {

    switch (status) {

      case "confirmed":
        return "border-blue-200 bg-blue-50 text-blue-700";

      case "processing":
        return "border-indigo-200 bg-indigo-50 text-indigo-700";

      case "assigned":
        return "border-purple-200 bg-purple-50 text-purple-700";

      case "completed":
        return "border-green-200 bg-green-50 text-green-700";

      case "cancelled":
        return "border-red-200 bg-red-50 text-red-700";

      default:
        return "border-amber-200 bg-amber-50 text-amber-700";
    }
  };

  // =====================================================
  // PAYMENT STATUS STYLE
  // =====================================================

  const getPaymentStatusStyle = (
    status
  ) => {

    switch (status) {

      case "paid":
        return "border-green-200 bg-green-50 text-green-700";

      case "refunded":
        return "border-purple-200 bg-purple-50 text-purple-700";

      case "failed":
        return "border-red-200 bg-red-50 text-red-700";

      default:
        return "border-amber-200 bg-amber-50 text-amber-700";
    }
  };

  // =====================================================
  // FILTER ORDERS
  // =====================================================

  const filteredOrders = useMemo(() => {

    return orders.filter(
      (order) => {

        const searchValue =
          search
            .trim()
            .toLowerCase();

        const orderNumber =
          String(
            order.order_number || ""
          ).toLowerCase();

        const customerName =
          String(
            order.customer?.name || ""
          ).toLowerCase();

        const customerEmail =
          String(
            order.customer?.email || ""
          ).toLowerCase();

        const matchesSearch =
          searchValue === "" ||
          orderNumber.includes(
            searchValue
          ) ||
          customerName.includes(
            searchValue
          ) ||
          customerEmail.includes(
            searchValue
          );

        const matchesStatus =
          statusFilter === "all" ||
          order.order_status ===
            statusFilter;

        const matchesPayment =
          paymentFilter === "all" ||
          order.payment_method ===
            paymentFilter;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesPayment
        );
      }
    );

  }, [
    orders,
    search,
    statusFilter,
    paymentFilter,
  ]);

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* =================================================
          HEADER
      ================================================== */}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div className="flex items-center gap-4">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100">

            <ShoppingBag
              size={25}
              className="text-blue-600"
            />

          </div>

          <div>

            <h1 className="text-2xl font-extrabold text-slate-900">
              Orders
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage customer orders and assign technicians.
            </p>

          </div>

        </div>


        {/* REFRESH */}

        <button
          type="button"
          onClick={fetchOrders}
          disabled={loading}
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
        >

          <RefreshCw
            size={17}
            className={
              loading
                ? "animate-spin"
                : ""
            }
          />

          Refresh

        </button>

      </div>


      {/* =================================================
          ERROR
      ================================================== */}

      {error && (

        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4">

          <p className="text-sm font-bold text-red-700">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchOrders}
            className="mt-2 text-sm font-bold text-red-600 underline"
          >
            Try Again
          </button>

        </div>

      )}


      {/* =================================================
          FILTER CARD
      ================================================== */}

      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">

        <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">

          {/* SEARCH */}

          <div className="relative">

            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="Search order, customer or email..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
            />

          </div>


          {/* STATUS FILTER */}

          <div className="relative">

            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:bg-white"
            >

              <option value="all">
                All Status
              </option>

              <option value="pending">
                Pending
              </option>

              <option value="confirmed">
                Confirmed
              </option>

              <option value="processing">
                Processing
              </option>

              <option value="assigned">
                Assigned
              </option>

              <option value="completed">
                Completed
              </option>

              <option value="cancelled">
                Cancelled
              </option>

            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

          </div>


          {/* PAYMENT FILTER */}

          <div className="relative">

            <CreditCardIcon />

            <select
              value={paymentFilter}
              onChange={(e) =>
                setPaymentFilter(
                  e.target.value
                )
              }
              className="w-full cursor-pointer appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-10 text-sm font-medium text-slate-700 outline-none focus:border-blue-500 focus:bg-white"
            >

              <option value="all">
                All Payments
              </option>

              <option value="cod">
                Cash on Delivery
              </option>

              <option value="online">
                Online Payment
              </option>

            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

          </div>

        </div>

      </div>


      {/* =================================================
          LOADING
      ================================================== */}

      {loading ? (

        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

          <RefreshCw
            size={30}
            className="mx-auto animate-spin text-blue-600"
          />

          <p className="mt-4 text-sm font-bold text-slate-600">
            Loading orders...
          </p>

        </div>

      ) : (

        <>

          {/* =================================================
              SUMMARY
          ================================================== */}

          <div className="mb-5">

            <p className="text-sm font-bold text-slate-700">

              {filteredOrders.length}{" "}

              {filteredOrders.length === 1
                ? "Order"
                : "Orders"}

            </p>

            <p className="mt-1 text-xs text-slate-400">
              Showing filtered orders
            </p>

          </div>


          {/* =================================================
              EMPTY STATE
          ================================================== */}

          {filteredOrders.length ===
          0 ? (

            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">

                <Package
                  size={27}
                  className="text-slate-400"
                />

              </div>

              <h2 className="mt-4 text-lg font-extrabold text-slate-900">
                No Orders Found
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filters.
              </p>

            </div>

          ) : (

            /* =================================================
               ORDERS TABLE
            ================================================== */

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

              <div className="overflow-x-auto">

                <table className="w-full min-w-[1050px]">

                  <thead>

                    <tr className="border-b border-slate-200 bg-slate-50">

                      <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Order
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Customer
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Date
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Amount
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Payment
                      </th>

                      <th className="px-5 py-4 text-left text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Status
                      </th>

                      <th className="px-5 py-4 text-right text-xs font-extrabold uppercase tracking-wide text-slate-500">
                        Action
                      </th>

                    </tr>

                  </thead>


                  <tbody className="divide-y divide-slate-100">

                    {filteredOrders.map(
                      (order) => (

                        <tr
                          key={order.id}
                          className="transition hover:bg-slate-50"
                        >

                          {/* ORDER */}

                          <td className="px-5 py-4">

                            <p className="font-extrabold text-slate-800">
                              {order.order_number}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              ID: {order.id}
                            </p>

                          </td>


                          {/* CUSTOMER */}

                          <td className="px-5 py-4">

                            <p className="font-bold text-slate-800">
                              {order.customer?.name ||
                                "Unknown Customer"}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              {order.customer?.email ||
                                "-"}
                            </p>

                          </td>


                          {/* DATE */}

                          <td className="px-5 py-4">

                            <p className="text-sm font-medium text-slate-600">
                              {formatDate(
                                order.created_at
                              )}
                            </p>

                          </td>


                          {/* AMOUNT */}

                          <td className="px-5 py-4">

                            <p className="font-extrabold text-slate-800">
                              {formatMoney(
                                order.total_amount
                              )}
                            </p>

                          </td>


                          {/* PAYMENT */}

                          <td className="px-5 py-4">

                            <div className="space-y-1">

                              <p className="text-sm font-bold capitalize text-slate-700">

                                {order.payment_method ===
                                "online"
                                  ? "Online"
                                  : "COD"}

                              </p>

                              <span
                                className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${getPaymentStatusStyle(
                                  order.payment_status
                                )}`}
                              >

                                {order.payment_status ||
                                  "pending"}

                              </span>

                            </div>

                          </td>


                          {/* STATUS */}

                          <td className="px-5 py-4">

                            <span
                              className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-bold capitalize ${getStatusStyle(
                                order.order_status
                              )}`}
                            >

                              {order.order_status ||
                                "pending"}

                            </span>

                          </td>


                          {/* VIEW */}

                          <td className="px-5 py-4 text-right">

                            <button
                              type="button"
                              onClick={() =>
                                navigate(
                                  `/admin/orders/view/${order.id}`
                                )
                              }
                              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                            >

                              <Eye
                                size={16}
                              />

                              View

                            </button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              </div>

            </div>

          )}

        </>

      )}

    </div>
  );
}


// =====================================================
// CREDIT CARD ICON
// =====================================================

function CreditCardIcon() {

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    >

      <rect
        width="20"
        height="14"
        x="2"
        y="5"
        rx="2"
      />

      <line
        x1="2"
        x2="22"
        y1="10"
        y2="10"
      />

    </svg>
  );
}
