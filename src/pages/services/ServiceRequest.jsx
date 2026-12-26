import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  Wrench,
  Send,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Clock3,
  X,
  MapPin,
  Phone,
  Banknote,
} from "lucide-react";

export default function ServiceRequest() {
  const navigate = useNavigate();

  // =====================================================
  // FORM STATE
  // =====================================================

  const [formData, setFormData] = useState({
    service_type: "",
    phone: "",
    district: "Gazipur",
    address: "",
    problem_description: "",
  });

  const [loading, setLoading] = useState(false);

  // =====================================================
  // NOTIFICATION
  // =====================================================

  const [notification, setNotification] = useState({
    show: false,
    type: "",
    title: "",
    message: "",
  });

  const showNotification = (type, title, message) => {
    setNotification({
      show: true,
      type,
      title,
      message,
    });

    setTimeout(() => {
      setNotification({
        show: false,
        type: "",
        title: "",
        message: "",
      });
    }, 3500);
  };

  // =====================================================
  // SERVICE TYPES
  // =====================================================

  const serviceTypes = [
    {
      name: "Repair Service",
      fee: 500,
    },
    {
      name: "Replacement Service",
      fee: 800,
    },
    {
      name: "Problem Solving",
      fee: 300,
    },
    {
      name: "Mobile Service",
      fee: 700,
    },
    {
      name: "Solar Product Service",
      fee: 1000,
    },
    {
      name: "Battery Service",
      fee: 600,
    },
  ];

  // =====================================================
  // GET SELECTED SERVICE
  // =====================================================

  const selectedService = serviceTypes.find(
    (service) =>
      service.name === formData.service_type
  );

  const serviceFee = selectedService
    ? selectedService.fee
    : 0;

  // =====================================================
  // HANDLE CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================================
  // SUBMIT
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ---------------------------------------------------
    // LOGIN CHECK
    // ---------------------------------------------------

    const token = localStorage.getItem("token");
    const user = localStorage.getItem("user");

    if (!token || !user) {
      showNotification(
        "error",
        "Login Required",
        "Please login to submit a service request."
      );

      setTimeout(() => {
        navigate("/login", {
          state: {
            from: "/services/request",
          },
        });
      }, 1000);

      return;
    }

    // ---------------------------------------------------
    // SERVICE TYPE
    // ---------------------------------------------------

    if (!formData.service_type) {
      showNotification(
        "error",
        "Service Type Required",
        "Please select a service type."
      );

      return;
    }

    // ---------------------------------------------------
    // PHONE
    // ---------------------------------------------------

    if (!formData.phone.trim()) {
      showNotification(
        "error",
        "Phone Required",
        "Please enter your phone number."
      );

      return;
    }

    // ---------------------------------------------------
    // DISTRICT
    // ---------------------------------------------------

    if (!formData.district) {
      showNotification(
        "error",
        "District Required",
        "Please select your district."
      );

      return;
    }

    // Only Gazipur is available
    if (formData.district !== "Gazipur") {
      showNotification(
        "error",
        "Service Not Available",
        "Currently, service is available only within Gazipur District."
      );

      return;
    }

    // ---------------------------------------------------
    // EXACT ADDRESS
    // ---------------------------------------------------

    if (!formData.address.trim()) {
      showNotification(
        "error",
        "Address Required",
        "Please enter your exact service address."
      );

      return;
    }

    // ---------------------------------------------------
    // DESCRIPTION
    // ---------------------------------------------------

    if (!formData.problem_description.trim()) {
      showNotification(
        "error",
        "Problem Description Required",
        "Please describe the problem you are facing."
      );

      return;
    }

    if (
      formData.problem_description.trim().length <
      10
    ) {
      showNotification(
        "error",
        "Description Too Short",
        "Please provide at least a little more information about the problem."
      );

      return;
    }

    // ---------------------------------------------------
    // SERVICE FEE CHECK
    // ---------------------------------------------------

    if (!selectedService) {
      showNotification(
        "error",
        "Invalid Service",
        "Please select a valid service type."
      );

      return;
    }

    // ---------------------------------------------------
    // API REQUEST
    // ---------------------------------------------------

    try {
      setLoading(true);

      /*
      |--------------------------------------------------------------------------
      | IMPORTANT
      |--------------------------------------------------------------------------
      | District is FRONTEND ONLY.
      |
      | It is intentionally NOT sent to the backend.
      |
      | Only the existing backend fields are sent:
      |
      | service_type
      | problem_description
      | service_fee
      | phone
      | address
      | payment_method
      | payment_status
      |--------------------------------------------------------------------------
      */

      const response = await api.post(
        "/service-bookings",
        {
          service_type:
            formData.service_type,

          problem_description:
            formData.problem_description.trim(),

          service_fee:
            serviceFee,

          phone:
            formData.phone.trim(),

          address:
            formData.address.trim(),

          payment_method:
            "cod",

          payment_status:
            "pending",
        }
      );

      console.log(
        "Service Booking Response:",
        response.data
      );

      // -------------------------------------------------
      // SUCCESS
      // -------------------------------------------------

      showNotification(
        "success",
        "Request Submitted!",
        `Your ${formData.service_type} request has been submitted successfully.`
      );

      // -------------------------------------------------
      // RESET
      // -------------------------------------------------

      setFormData({
        service_type: "",
        phone: "",
        district: "Gazipur",
        address: "",
        problem_description: "",
      });

      // -------------------------------------------------
      // REDIRECT
      // -------------------------------------------------

      setTimeout(() => {
        navigate("/services");
      }, 1800);

    } catch (error) {
      console.error(
        "Service Booking Error:",
        error
      );

      console.error(
        "Server Response:",
        error.response?.data
      );

      // Laravel validation errors
      const validationErrors =
        error.response?.data?.errors;

      let errorMessage =
        error.response?.data?.message ||
        "Unable to submit your service request. Please try again.";

      if (validationErrors) {
        const firstError =
          Object.values(validationErrors)
            .flat()
            .find(Boolean);

        if (firstError) {
          errorMessage = firstError;
        }
      }

      showNotification(
        "error",
        "Submission Failed",
        errorMessage
      );

    } finally {
      setLoading(false);
    }
  };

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
    <main className="nexora-service-request-page">

      {/* =================================================
          CSS
      ================================================== */}

      <style>{`

        .nexora-service-request-page {
          min-height: calc(100vh - 80px);
          background: #f8fafc;
          color: #0f172a;

          font-family:
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            Roboto,
            Helvetica,
            Arial,
            sans-serif;
        }

        .nexora-service-request-page *,
        .nexora-service-request-page *::before,
        .nexora-service-request-page *::after {
          box-sizing: border-box;
        }

        /* =================================================
           NOTIFICATION
        ================================================== */

        .nexora-service-notification {
          position: fixed;

          top: 24px;
          right: 24px;

          z-index: 99999;

          width: min(
            420px,
            calc(100vw - 32px)
          );

          display: flex;
          align-items: center;

          gap: 13px;

          padding: 16px;

          background: #ffffff;

          border-radius: 18px;

          box-shadow:
            0 20px 45px
            rgba(15, 23, 42, 0.18);

          animation:
            nexoraNotificationIn
            0.25s ease;
        }

        @keyframes nexoraNotificationIn {
          from {
            opacity: 0;
            transform: translateY(-12px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .nexora-service-notification.success {
          border:
            1px solid #bbf7d0;
        }

        .nexora-service-notification.error {
          border:
            1px solid #fecaca;
        }

        .nexora-service-notification-icon {
          width: 44px;
          height: 44px;

          min-width: 44px;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 13px;
        }

        .nexora-service-notification.success
        .nexora-service-notification-icon {
          background: #dcfce7;
          color: #16a34a;
        }

        .nexora-service-notification.error
        .nexora-service-notification-icon {
          background: #fee2e2;
          color: #dc2626;
        }

        .nexora-service-notification-content {
          flex: 1;
          min-width: 0;
        }

        .nexora-service-notification-title {
          margin-bottom: 3px;

          color: #0f172a;

          font-size: 15px;
          font-weight: 750;
        }

        .nexora-service-notification-message {
          color: #64748b;

          font-size: 13px;

          line-height: 1.45;
        }

        .nexora-service-notification-close {
          width: 28px;
          height: 28px;

          min-width: 28px;

          display: flex;
          align-items: center;
          justify-content: center;

          border: none;

          background: transparent;

          color: #94a3b8;

          cursor: pointer;
        }

        .nexora-service-notification-close:hover {
          color: #475569;
        }

        /* =================================================
           CONTAINER
        ================================================== */

        .nexora-service-request-container {
          width: 100%;

          max-width: 1100px;

          margin: 0 auto;

          padding:
            52px 24px 80px;
        }

        /* =================================================
           BACK
        ================================================== */

        .nexora-service-back-btn {
          display: inline-flex;

          align-items: center;

          gap: 8px;

          border: none;

          background: transparent;

          color: #64748b;

          font-size: 14px;

          font-weight: 650;

          cursor: pointer;

          padding: 0;

          margin-bottom: 28px;

          transition:
            color 0.2s ease,
            transform 0.2s ease;
        }

        .nexora-service-back-btn:hover {
          color: #2563eb;

          transform:
            translateX(-2px);
        }

        /* =================================================
           HEADER
        ================================================== */

        .nexora-service-request-header {
          text-align: center;

          max-width: 760px;

          margin:
            0 auto 26px;
        }

        .nexora-service-request-label {
          display: inline-flex;

          align-items: center;

          gap: 8px;

          color: #2563eb;

          font-size: 11px;

          font-weight: 850;

          letter-spacing: 0.12em;

          margin-bottom: 12px;
        }

        .nexora-service-request-header h1 {
          margin: 0;

          color: #0f172a;

          font-size:
            clamp(38px, 5vw, 52px);

          line-height: 1.08;

          letter-spacing: -0.045em;

          font-weight: 800;
        }

        .nexora-service-request-header p {
          max-width: 680px;

          margin:
            16px auto 0;

          color: #64748b;

          font-size: 15px;

          line-height: 1.7;
        }

        /* =================================================
           GAZIPUR SERVICE NOTICE
        ================================================== */

        .nexora-service-area-notice {
          max-width: 790px;

          margin:
            0 auto 24px;

          display: flex;

          align-items: flex-start;

          gap: 13px;

          padding:
            16px 18px;

          border:
            1px solid #bfdbfe;

          border-radius: 14px;

          background:
            linear-gradient(
              135deg,
              #eff6ff,
              #f8fbff
            );

          box-shadow:
            0 8px 20px
            rgba(37, 99, 235, 0.05);
        }

        .nexora-service-area-notice-icon {
          width: 40px;
          height: 40px;

          min-width: 40px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 10px;

          background: #dbeafe;

          color: #2563eb;
        }

        .nexora-service-area-notice-content {
          flex: 1;

          min-width: 0;
        }

        .nexora-service-area-notice-title {
          margin-bottom: 3px;

          color: #1e3a8a;

          font-size: 14px;

          font-weight: 800;
        }

        .nexora-service-area-notice-text {
          color: #475569;

          font-size: 12px;

          line-height: 1.55;
        }

        .nexora-service-area-notice-highlight {
          color: #1d4ed8;

          font-weight: 750;
        }

        /* =================================================
           CARD
        ================================================== */

        .nexora-service-request-card {
          max-width: 790px;

          margin: 0 auto;

          padding: 34px;

          background: #ffffff;

          border:
            1px solid #e2e8f0;

          border-radius: 22px;

          box-shadow:
            0 18px 45px
            rgba(15, 23, 42, 0.06);
        }

        /* =================================================
           FORM GROUP
        ================================================== */

        .nexora-service-form-group {
          margin-bottom: 26px;
        }

        .nexora-service-form-label {
          display: block;

          margin-bottom: 9px;

          color: #334155;

          font-size: 14px;

          font-weight: 750;
        }

        .nexora-service-required {
          color: #ef4444;
        }

        /* =================================================
           SELECT
        ================================================== */

        .nexora-service-select {
          width: 100%;

          min-height: 52px;

          padding:
            0 16px;

          border:
            1px solid #cbd5e1;

          border-radius: 10px;

          background: #ffffff;

          color: #0f172a;

          font-size: 14px;

          outline: none;

          cursor: pointer;

          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .nexora-service-select:focus {
          border-color: #2563eb;

          box-shadow:
            0 0 0 3px
            rgba(37, 99, 235, 0.1);
        }

        /* =================================================
           INPUT
        ================================================== */

        .nexora-service-input {
          width: 100%;

          min-height: 50px;

          padding:
            0 16px;

          border:
            1px solid #cbd5e1;

          border-radius: 10px;

          background: #ffffff;

          color: #0f172a;

          font-size: 14px;

          outline: none;

          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .nexora-service-input:focus {
          border-color: #2563eb;

          box-shadow:
            0 0 0 3px
            rgba(37, 99, 235, 0.1);
        }

        .nexora-service-input::placeholder {
          color: #94a3b8;
        }

        /* =================================================
           AUTO FEE
        ================================================== */

        .nexora-service-fee-box {
          min-height: 50px;

          display: flex;

          align-items: center;

          justify-content: space-between;

          padding:
            0 16px;

          border:
            1px solid #bfdbfe;

          border-radius: 10px;

          background: #eff6ff;
        }

        .nexora-service-fee-label {
          display: flex;

          align-items: center;

          gap: 8px;

          color: #475569;

          font-size: 13px;

          font-weight: 650;
        }

        .nexora-service-fee-value {
          color: #1d4ed8;

          font-size: 18px;

          font-weight: 800;
        }

        .nexora-service-fee-note {
          margin-top: 6px;

          color: #94a3b8;

          font-size: 11px;
        }

        /* =================================================
           TWO COLUMN
        ================================================== */

        .nexora-service-two-column {
          display: grid;

          grid-template-columns:
            1fr 1fr;

          gap: 16px;
        }

        /* =================================================
           TEXTAREA
        ================================================== */

        .nexora-service-textarea {
          width: 100%;

          min-height: 190px;

          resize: vertical;

          padding:
            15px 16px;

          border:
            1px solid #cbd5e1;

          border-radius: 10px;

          background: #ffffff;

          color: #0f172a;

          font-family: inherit;

          font-size: 14px;

          line-height: 1.65;

          outline: none;

          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .nexora-service-textarea::placeholder {
          color: #94a3b8;
        }

        .nexora-service-textarea:focus {
          border-color: #2563eb;

          box-shadow:
            0 0 0 3px
            rgba(37, 99, 235, 0.1);
        }

        .nexora-service-character-count {
          display: flex;

          justify-content: flex-end;

          margin-top: 6px;

          color: #94a3b8;

          font-size: 11px;
        }

        /* =================================================
           COD BOX
        ================================================== */

        .nexora-service-cod-box {
          display: flex;

          align-items: center;

          gap: 12px;

          min-height: 60px;

          padding:
            12px 15px;

          border:
            1px solid #bbf7d0;

          border-radius: 12px;

          background: #f0fdf4;
        }

        .nexora-service-cod-icon {
          width: 38px;
          height: 38px;

          min-width: 38px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 10px;

          background: #dcfce7;

          color: #16a34a;
        }

        .nexora-service-cod-content {
          display: flex;

          flex-direction: column;

          gap: 2px;
        }

        .nexora-service-cod-title {
          color: #166534;

          font-size: 13px;

          font-weight: 800;
        }

        .nexora-service-cod-text {
          color: #4d7c0f;

          font-size: 11px;

          line-height: 1.4;
        }

        /* =================================================
           SUBMIT
        ================================================== */

        .nexora-service-submit-btn {
          width: 100%;

          min-height: 52px;

          display: flex;

          align-items: center;

          justify-content: center;

          gap: 9px;

          border: none;

          border-radius: 10px;

          background: #2563eb;

          color: #ffffff;

          font-size: 14px;

          font-weight: 750;

          cursor: pointer;

          transition:
            background 0.2s ease,
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .nexora-service-submit-btn:hover:not(:disabled) {
          background: #1d4ed8;

          transform:
            translateY(-1px);

          box-shadow:
            0 8px 20px
            rgba(37, 99, 235, 0.2);
        }

        .nexora-service-submit-btn:disabled {
          background: #93c5fd;

          cursor: not-allowed;
        }

        /* =================================================
           SPINNER
        ================================================== */

        .nexora-service-spinner {
          width: 17px;
          height: 17px;

          border:
            2px solid
            rgba(255, 255, 255, 0.4);

          border-top-color: #ffffff;

          border-radius: 50%;

          animation:
            nexoraServiceSpin
            0.7s linear infinite;
        }

        @keyframes nexoraServiceSpin {
          to {
            transform: rotate(360deg);
          }
        }

        /* =================================================
           INFO
        ================================================== */

        .nexora-service-info-row {
          max-width: 790px;

          margin:
            22px auto 0;

          display: grid;

          grid-template-columns:
            repeat(3, 1fr);

          gap: 12px;
        }

        .nexora-service-info-item {
          display: flex;

          align-items: center;

          gap: 10px;

          min-height: 64px;

          padding:
            13px 14px;

          border:
            1px solid #e2e8f0;

          border-radius: 12px;

          background: #ffffff;
        }

        .nexora-service-info-icon {
          width: 34px;
          height: 34px;

          min-width: 34px;

          display: flex;

          align-items: center;

          justify-content: center;

          border-radius: 9px;

          background: #eff6ff;

          color: #2563eb;
        }

        .nexora-service-info-item span {
          color: #475569;

          font-size: 11px;

          line-height: 1.4;

          font-weight: 650;
        }

        /* =================================================
           LOGIN NOTICE
        ================================================== */

        .nexora-service-login-notice {
          max-width: 790px;

          margin:
            20px auto 0;

          display: flex;

          align-items: center;

          gap: 10px;

          padding:
            13px 15px;

          border:
            1px solid #dbeafe;

          border-radius: 10px;

          background: #eff6ff;

          color: #1e40af;

          font-size: 12px;

          line-height: 1.5;
        }

        /* =================================================
           RESPONSIVE
        ================================================== */

        @media (max-width: 800px) {

          .nexora-service-request-container {
            padding:
              40px 20px 60px;
          }

          .nexora-service-request-card {
            padding: 26px;
          }

          .nexora-service-info-row {
            grid-template-columns: 1fr;
          }

          .nexora-service-two-column {
            grid-template-columns: 1fr;
          }

        }

        @media (max-width: 600px) {

          .nexora-service-request-container {
            padding:
              30px 16px 50px;
          }

          .nexora-service-request-header {
            margin-bottom: 22px;
          }

          .nexora-service-request-header h1 {
            font-size: 36px;
          }

          .nexora-service-request-header p {
            font-size: 14px;
          }

          .nexora-service-area-notice {
            padding: 14px;
          }

          .nexora-service-area-notice-icon {
            width: 36px;
            height: 36px;
            min-width: 36px;
          }

          .nexora-service-area-notice-title {
            font-size: 13px;
          }

          .nexora-service-area-notice-text {
            font-size: 11px;
          }

          .nexora-service-request-card {
            padding: 20px;

            border-radius: 16px;
          }

          .nexora-service-textarea {
            min-height: 180px;
          }

          .nexora-service-notification {
            top: 16px;

            right: 16px;

            width:
              calc(100vw - 32px);
          }

        }

      `}</style>

      {/* =================================================
          NOTIFICATION
      ================================================== */}

      {notification.show && (
        <div
          className={
            `nexora-service-notification ` +
            notification.type
          }
        >

          <div className="nexora-service-notification-icon">

            {notification.type === "success" ? (
              <CheckCircle2 size={23} />
            ) : (
              <AlertCircle size={23} />
            )}

          </div>

          <div className="nexora-service-notification-content">

            <div className="nexora-service-notification-title">
              {notification.title}
            </div>

            <div className="nexora-service-notification-message">
              {notification.message}
            </div>

          </div>

          <button
            type="button"
            className="nexora-service-notification-close"
            onClick={() =>
              setNotification({
                show: false,
                type: "",
                title: "",
                message: "",
              })
            }
          >
            <X size={17} />
          </button>

        </div>
      )}

      {/* =================================================
          CONTENT
      ================================================== */}

      <div className="nexora-service-request-container">

        {/* BACK */}

        <button
          type="button"
          className="nexora-service-back-btn"
          onClick={handleBack}
        >
          <ArrowLeft size={17} />
          Back to Services
        </button>

        {/* =================================================
            HEADER
        ================================================== */}

        <div className="nexora-service-request-header">

          <div className="nexora-service-request-label">
            <Wrench size={15} />
            SERVICE REQUEST
          </div>

          <h1>
            Request a Service
          </h1>

          <p>
            Select your required service and tell us
            about the problem. The service fee will be
            automatically calculated.
          </p>

        </div>

        {/* =================================================
            GAZIPUR SERVICE AVAILABILITY NOTICE
        ================================================== */}

        <div className="nexora-service-area-notice">

          <div className="nexora-service-area-notice-icon">
            <MapPin size={20} />
          </div>

          <div className="nexora-service-area-notice-content">

            <div className="nexora-service-area-notice-title">
              Service Availability
            </div>

            <div className="nexora-service-area-notice-text">
              Currently, our service request service is
              available only within{" "}
              <span className="nexora-service-area-notice-highlight">
                Gazipur District
              </span>
              . Please make sure your service address
              is located within Gazipur District before
              submitting your request.
            </div>

          </div>

        </div>

        {/* =================================================
            FORM
        ================================================== */}

        <form
          className="nexora-service-request-card"
          onSubmit={handleSubmit}
        >

          {/* =================================================
              SERVICE TYPE
          ================================================== */}

          <div className="nexora-service-form-group">

            <label
              htmlFor="service_type"
              className="nexora-service-form-label"
            >
              Service Type{" "}
              <span className="nexora-service-required">
                *
              </span>
            </label>

            <select
              id="service_type"
              name="service_type"
              value={formData.service_type}
              onChange={handleChange}
              className="nexora-service-select"
            >

              <option value="">
                Select a service type
              </option>

              {serviceTypes.map(
                (service) => (
                  <option
                    key={service.name}
                    value={service.name}
                  >
                    {service.name}
                  </option>
                )
              )}

            </select>

          </div>

          {/* =================================================
              PHONE + FEE
          ================================================== */}

          <div className="nexora-service-two-column">

            {/* PHONE */}

            <div className="nexora-service-form-group">

              <label
                htmlFor="phone"
                className="nexora-service-form-label"
              >
                <Phone
                  size={14}
                  style={{
                    verticalAlign: "middle",
                    marginRight: "5px",
                  }}
                />

                Phone{" "}
                <span className="nexora-service-required">
                  *
                </span>
              </label>

              <input
                id="phone"
                name="phone"
                type="text"
                value={formData.phone}
                onChange={handleChange}
                className="nexora-service-input"
                placeholder="Your phone number"
                maxLength={30}
              />

            </div>

            {/* AUTOMATIC FEE */}

            <div className="nexora-service-form-group">

              <label className="nexora-service-form-label">
                Service Fee
              </label>

              <div className="nexora-service-fee-box">

                <div className="nexora-service-fee-label">
                  <Banknote size={17} />
                  Fixed Service Fee
                </div>

                <div className="nexora-service-fee-value">
                  ৳{serviceFee.toLocaleString()}
                </div>

              </div>

              <div className="nexora-service-fee-note">
                Fee is automatically set based on the
                selected service.
              </div>

            </div>

          </div>

          {/* =================================================
              DISTRICT - FRONTEND ONLY
          ================================================== */}

          <div className="nexora-service-form-group">

            <label
              htmlFor="district"
              className="nexora-service-form-label"
            >

              <MapPin
                size={14}
                style={{
                  verticalAlign: "middle",
                  marginRight: "5px",
                }}
              />

              Select District{" "}

              <span className="nexora-service-required">
                *
              </span>

            </label>

            <select
              id="district"
              name="district"
              value={formData.district}
              onChange={handleChange}
              className="nexora-service-select"
            >

              <option value="Gazipur">
                Gazipur
              </option>

            </select>

            <div className="nexora-service-fee-note">
              Service is currently available only in
              Gazipur District.
            </div>

          </div>

          {/* =================================================
              EXACT SERVICE ADDRESS
          ================================================== */}

          <div className="nexora-service-form-group">

            <label
              htmlFor="address"
              className="nexora-service-form-label"
            >

              <MapPin
                size={14}
                style={{
                  verticalAlign: "middle",
                  marginRight: "5px",
                }}
              />

              Exact Service Address{" "}

              <span className="nexora-service-required">
                *
              </span>

            </label>

            <input
              id="address"
              name="address"
              type="text"
              value={formData.address}
              onChange={handleChange}
              className="nexora-service-input"
              placeholder="House, Road, Area, Police Station, etc."
              maxLength={2000}
            />

          </div>

          {/* =================================================
              PROBLEM DESCRIPTION
          ================================================== */}

          <div className="nexora-service-form-group">

            <label
              htmlFor="problem_description"
              className="nexora-service-form-label"
            >

              Problem Description{" "}

              <span className="nexora-service-required">
                *
              </span>

            </label>

            <textarea
              id="problem_description"
              name="problem_description"
              value={
                formData.problem_description
              }
              onChange={handleChange}
              className="nexora-service-textarea"
              placeholder="Please describe the problem you are facing..."
              maxLength={3000}
            />

            <div className="nexora-service-character-count">
              {
                formData.problem_description.length
              }{" "}
              / 3000
            </div>

          </div>

          {/* =================================================
              CASH ON DELIVERY
          ================================================== */}

          <div className="nexora-service-form-group">

            <label className="nexora-service-form-label">
              Payment Method
            </label>

            <div className="nexora-service-cod-box">

              <div className="nexora-service-cod-icon">
                <Banknote size={19} />
              </div>

              <div className="nexora-service-cod-content">

                <div className="nexora-service-cod-title">
                  Cash on Delivery
                </div>

                <div className="nexora-service-cod-text">
                  Pay the service fee in cash when
                  the service is completed.
                </div>

              </div>

            </div>

          </div>

          {/* =================================================
              SUBMIT
          ================================================== */}

          <button
            type="submit"
            className="nexora-service-submit-btn"
            disabled={loading}
          >

            {loading ? (
              <>
                <span className="nexora-service-spinner" />

                Submitting Request...
              </>
            ) : (
              <>
                <Send size={17} />

                Submit Service Request
              </>
            )}

          </button>

        </form>

        {/* =================================================
            INFO CARDS
        ================================================== */}

        <div className="nexora-service-info-row">

          <div className="nexora-service-info-item">

            <div className="nexora-service-info-icon">
              <ShieldCheck size={17} />
            </div>

            <span>
              Your request is securely
              submitted to our team.
            </span>

          </div>

          <div className="nexora-service-info-item">

            <div className="nexora-service-info-icon">
              <Clock3 size={17} />
            </div>

            <span>
              Our admin team will review
              your request.
            </span>

          </div>

          <div className="nexora-service-info-item">

            <div className="nexora-service-info-icon">
              <Wrench size={17} />
            </div>

            <span>
              A technician may be assigned
              when necessary.
            </span>

          </div>

        </div>

        {/* =================================================
            LOGIN NOTICE
        ================================================== */}

        <div className="nexora-service-login-notice">

          <ShieldCheck size={17} />

          <span>
            You must be logged in to submit a
            service request. Your request will be
            connected to your customer account.
          </span>

        </div>

      </div>

    </main>
  );
}