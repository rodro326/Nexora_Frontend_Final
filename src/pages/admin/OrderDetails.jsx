import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Package,
  User,
  MapPin,
  CreditCard,
  Truck,
  UserRoundCog,
  RefreshCcw,
  Clock3,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from "lucide-react";

export default function OrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // =====================================================
  // TEMPORARY FRONTEND DATA
  // =====================================================
  // Backend connect korar age UI design korar jonno
  // temporary data use kora hocche.
  // =====================================================

  const [orderStatus, setOrderStatus] =
    useState("processing");

  const [technician, setTechnician] =
    useState("");

  const [showTechnicians, setShowTechnicians] =
    useState(false);


  // =====================================================
  // TEMPORARY ORDER DATA
  // =====================================================

  const order = {
    id: id,
    order_number: "MOLLA-CRLLJFL6",

    created_at: "11 Aug 2026, 07:19 PM",

    customer: {
      name: "Tamim",
      email: "22303023@iubat.edu",
      phone: "01700000000",
    },

    delivery: {
      address:
        "House 12, Road 5, Mirpur, Dhaka",
      city: "Dhaka",
      area: "Mirpur",
    },

    payment: {
      method: "online",
      status: "paid",
    },

    total_amount: 108200,

    items: [
      {
        id: 1,
        name: "IPS Battery",
        sku: "YUT8",
        quantity: 6,
        price: 18000,
        subtotal: 108000,
      },
    ],

    refund: {
      status: "pending",
      amount: 108200,
      fine: 0,
    },
  };


  // =====================================================
  // TEMPORARY TECHNICIANS
  // =====================================================

  const technicians = [
    {
      id: 1,
      name: "Rahim",
      specialization:
        "IPS Specialist",
      phone: "01711111111",
      status: "Available",
    },

    {
      id: 2,
      name: "Karim",
      specialization:
        "Solar Technician",
      phone: "01822222222",
      status: "Available",
    },

    {
      id: 3,
      name: "Hasan",
      specialization:
        "Electrical Technician",
      phone: "01933333333",
      status: "Busy",
    },
  ];


  // =====================================================
  // FORMAT MONEY
  // =====================================================

  const formatMoney = (amount) => {
    return `৳${Number(
      amount || 0
    ).toLocaleString()}`;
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
  // ASSIGN TECHNICIAN
  // =====================================================

  const handleAssignTechnician = (
    selectedTechnician
  ) => {

    setTechnician(
      selectedTechnician
    );

    setShowTechnicians(false);

    setOrderStatus("assigned");
  };


  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">


      {/* =================================================
          HEADER
      ================================================== */}

      <div className="mb-6">

        <button
          type="button"
          onClick={() =>
            navigate("/admin/orders")
          }
          className="mb-4 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />

          Back to Orders
        </button>


        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100">

              <Package
                size={25}
                className="text-blue-600"
              />

            </div>


            <div>

              <p className="text-sm font-semibold text-slate-400">
                Order Details
              </p>

              <h1 className="mt-1 text-2xl font-extrabold text-slate-900">
                {order.order_number}
              </h1>

            </div>

          </div>


          {/* STATUS */}

          <div className="flex items-center gap-3">

            <span
              className={`rounded-full border px-4 py-2 text-sm font-extrabold capitalize ${getStatusStyle(
                orderStatus
              )}`}
            >
              {orderStatus}
            </span>

          </div>

        </div>

      </div>


      {/* =================================================
          ORDER SUMMARY
      ================================================== */}

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* ORDER DATE */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">

              <Clock3
                size={19}
                className="text-blue-600"
              />

            </div>

            <div>

              <p className="text-xs font-semibold text-slate-400">
                Order Date
              </p>

              <p className="mt-1 text-sm font-bold text-slate-800">
                {order.created_at}
              </p>

            </div>

          </div>

        </div>


        {/* PAYMENT */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">

              <CreditCard
                size={19}
                className="text-green-600"
              />

            </div>

            <div>

              <p className="text-xs font-semibold text-slate-400">
                Payment
              </p>

              <p className="mt-1 text-sm font-bold capitalize text-slate-800">
                {order.payment.method}
              </p>

              <span className="text-xs font-bold text-green-600">
                {order.payment.status}
              </span>

            </div>

          </div>

        </div>


        {/* TOTAL */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">

              <Package
                size={19}
                className="text-purple-600"
              />

            </div>

            <div>

              <p className="text-xs font-semibold text-slate-400">
                Total Amount
              </p>

              <p className="mt-1 text-xl font-extrabold text-slate-900">
                {formatMoney(
                  order.total_amount
                )}
              </p>

            </div>

          </div>

        </div>


        {/* TECHNICIAN */}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">

              <UserRoundCog
                size={19}
                className="text-orange-600"
              />

            </div>

            <div>

              <p className="text-xs font-semibold text-slate-400">
                Technician
              </p>

              <p className="mt-1 text-sm font-bold text-slate-800">
                {technician ||
                  "Not Assigned"}
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =================================================
          MAIN GRID
      ================================================== */}

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">


        {/* =================================================
            LEFT
        ================================================== */}

        <div className="space-y-6">


          {/* =================================================
              CUSTOMER INFORMATION
          ================================================== */}

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50">

                  <User
                    size={20}
                    className="text-blue-600"
                  />

                </div>

                <div>

                  <h2 className="font-extrabold text-slate-900">
                    Customer Information
                  </h2>

                  <p className="text-xs text-slate-400">
                    Customer details
                  </p>

                </div>

              </div>

            </div>


            <div className="grid gap-5 p-5 sm:grid-cols-3">

              <div>

                <p className="text-xs font-semibold text-slate-400">
                  Name
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {order.customer.name}
                </p>

              </div>


              <div>

                <p className="text-xs font-semibold text-slate-400">
                  Email
                </p>

                <p className="mt-1 break-all font-semibold text-slate-700">
                  {order.customer.email}
                </p>

              </div>


              <div>

                <p className="text-xs font-semibold text-slate-400">
                  Phone
                </p>

                <p className="mt-1 font-bold text-slate-800">
                  {order.customer.phone}
                </p>

              </div>

            </div>

          </div>


          {/* =================================================
              DELIVERY INFORMATION
          ================================================== */}

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">

                  <MapPin
                    size={20}
                    className="text-red-500"
                  />

                </div>

                <div>

                  <h2 className="font-extrabold text-slate-900">
                    Delivery Information
                  </h2>

                  <p className="text-xs text-slate-400">
                    Customer delivery address
                  </p>

                </div>

              </div>

            </div>


            <div className="p-5">

              <p className="font-bold text-slate-800">
                {order.delivery.address}
              </p>

              <p className="mt-2 text-sm text-slate-500">
                {order.delivery.area},{" "}
                {order.delivery.city}
              </p>

            </div>

          </div>


          {/* =================================================
              PRODUCTS
          ================================================== */}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">

                  <ShoppingBagIcon />

                </div>

                <div>

                  <h2 className="font-extrabold text-slate-900">
                    Ordered Products
                  </h2>

                  <p className="text-xs text-slate-400">
                    Products included in this order
                  </p>

                </div>

              </div>

            </div>


            <div className="overflow-x-auto">

              <table className="w-full min-w-[650px]">

                <thead>

                  <tr className="border-b border-slate-100 bg-slate-50">

                    <th className="px-5 py-4 text-left text-xs font-extrabold uppercase text-slate-500">
                      Product
                    </th>

                    <th className="px-5 py-4 text-center text-xs font-extrabold uppercase text-slate-500">
                      Price
                    </th>

                    <th className="px-5 py-4 text-center text-xs font-extrabold uppercase text-slate-500">
                      Qty
                    </th>

                    <th className="px-5 py-4 text-right text-xs font-extrabold uppercase text-slate-500">
                      Subtotal
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {order.items.map(
                    (item) => (

                      <tr
                        key={item.id}
                        className="border-b border-slate-100 last:border-0"
                      >

                        <td className="px-5 py-5">

                          <div>

                            <p className="font-extrabold text-slate-800">
                              {item.name}
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              SKU: {item.sku}
                            </p>

                          </div>

                        </td>


                        <td className="px-5 py-5 text-center font-semibold text-slate-700">
                          {formatMoney(
                            item.price
                          )}
                        </td>


                        <td className="px-5 py-5 text-center font-bold text-slate-700">
                          {item.quantity}
                        </td>


                        <td className="px-5 py-5 text-right font-extrabold text-slate-900">
                          {formatMoney(
                            item.subtotal
                          )}
                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>


            {/* TOTAL */}

            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-5">

              <span className="font-bold text-slate-600">
                Total
              </span>

              <span className="text-xl font-extrabold text-slate-900">
                {formatMoney(
                  order.total_amount
                )}
              </span>

            </div>

          </div>


          {/* =================================================
              REFUND INFORMATION
          ================================================== */}

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">

                  <RefreshCcw
                    size={20}
                    className="text-orange-600"
                  />

                </div>

                <div>

                  <h2 className="font-extrabold text-slate-900">
                    Refund Information
                  </h2>

                  <p className="text-xs text-slate-400">
                    Refund request status
                  </p>

                </div>

              </div>

            </div>


            <div className="p-5">

              {order.refund ? (

                <div className="grid gap-4 sm:grid-cols-3">

                  <div>

                    <p className="text-xs font-semibold text-slate-400">
                      Refund Status
                    </p>

                    <span className="mt-2 inline-flex rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-xs font-extrabold capitalize text-orange-700">
                      {order.refund.status}
                    </span>

                  </div>


                  <div>

                    <p className="text-xs font-semibold text-slate-400">
                      Fine
                    </p>

                    <p className="mt-1 font-extrabold text-slate-800">
                      {order.refund.fine}%
                    </p>

                  </div>


                  <div>

                    <p className="text-xs font-semibold text-slate-400">
                      Refund Amount
                    </p>

                    <p className="mt-1 font-extrabold text-slate-800">
                      {formatMoney(
                        order.refund.amount
                      )}
                    </p>

                  </div>

                </div>

              ) : (

                <p className="text-sm text-slate-500">
                  No refund request for this order.
                </p>

              )}

            </div>

          </div>

        </div>


        {/* =================================================
            RIGHT
        ================================================== */}

        <div className="space-y-6">


          {/* =================================================
              ORDER STATUS
          ================================================== */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50">

                <Truck
                  size={20}
                  className="text-indigo-600"
                />

              </div>

              <div>

                <h2 className="font-extrabold text-slate-900">
                  Order Status
                </h2>

                <p className="text-xs text-slate-400">
                  Manage order progress
                </p>

              </div>

            </div>


            <div className="relative mt-5">

              <select
                value={orderStatus}
                onChange={(e) =>
                  setOrderStatus(
                    e.target.value
                  )
                }
                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-bold capitalize text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white"
              >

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
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

            </div>


            <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-400">

              <AlertCircle
                size={15}
                className="mt-0.5 flex-shrink-0"
              />

              Status update will be connected
              with the backend later.

            </p>

          </div>


          {/* =================================================
              TECHNICIAN ASSIGNMENT
          ================================================== */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50">

                <UserRoundCog
                  size={20}
                  className="text-purple-600"
                />

              </div>

              <div>

                <h2 className="font-extrabold text-slate-900">
                  Assign Technician
                </h2>

                <p className="text-xs text-slate-400">
                  Assign this order to a technician
                </p>

              </div>

            </div>


            {/* CURRENT TECHNICIAN */}

            <div className="mt-5 rounded-xl bg-slate-50 p-4">

              <p className="text-xs font-semibold text-slate-400">
                Currently Assigned
              </p>

              <p className="mt-1 font-extrabold text-slate-800">
                {technician ||
                  "No technician assigned"}
              </p>

            </div>


            {/* TECHNICIAN BUTTON */}

            <button
              type="button"
              onClick={() =>
                setShowTechnicians(
                  !showTechnicians
                )
              }
              className="mt-4 flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
            >

              <span>
                Select Technician
              </span>

              <ChevronDown
                size={18}
              />

            </button>


            {/* TECHNICIANS */}

            {showTechnicians && (

              <div className="mt-3 space-y-2">

                {technicians.map(
                  (item) => (

                    <button
                      key={item.id}
                      type="button"
                      disabled={
                        item.status ===
                        "Busy"
                      }
                      onClick={() =>
                        handleAssignTechnician(
                          item.name
                        )
                      }
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        item.status ===
                        "Busy"
                          ? "cursor-not-allowed border-slate-100 bg-slate-50 opacity-50"
                          : "cursor-pointer border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50"
                      }`}
                    >

                      <div className="flex items-center justify-between">

                        <div>

                          <p className="font-extrabold text-slate-800">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-slate-500">
                            {item.specialization}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {item.phone}
                          </p>

                        </div>


                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                            item.status ===
                            "Available"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {item.status}
                        </span>

                      </div>

                    </button>

                  )
                )}

              </div>

            )}


            {technician && (

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3">

                <CheckCircle2
                  size={17}
                  className="text-green-600"
                />

                <p className="text-xs font-bold text-green-700">
                  Technician assigned successfully.
                </p>

              </div>

            )}

          </div>


          {/* =================================================
              QUICK ACTIONS
          ================================================== */}

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <h2 className="font-extrabold text-slate-900">
              Quick Actions
            </h2>


            <div className="mt-4 space-y-2">

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/admin/refunds"
                  )
                }
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700"
              >

                <RefreshCcw
                  size={17}
                />

                View Refund Requests

              </button>


              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/admin/warranty"
                  )
                }
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >

                <Package
                  size={17}
                />

                View Warranty

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}


// =====================================================
// SMALL SHOPPING BAG ICON
// =====================================================

function ShoppingBagIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-purple-600"
    >
      <path d="M6 2l1 4h10l1-4" />
      <path d="M5 6h14l1 16H4L5 6z" />
      <path d="M9 10a3 3 0 0 0 6 0" />
    </svg>
  );
}