import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ClipboardList,
  Clock3,
  CheckCircle2,
  Wrench,
  RefreshCw,
  AlertCircle,
  XCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function MyBookings() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const [notification, setNotification] = useState({
    show: false,
    type: "",
    message: "",
  });

  // =====================================================
  // NOTIFICATION
  // =====================================================

  const showNotification = (type, message) => {
    setNotification({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        message: "",
      });
    }, 3500);
  };

  // =====================================================
  // LOAD BOOKINGS
  // =====================================================

  const loadBookings = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        "/service-bookings"
      );

      console.log(
        "My Service Bookings:",
        response.data
      );

      const bookings =
        response.data?.bookings || [];

      // Extra safety:
      // cancelled bookings will not appear
      // even if backend accidentally sends them.
      const activeBookings = bookings.filter(
        (booking) =>
          String(
            booking.booking_status || ""
          ).toLowerCase() !== "cancelled"
      );

      setRequests(activeBookings);

    } catch (error) {
      console.error(
        "Failed to load service bookings:",
        error
      );

      console.error(
        "Server Response:",
        error.response?.data
      );

      setRequests([]);

      showNotification(
        "error",
        error.response?.data?.message ||
          "Unable to load your service requests."
      );

    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // INITIAL LOAD
  // =====================================================

  useEffect(() => {
    loadBookings();
  }, []);

  // =====================================================
  // SERVICE ICON
  // =====================================================

  const getServiceIcon = (service) => {
    const value = String(
      service || ""
    ).toLowerCase();

    if (
      value.includes("replacement")
    ) {
      return RefreshCw;
    }

    return Wrench;
  };

  // =====================================================
  // STATUS CLASS
  // =====================================================

  const getStatusClass = (status) => {
    const value = String(
      status || "pending"
    ).toLowerCase();

    if (
      value.includes("complete") ||
      value.includes("solved") ||
      value.includes("done")
    ) {
      return "status-completed";
    }

    if (
      value.includes("progress") ||
      value.includes("assigned") ||
      value.includes("accepted") ||
      value.includes("processing") ||
      value.includes("working") ||
      value.includes("on_the_way") ||
      value.includes("confirmed")
    ) {
      return "status-progress";
    }

    if (
      value.includes("cancel") ||
      value.includes("reject")
    ) {
      return "status-cancelled";
    }

    return "status-pending";
  };

  // =====================================================
  // STATUS ICON
  // =====================================================

  const getStatusIcon = (status) => {
    const value = String(
      status || "pending"
    ).toLowerCase();

    if (
      value.includes("complete") ||
      value.includes("solved") ||
      value.includes("done")
    ) {
      return <CheckCircle2 size={15} />;
    }

    if (
      value.includes("cancel") ||
      value.includes("reject")
    ) {
      return <AlertCircle size={15} />;
    }

    return <Clock3 size={15} />;
  };

  // =====================================================
  // CAN CANCEL CHECK
  // =====================================================

  const canCancelBooking = (request) => {
    const status = String(
      request.booking_status ||
        request.status ||
        ""
    ).toLowerCase();

    if (status !== "pending") {
      return false;
    }

    if (!request.created_at) {
      return false;
    }

    const createdTime =
      new Date(request.created_at).getTime();

    if (Number.isNaN(createdTime)) {
      return false;
    }

    const now = Date.now();

    const thirtyMinutes =
      30 * 60 * 1000;

    return (
      now - createdTime <
      thirtyMinutes
    );
  };

  // =====================================================
  // REMAINING TIME
  // =====================================================

  const getRemainingSeconds = (
    request
  ) => {
    if (!request.created_at) {
      return 0;
    }

    const createdTime =
      new Date(
        request.created_at
      ).getTime();

    if (Number.isNaN(createdTime)) {
      return 0;
    }

    const expiryTime =
      createdTime +
      30 * 60 * 1000;

    const remaining =
      expiryTime - Date.now();

    if (remaining <= 0) {
      return 0;
    }

    return Math.floor(
      remaining / 1000
    );
  };

  // =====================================================
  // FORMAT REMAINING TIME
  // =====================================================

  const formatRemainingTime = (
    request
  ) => {
    const seconds =
      getRemainingSeconds(request);

    const minutes =
      Math.floor(seconds / 60);

    const remainingSeconds =
      seconds % 60;

    return `${String(
      minutes
    ).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  // =====================================================
  // CANCEL REQUEST
  // =====================================================

  const handleCancel = async (
    request
  ) => {
    const bookingId =
      request.id;

    if (!bookingId) {
      showNotification(
        "error",
        "Booking ID not found."
      );

      return;
    }

    if (!canCancelBooking(request)) {
      showNotification(
        "error",
        "The 30-minute cancellation period has expired."
      );

      return;
    }

    const confirmed =
      window.confirm(
        "Are you sure you want to cancel this service request?"
      );

    if (!confirmed) {
      return;
    }

    try {
      setCancellingId(
        bookingId
      );

      const response =
        await api.post(
          `/service-bookings/${bookingId}/cancel`
        );

      console.log(
        "Cancel Response:",
        response.data
      );

      if (
        response.data?.success
      ) {
        // Immediately remove from screen.
        setRequests((prev) =>
          prev.filter(
            (item) =>
              item.id !== bookingId
          )
        );

        showNotification(
          "success",
          "Service request cancelled successfully."
        );
      } else {
        showNotification(
          "error",
          response.data?.message ||
            "Unable to cancel the request."
        );
      }

    } catch (error) {
      console.error(
        "Cancel Service Request Error:",
        error
      );

      console.error(
        "Server Response:",
        error.response?.data
      );

      showNotification(
        "error",
        error.response?.data?.message ||
          "Unable to cancel this service request."
      );

    } finally {
      setCancellingId(null);
    }
  };

  // =====================================================
  // REFRESH TIMER
  // =====================================================

  const [, setCurrentTime] =
    useState(Date.now());

  useEffect(() => {
    const timer =
      setInterval(() => {
        setCurrentTime(
          Date.now()
        );
      }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  // =====================================================
  // BACK
  // =====================================================

  const handleBack = () => {
    navigate("/services");
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <main className="nexora-my-bookings-page">

      {/* =================================================
          CSS
      ================================================== */}

      <style>{`

        .nexora-my-bookings-page {
          min-height: 100vh;
          background: #f8fafc;
          color: #0f172a;

          padding:
            40px 0 80px;

          font-family:
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            Helvetica,
            Arial,
            sans-serif;
        }

        .nexora-my-bookings-page *,
        .nexora-my-bookings-page
        *::before,
        .nexora-my-bookings-page
        *::after {
          box-sizing: border-box;
        }

        .nexora-my-bookings-container {
          width: 100%;
          max-width: 1050px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* =================================================
           NOTIFICATION
        ================================================== */

        .nexora-booking-notification {
          position: fixed;

          top: 24px;
          right: 24px;

          z-index: 99999;

          width:
            min(
              420px,
              calc(100vw - 32px)
            );

          padding: 15px 17px;

          border-radius: 14px;

          background: #ffffff;

          box-shadow:
            0 20px 45px
            rgba(15, 23, 42, 0.16);

          font-size: 13px;
          font-weight: 650;

          animation:
            nexoraBookingNotificationIn
            0.25s ease;
        }

        .nexora-booking-notification.success {
          border:
            1px solid #bbf7d0;

          color: #166534;

          background: #f0fdf4;
        }

        .nexora-booking-notification.error {
          border:
            1px solid #fecaca;

          color: #b91c1c;

          background: #fef2f2;
        }

        @keyframes nexoraBookingNotificationIn {

          from {
            opacity: 0;
            transform:
              translateY(-10px);
          }

          to {
            opacity: 1;
            transform:
              translateY(0);
          }

        }

        /* =================================================
           TOP BAR
        ================================================== */

        .nexora-my-bookings-topbar {
          margin-bottom: 35px;
        }

        .nexora-back-btn {
          display: inline-flex;

          align-items: center;

          gap: 8px;

          min-height: 42px;

          padding:
            0 15px;

          border:
            1px solid #e2e8f0;

          border-radius: 9px;

          background: #ffffff;

          color: #334155;

          font-size: 13px;

          font-weight: 700;

          cursor: pointer;

          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .nexora-back-btn:hover {
          background: #f1f5f9;

          transform:
            translateX(-2px);
        }

        /* =================================================
           HEADER
        ================================================== */

        .nexora-my-bookings-heading {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 30px;

          margin-bottom: 30px;
        }

        .nexora-bookings-label {
          color: #2563eb;

          font-size: 11px;

          font-weight: 850;

          letter-spacing:
            0.12em;
        }

        .nexora-my-bookings-heading h1 {
          margin:
            7px 0 8px;

          font-size: 38px;

          line-height: 1.1;

          letter-spacing:
            -0.035em;
        }

        .nexora-my-bookings-heading p {
          margin: 0;

          color: #64748b;

          font-size: 14px;

          line-height: 1.6;
        }

        .nexora-bookings-count {
          min-width: 125px;
          min-height: 90px;

          display: flex;

          flex-direction: column;

          align-items: center;

          justify-content: center;

          border:
            1px solid #dbeafe;

          border-radius: 15px;

          background: #eff6ff;

          color: #2563eb;
        }

        .nexora-bookings-count span {
          margin-top: 3px;

          font-size: 25px;

          font-weight: 850;
        }

        .nexora-bookings-count small {
          color: #64748b;

          font-size: 11px;
        }

        /* =================================================
           LOADING
        ================================================== */

        .nexora-loading-bookings {
          min-height: 300px;

          display: flex;

          align-items: center;

          justify-content: center;

          border:
            1px solid #e2e8f0;

          border-radius: 18px;

          background: #ffffff;

          color: #64748b;

          font-size: 14px;
        }

        .nexora-loading-spinner {
          width: 20px;
          height: 20px;

          margin-right: 10px;

          border:
            2px solid #dbeafe;

          border-top-color:
            #2563eb;

          border-radius: 50%;

          animation:
            nexoraBookingSpin
            0.7s linear infinite;
        }

        @keyframes nexoraBookingSpin {

          to {
            transform:
              rotate(360deg);
          }

        }

        /* =================================================
           EMPTY
        ================================================== */

        .nexora-empty-bookings {
          padding:
            70px 25px;

          text-align: center;

          border:
            1px solid #e2e8f0;

          border-radius: 18px;

          background: #ffffff;
        }

        .nexora-empty-icon {
          width: 72px;
          height: 72px;

          margin:
            0 auto 18px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 20px;

          background: #eff6ff;

          color: #2563eb;
        }

        .nexora-empty-bookings h2 {
          margin: 0;

          font-size: 22px;
        }

        .nexora-empty-bookings p {
          margin:
            9px 0 22px;

          color: #64748b;

          font-size: 14px;
        }

        .nexora-request-btn {
          min-height: 45px;

          padding:
            0 18px;

          border: none;

          border-radius: 9px;

          background: #2563eb;

          color: #ffffff;

          font-size: 13px;

          font-weight: 750;

          cursor: pointer;
        }

        .nexora-request-btn:hover {
          background: #1d4ed8;
        }

        /* =================================================
           LIST
        ================================================== */

        .nexora-bookings-list {
          display: grid;

          gap: 18px;
        }

        /* =================================================
           CARD
        ================================================== */

        .nexora-booking-card {
          padding: 24px;

          border:
            1px solid #e2e8f0;

          border-radius: 17px;

          background: #ffffff;

          box-shadow:
            0 8px 25px
            rgba(15, 23, 42, 0.04);
        }

        .nexora-booking-card-top {
          display: flex;

          align-items: center;

          gap: 14px;

          padding-bottom: 20px;

          border-bottom:
            1px solid #f1f5f9;
        }

        .nexora-booking-service-icon {
          width: 48px;
          height: 48px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 13px;

          background: #eff6ff;

          color: #2563eb;
        }

        .nexora-booking-title {
          flex: 1;
        }

        .nexora-booking-title span,
        .nexora-booking-details span,
        .nexora-booking-problem > span,
        .nexora-booking-customer span {
          display: block;

          color: #94a3b8;

          font-size: 10px;

          font-weight: 800;

          letter-spacing:
            0.08em;

          text-transform:
            uppercase;
        }

        .nexora-booking-title h2 {
          margin:
            3px 0 0;

          font-size: 17px;
        }

        /* =================================================
           STATUS
        ================================================== */

        .nexora-status {
          display: inline-flex;

          align-items: center;

          gap: 6px;

          padding:
            7px 11px;

          border-radius: 999px;

          font-size: 11px;

          font-weight: 800;
        }

        .status-pending {
          background: #fef3c7;

          color: #92400e;
        }

        .status-progress {
          background: #dbeafe;

          color: #1d4ed8;
        }

        .status-completed {
          background: #dcfce7;

          color: #166534;
        }

        .status-cancelled {
          background: #fee2e2;

          color: #b91c1c;
        }

        /* =================================================
           DETAILS
        ================================================== */

        .nexora-booking-details {
          display: grid;

          grid-template-columns:
            repeat(4, 1fr);

          gap: 15px;

          padding:
            22px 0;
        }

        .nexora-booking-details strong {
          display: block;

          margin-top: 6px;

          color: #334155;

          font-size: 13px;

          font-weight: 750;
        }

        /* =================================================
           PROBLEM
        ================================================== */

        .nexora-booking-problem {
          padding: 16px;

          border-radius: 11px;

          background: #f8fafc;
        }

        .nexora-booking-problem p {
          margin:
            7px 0 0;

          color: #475569;

          font-size: 13px;

          line-height: 1.65;
        }

        /* =================================================
           CUSTOMER
        ================================================== */

        .nexora-booking-customer {
          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 15px;

          margin-top: 15px;

          padding-top: 18px;

          border-top:
            1px solid #f1f5f9;
        }

        .nexora-booking-customer strong {
          display: block;

          margin-top: 5px;

          color: #334155;

          font-size: 12px;

          line-height: 1.5;
        }

        /* =================================================
           CANCELLATION AREA
        ================================================== */

        .nexora-cancel-area {
          display: flex;

          align-items: center;

          justify-content: space-between;

          gap: 15px;

          margin-top: 18px;

          padding-top: 18px;

          border-top:
            1px solid #f1f5f9;
        }

        .nexora-cancel-info {
          display: flex;

          align-items: center;

          gap: 8px;

          color: #64748b;

          font-size: 12px;
        }

        .nexora-cancel-info strong {
          color: #b45309;

          font-weight: 800;
        }

        .nexora-cancel-btn {
          min-height: 40px;

          display: inline-flex;

          align-items: center;

          justify-content: center;

          gap: 7px;

          padding:
            0 14px;

          border:
            1px solid #fecaca;

          border-radius: 9px;

          background: #ffffff;

          color: #dc2626;

          font-size: 12px;

          font-weight: 750;

          cursor: pointer;

          transition:
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease;
        }

        .nexora-cancel-btn:hover:not(:disabled) {
          background: #fef2f2;

          border-color: #fca5a5;

          color: #b91c1c;
        }

        .nexora-cancel-btn:disabled {
          opacity: 0.55;

          cursor: not-allowed;
        }

        .nexora-expired-text {
          color: #94a3b8;

          font-size: 12px;

          font-weight: 650;
        }

        /* =================================================
           RESPONSIVE
        ================================================== */

        @media (max-width: 700px) {

          .nexora-my-bookings-page {
            padding-top: 25px;
          }

          .nexora-my-bookings-container {
            padding:
              0 16px;
          }

          .nexora-my-bookings-heading {
            align-items: flex-start;

            flex-direction: column;
          }

          .nexora-bookings-count {
            width: 100%;
          }

          .nexora-booking-card-top {
            align-items: flex-start;

            flex-wrap: wrap;
          }

          .nexora-status {
            width: 100%;

            justify-content: center;
          }

          .nexora-booking-details,
          .nexora-booking-customer {
            grid-template-columns:
              1fr 1fr;
          }

          .nexora-cancel-area {
            align-items: stretch;

            flex-direction: column;
          }

          .nexora-cancel-btn {
            width: 100%;
          }
        }

        @media (max-width: 480px) {

          .nexora-my-bookings-heading h1 {
            font-size: 31px;
          }

          .nexora-booking-details,
          .nexora-booking-customer {
            grid-template-columns:
              1fr;
          }

        }

      `}</style>

      {/* =================================================
          NOTIFICATION
      ================================================== */}

      {notification.show && (
        <div
          className={
            `nexora-booking-notification ` +
            notification.type
          }
        >
          {notification.message}
        </div>
      )}

      {/* =================================================
          MAIN CONTAINER
      ================================================== */}

      <div className="nexora-my-bookings-container">

        {/* =================================================
            BACK
        ================================================== */}

        <div className="nexora-my-bookings-topbar">

          <button
            type="button"
            onClick={handleBack}
            className="nexora-back-btn"
          >
            <ArrowLeft size={17} />

            Back to Services
          </button>

        </div>


        {/* =================================================
            HEADER
        ================================================== */}

        <div className="nexora-my-bookings-heading">

          <div>

            <span className="nexora-bookings-label">
              MY SERVICE REQUESTS
            </span>

            <h1>
              My Bookings
            </h1>

            <p>
              View your submitted service requests
              and manage eligible cancellations.
            </p>

          </div>


          <div className="nexora-bookings-count">

            <ClipboardList size={19} />

            <span>
              {requests.length}
            </span>

            <small>
              Active Requests
            </small>

          </div>

        </div>


        {/* =================================================
            LOADING
        ================================================== */}

        {loading ? (

          <div className="nexora-loading-bookings">

            <span className="nexora-loading-spinner" />

            Loading your service requests...

          </div>

        ) : requests.length === 0 ? (

          /* =================================================
             EMPTY
          ================================================== */

          <div className="nexora-empty-bookings">

            <div className="nexora-empty-icon">

              <ClipboardList
                size={34}
              />

            </div>

            <h2>
              No Service Request Found
            </h2>

            <p>
              You have no active service request.
            </p>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/services/request"
                )
              }
              className="nexora-request-btn"
            >
              Request a Service
            </button>

          </div>

        ) : (

          /* =================================================
             BOOKINGS
          ================================================== */

          <div className="nexora-bookings-list">

            {requests.map(
              (request, index) => {

                const serviceName =
                  request.service_type ||
                  request.serviceType ||
                  request.service ||
                  request.type ||
                  "Service Request";

                const Icon =
                  getServiceIcon(
                    serviceName
                  );

                const status =
                  request.booking_status ||
                  request.status ||
                  "pending";

                const requestId =
                  request.booking_number ||
                  request.bookingNumber ||
                  request.requestId ||
                  request.bookingId ||
                  request.id ||
                  `SR-${String(
                    index + 1
                  ).padStart(4, "0")}`;

                const isPending =
                  String(
                    status
                  ).toLowerCase() ===
                  "pending";

                const remainingSeconds =
                  getRemainingSeconds(
                    request
                  );

                const canCancel =
                  canCancelBooking(
                    request
                  );

                const isCancelling =
                  cancellingId ===
                  request.id;

                return (
                  <div
                    key={
                      request.id ||
                      requestId
                    }
                    className="nexora-booking-card"
                  >

                    {/* =================================================
                        CARD TOP
                    ================================================== */}

                    <div className="nexora-booking-card-top">

                      <div className="nexora-booking-service-icon">

                        <Icon size={23} />

                      </div>


                      <div className="nexora-booking-title">

                        <span>
                          REQUEST ID
                        </span>

                        <h2>
                          {requestId}
                        </h2>

                      </div>


                      <div
                        className={
                          `nexora-status ` +
                          getStatusClass(
                            status
                          )
                        }
                      >
                        {getStatusIcon(
                          status
                        )}

                        {String(status)
                          .replace(
                            /_/g,
                            " "
                          )
                          .replace(
                            /\b\w/g,
                            (letter) =>
                              letter.toUpperCase()
                          )}
                      </div>

                    </div>


                    {/* =================================================
                        DETAILS
                    ================================================== */}

                    <div className="nexora-booking-details">

                      <div>

                        <span>
                          Service
                        </span>

                        <strong>
                          {serviceName}
                        </strong>

                      </div>


                      <div>

                        <span>
                          Service Fee
                        </span>

                        <strong>
                          ৳
                          {Number(
                            request.service_fee ||
                            0
                          ).toLocaleString()}
                        </strong>

                      </div>


                      <div>

                        <span>
                          Payment
                        </span>

                        <strong>
                          {String(
                            request.payment_method ||
                            "cod"
                          ).toUpperCase() ===
                          "COD"
                            ? "Cash on Delivery"
                            : request.payment_method ||
                              "Cash on Delivery"}
                        </strong>

                      </div>


                      <div>

                        <span>
                          Date
                        </span>

                        <strong>
                          {request.created_at
                            ? new Date(
                                request.created_at
                              ).toLocaleDateString()
                            : "Not available"}
                        </strong>

                      </div>

                    </div>


                    {/* =================================================
                        PROBLEM
                    ================================================== */}

                    <div className="nexora-booking-problem">

                      <span>
                        Problem / Description
                      </span>

                      <p>
                        {request.problem_description ||
                          request.problem ||
                          request.description ||
                          request.issue ||
                          request.message ||
                          "No description provided."}
                      </p>

                    </div>


                    {/* =================================================
                        CUSTOMER INFO
                    ================================================== */}

                    {(request.address ||
                      request.phone ||
                      request.customer) && (

                      <div className="nexora-booking-customer">

                        {request.customer && (
                          <div>

                            <span>
                              Customer
                            </span>

                            <strong>
                              {request.customer.name ||
                                request.customer
                                  .name ||
                                "Customer"}
                            </strong>

                          </div>
                        )}

                        {request.phone && (
                          <div>

                            <span>
                              Phone
                            </span>

                            <strong>
                              {request.phone}
                            </strong>

                          </div>
                        )}

                        {request.address && (
                          <div>

                            <span>
                              Address
                            </span>

                            <strong>
                              {request.address}
                            </strong>

                          </div>
                        )}

                      </div>
                    )}


                    {/* =================================================
                        CANCEL AREA
                    ================================================== */}

                    {isPending && (

                      <div className="nexora-cancel-area">

                        <div className="nexora-cancel-info">

                          <Clock3
                            size={15}
                          />

                          {remainingSeconds > 0 ? (
                            <>
                              Cancel available for

                              <strong>
                                {" "}
                                {formatRemainingTime(
                                  request
                                )}
                              </strong>
                            </>
                          ) : (
                            <span className="nexora-expired-text">
                              Cancellation period expired
                            </span>
                          )}

                        </div>


                        <button
                          type="button"
                          className="nexora-cancel-btn"
                          disabled={
                            !canCancel ||
                            isCancelling
                          }
                          onClick={() =>
                            handleCancel(
                              request
                            )
                          }
                        >

                          {isCancelling ? (
                            <>
                              <span className="nexora-loading-spinner" />

                              Cancelling...
                            </>
                          ) : (
                            <>
                              <XCircle
                                size={16}
                              />

                              Cancel Request
                            </>
                          )}

                        </button>

                      </div>

                    )}

                  </div>
                );
              }
            )}

          </div>

        )}

      </div>

    </main>
  );
}