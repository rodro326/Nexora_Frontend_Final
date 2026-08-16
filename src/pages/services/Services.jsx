import { useState } from "react";
import {
  Wrench,
  RefreshCw,
  Settings,
  Zap,
  Sun,
  BatteryCharging,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock3,
  Phone,
  Send,
  ClipboardList,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  const [selectedService, setSelectedService] = useState("");

  const services = [
    {
      icon: Wrench,
      title: "Repair Service",
      text: "Get professional help when your product stops working properly or develops a technical problem.",
    },
    {
      icon: RefreshCw,
      title: "Replacement Service",
      text: "Need a faulty component replaced? Request a replacement service from our support team.",
    },
    {
      icon: Settings,
      title: "Problem Solving",
      text: "Tell us about the issue and our service team will help identify and solve the problem.",
    },
    {
      icon: Zap,
      title: "IPS Service",
      text: "Service support for IPS and backup power products purchased from Molla IPS & Solar House.",
    },
    {
      icon: Sun,
      title: "Solar Product Service",
      text: "Get support for problems related to your solar power products and systems.",
    },
    {
      icon: BatteryCharging,
      title: "Battery Service",
      text: "Request assistance for battery-related issues, performance problems and replacement needs.",
    },
  ];

  const servicePoints = [
    "Professional service support",
    "Easy online service request",
    "Technician assignment by admin",
    "Service status tracking",
    "Problem diagnosis and solution",
    "Replacement support when required",
  ];

  const handleRequestService = () => {
    navigate("/services/request");
  };

  const handleViewBookings = () => {
    navigate("/services/bookings");
  };

  return (
    <main className="molla-services-page">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="molla-services-hero">
        <div className="molla-services-container">
          <div className="molla-services-hero-content">
            <div className="molla-services-eyebrow">
              <Wrench size={16} />
              SERVICE & SUPPORT
            </div>

            <h1>
              Reliable Service When
              <span> You Need It Most</span>
            </h1>

            <p>
              Having a problem with your product? Submit a service
              request and let our support team help you find the right
              solution.
            </p>

            <div className="molla-services-hero-actions">
              <button
                type="button"
                onClick={handleRequestService}
                className="molla-services-primary-btn"
              >
                Request a Service
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={handleViewBookings}
                className="molla-services-bookings-btn"
              >
                <ClipboardList size={17} />
                View My Bookings
              </button>

              <a
                href="#available-services"
                className="molla-services-secondary-btn"
              >
                Explore Services
              </a>
            </div>

            <div className="molla-services-trust-row">
              <div>
                <CheckCircle2 size={17} />
                <span>Professional Support</span>
              </div>

              <div>
                <ShieldCheck size={17} />
                <span>Trusted Service</span>
              </div>

              <div>
                <Clock3 size={17} />
                <span>Quick Response</span>
              </div>
            </div>
          </div>

          <div className="molla-services-hero-card">
            <div className="molla-services-hero-icon">
              <Wrench size={42} />
            </div>

            <div className="molla-services-hero-card-content">
              <span>Need Help?</span>

              <h2>Something not working?</h2>

              <p>
                Don't worry. Submit your problem and our service
                team will take care of the rest.
              </p>

              <button
                type="button"
                onClick={handleRequestService}
              >
                Get Service Support
                <ArrowRight size={17} />
              </button>
            </div>

            <div className="molla-services-floating-badge">
              <CheckCircle2 size={16} />
              Service Support
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MY BOOKINGS
      ===================================================== */}

      <section className="molla-services-booking-section">
        <div className="molla-services-container">
          <div className="molla-services-booking-box">
            <div className="molla-services-booking-icon">
              <ClipboardList size={25} />
            </div>

            <div className="molla-services-booking-content">
              <span>MY SERVICE REQUESTS</span>

              <h2>
                Already submitted a service request?
              </h2>

              <p>
                View your previous service requests, booking
                details and current service status from one place.
              </p>
            </div>

            <button
              type="button"
              onClick={handleViewBookings}
              className="molla-services-view-bookings-btn"
            >
              View My Bookings
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          AVAILABLE SERVICES
      ===================================================== */}

      <section
        id="available-services"
        className="molla-services-section"
      >
        <div className="molla-services-container">
          <div className="molla-services-section-heading">
            <div>
              <span className="molla-services-section-label">
                OUR SERVICES
              </span>

              <h2>How Can We Help You?</h2>
            </div>

            <p>
              Choose the type of support you need. You can submit
              your service request and our team will review it.
            </p>
          </div>

          <div className="molla-services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              const isSelected =
                selectedService === service.title;

              return (
                <button
                  type="button"
                  key={service.title}
                  className={`molla-service-card ${
                    isSelected
                      ? "molla-service-card-selected"
                      : ""
                  }`}
                  onClick={() =>
                    setSelectedService(service.title)
                  }
                >
                  <div className="molla-service-card-icon">
                    <Icon size={25} />
                  </div>

                  <div className="molla-service-card-body">
                    <h3>{service.title}</h3>

                    <p>{service.text}</p>

                    <span>
                      Select Service
                      <ArrowRight size={15} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          REQUEST BANNER
      ===================================================== */}

      <section className="molla-services-request-section">
        <div className="molla-services-container">
          <div className="molla-services-request-box">
            <div className="molla-services-request-icon">
              <Send size={28} />
            </div>

            <div className="molla-services-request-content">
              <span>SERVICE REQUEST</span>

              <h2>Have a product problem?</h2>

              <p>
                Submit your request with the product and problem
                details. Our admin team will review it and assign
                a technician when necessary.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRequestService}
              className="molla-services-request-btn"
            >
              Request Service
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW IT WORKS
      ===================================================== */}

      <section className="molla-services-how-section">
        <div className="molla-services-container">
          <div className="molla-services-section-heading centered">
            <div>
              <span className="molla-services-section-label">
                SIMPLE PROCESS
              </span>

              <h2>How Service Works</h2>
            </div>

            <p>
              Getting support is simple. Send us your problem and
              we will handle the next steps.
            </p>
          </div>

          <div className="molla-services-steps">
            <div className="molla-services-step">
              <div className="molla-services-step-number">
                01
              </div>

              <div>
                <h3>Submit Request</h3>

                <p>
                  Tell us what product has a problem and describe
                  the issue.
                </p>
              </div>
            </div>

            <div className="molla-services-step">
              <div className="molla-services-step-number">
                02
              </div>

              <div>
                <h3>Admin Reviews</h3>

                <p>
                  Our admin team checks your request and prepares
                  the service process.
                </p>
              </div>
            </div>

            <div className="molla-services-step">
              <div className="molla-services-step-number">
                03
              </div>

              <div>
                <h3>Technician Assigned</h3>

                <p>
                  When required, an available technician is
                  assigned to handle your request.
                </p>
              </div>
            </div>

            <div className="molla-services-step">
              <div className="molla-services-step-number">
                04
              </div>

              <div>
                <h3>Problem Solved</h3>

                <p>
                  The technician works on the issue and updates
                  the service status.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY OUR SERVICE
      ===================================================== */}

      <section className="molla-services-benefits">
        <div className="molla-services-container">
          <div className="molla-services-benefits-grid">
            <div className="molla-services-benefits-heading">
              <span className="molla-services-section-label">
                WHY CHOOSE OUR SERVICE
              </span>

              <h2>Support You Can Depend On</h2>

              <p>
                From reporting a problem to completing the service,
                our goal is to make the process simple and transparent.
              </p>

              <div className="molla-services-benefits-actions">
                <button
                  type="button"
                  onClick={handleRequestService}
                  className="molla-services-primary-btn"
                >
                  Start a Service Request
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleViewBookings}
                  className="molla-services-outline-btn"
                >
                  <ClipboardList size={17} />
                  View My Bookings
                </button>
              </div>
            </div>

            <div className="molla-services-benefit-list">
              {servicePoints.map((point) => (
                <div
                  key={point}
                  className="molla-services-benefit-item"
                >
                  <CheckCircle2 size={20} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT CTA
      ===================================================== */}

      <section className="molla-services-contact">
        <div className="molla-services-container">
          <div className="molla-services-contact-box">
            <div>
              <span>NEED ASSISTANCE?</span>

              <h2>We are here to help.</h2>

              <p>
                Can't find what you need? Contact our support team
                and tell us about your problem.
              </p>
            </div>

            <a
              href="tel:+8801000000000"
              className="molla-services-contact-btn"
            >
              <Phone size={18} />
              Contact Support
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================
          PAGE CSS
      ===================================================== */}

      <style>{`
        .molla-services-page {
          min-height: 100vh;
          background: #ffffff;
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

        .molla-services-page *,
        .molla-services-page *::before,
        .molla-services-page *::after {
          box-sizing: border-box;
        }

        .molla-services-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        /* =====================================================
           HERO
        ===================================================== */

        .molla-services-hero {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(37, 99, 235, 0.12),
              transparent 32%
            ),
            linear-gradient(
              135deg,
              #f8fbff 0%,
              #eef5ff 100%
            );
          border-bottom: 1px solid #e2e8f0;
        }

        .molla-services-hero::before {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          border: 1px solid rgba(37, 99, 235, 0.08);
          right: -120px;
          top: -100px;
        }

        .molla-services-hero::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 1px solid rgba(37, 99, 235, 0.07);
          right: 100px;
          bottom: -150px;
        }

        .molla-services-hero .molla-services-container {
          min-height: 510px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 70px;
          padding-top: 70px;
          padding-bottom: 70px;
        }

        .molla-services-hero-content {
          position: relative;
          z-index: 1;
        }

        .molla-services-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.12em;
          margin-bottom: 16px;
        }

        .molla-services-hero h1 {
          max-width: 680px;
          margin: 0;
          font-size: clamp(40px, 5vw, 64px);
          line-height: 1.04;
          letter-spacing: -0.045em;
          font-weight: 850;
          color: #0f172a;
        }

        .molla-services-hero h1 span {
          display: block;
          color: #2563eb;
        }

        .molla-services-hero-content > p {
          max-width: 610px;
          margin: 22px 0 0;
          color: #64748b;
          font-size: 17px;
          line-height: 1.75;
        }

        .molla-services-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .molla-services-primary-btn,
        .molla-services-secondary-btn,
        .molla-services-bookings-btn,
        .molla-services-outline-btn {
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          border-radius: 10px;
          padding: 0 20px;
          font-size: 14px;
          font-weight: 750;
          cursor: pointer;
          text-decoration: none;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
        }

        .molla-services-primary-btn {
          border: 1px solid #2563eb;
          background: #2563eb;
          color: #ffffff;
          box-shadow:
            0 8px 20px rgba(37, 99, 235, 0.18);
        }

        .molla-services-primary-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow:
            0 10px 24px rgba(37, 99, 235, 0.24);
        }

        .molla-services-bookings-btn {
          border: 1px solid #bfdbfe;
          background: #ffffff;
          color: #1d4ed8;
        }

        .molla-services-bookings-btn:hover {
          background: #eff6ff;
          border-color: #93c5fd;
          transform: translateY(-1px);
        }

        .molla-services-secondary-btn {
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
        }

        .molla-services-secondary-btn:hover {
          background: #f8fafc;
        }

        .molla-services-outline-btn {
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #2563eb;
        }

        .molla-services-outline-btn:hover {
          background: #eff6ff;
          border-color: #93c5fd;
        }

        .molla-services-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 28px;
        }

        .molla-services-trust-row div {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #475569;
          font-size: 12px;
          font-weight: 650;
        }

        .molla-services-trust-row svg {
          color: #16a34a;
        }

        /* =====================================================
           HERO CARD
        ===================================================== */

        .molla-services-hero-card {
          position: relative;
          z-index: 1;
          min-height: 350px;
          border: 1px solid #dbeafe;
          border-radius: 28px;
          padding: 42px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background:
            linear-gradient(
              145deg,
              rgba(255, 255, 255, 0.98),
              rgba(239, 246, 255, 0.96)
            );
          box-shadow:
            0 24px 70px rgba(30, 64, 175, 0.1);
        }

        .molla-services-hero-icon {
          width: 76px;
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 22px;
          background: #dbeafe;
          color: #2563eb;
          margin-bottom: 24px;
        }

        .molla-services-hero-card-content > span {
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .molla-services-hero-card h2 {
          margin: 7px 0 0;
          font-size: 30px;
          line-height: 1.15;
          letter-spacing: -0.025em;
        }

        .molla-services-hero-card p {
          margin: 12px 0 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        .molla-services-hero-card button {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          padding: 0;
          border: none;
          background: transparent;
          color: #2563eb;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
        }

        .molla-services-floating-badge {
          position: absolute;
          right: 28px;
          top: 28px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 12px;
          border-radius: 999px;
          background: #ffffff;
          border: 1px solid #dcfce7;
          color: #15803d;
          font-size: 11px;
          font-weight: 750;
          box-shadow:
            0 6px 18px rgba(15, 23, 42, 0.06);
        }

        /* =====================================================
           MY BOOKINGS
        ===================================================== */

        .molla-services-booking-section {
          padding: 28px 0 0;
          background: #ffffff;
        }

        .molla-services-booking-box {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 22px 24px;
          border: 1px solid #dbeafe;
          border-radius: 16px;
          background: #f8fbff;
        }

        .molla-services-booking-icon {
          width: 52px;
          height: 52px;
          min-width: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #dbeafe;
          color: #2563eb;
        }

        .molla-services-booking-content {
          flex: 1;
        }

        .molla-services-booking-content > span {
          color: #2563eb;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.12em;
        }

        .molla-services-booking-content h2 {
          margin: 4px 0 4px;
          color: #0f172a;
          font-size: 19px;
          letter-spacing: -0.02em;
        }

        .molla-services-booking-content p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
        }

        .molla-services-view-bookings-btn {
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-shrink: 0;
          border: 1px solid #2563eb;
          border-radius: 9px;
          padding: 0 18px;
          background: #2563eb;
          color: #ffffff;
          font-size: 13px;
          font-weight: 750;
          cursor: pointer;
        }

        .molla-services-view-bookings-btn:hover {
          background: #1d4ed8;
        }

        /* =====================================================
           SECTIONS
        ===================================================== */

        .molla-services-section {
          padding: 90px 0;
          background: #ffffff;
        }

        .molla-services-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 50px;
          margin-bottom: 42px;
        }

        .molla-services-section-heading.centered {
          display: block;
          text-align: center;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .molla-services-section-label {
          color: #2563eb;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.12em;
        }

        .molla-services-section-heading h2,
        .molla-services-benefits-heading h2 {
          margin: 8px 0 0;
          color: #0f172a;
          font-size: 36px;
          line-height: 1.15;
          letter-spacing: -0.035em;
        }

        .molla-services-section-heading > p {
          max-width: 500px;
          margin: 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        .molla-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .molla-service-card {
          min-height: 260px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          padding: 26px;
          border: 1px solid #e2e8f0;
          border-radius: 18px;
          background: #ffffff;
          cursor: pointer;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            transform 0.2s ease;
        }

        .molla-service-card:hover,
        .molla-service-card-selected {
          border-color: #93c5fd;
          box-shadow:
            0 14px 34px rgba(15, 23, 42, 0.08);
          transform: translateY(-3px);
        }

        .molla-service-card-selected {
          background: #f8fbff;
        }

        .molla-service-card-icon {
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          background: #eff6ff;
          color: #2563eb;
        }

        .molla-service-card-body {
          width: 100%;
          margin-top: 22px;
        }

        .molla-service-card h3 {
          margin: 0;
          color: #0f172a;
          font-size: 17px;
          font-weight: 800;
        }

        .molla-service-card p {
          margin: 9px 0 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.7;
        }

        .molla-service-card span {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-top: 18px;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
        }

        /* =====================================================
           REQUEST
        ===================================================== */

        .molla-services-request-section {
          padding: 0 0 90px;
          background: #ffffff;
        }

        .molla-services-request-box {
          display: flex;
          align-items: center;
          gap: 22px;
          padding: 30px;
          border-radius: 20px;
          background: #0f172a;
          color: #ffffff;
        }

        .molla-services-request-icon {
          width: 58px;
          height: 58px;
          min-width: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          background: rgba(59, 130, 246, 0.18);
          color: #60a5fa;
        }

        .molla-services-request-content {
          flex: 1;
        }

        .molla-services-request-content > span {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #60a5fa;
        }

        .molla-services-request-content h2 {
          margin: 4px 0 5px;
          font-size: 22px;
          letter-spacing: -0.02em;
        }

        .molla-services-request-content p {
          margin: 0;
          max-width: 700px;
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.65;
        }

        .molla-services-request-btn {
          min-height: 46px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-shrink: 0;
          border: none;
          border-radius: 9px;
          padding: 0 18px;
          background: #2563eb;
          color: #ffffff;
          font-size: 13px;
          font-weight: 750;
          cursor: pointer;
        }

        .molla-services-request-btn:hover {
          background: #3b82f6;
        }

        /* =====================================================
           HOW IT WORKS
        ===================================================== */

        .molla-services-how-section {
          padding: 90px 0;
          background: #f8fafc;
          border-top: 1px solid #f1f5f9;
          border-bottom: 1px solid #f1f5f9;
        }

        .molla-services-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-top: 45px;
        }

        .molla-services-step {
          position: relative;
          padding: 24px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
        }

        .molla-services-step-number {
          color: #2563eb;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0.08em;
        }

        .molla-services-step h3 {
          margin: 14px 0 7px;
          font-size: 16px;
          font-weight: 800;
        }

        .molla-services-step p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.65;
        }

        /* =====================================================
           BENEFITS
        ===================================================== */

        .molla-services-benefits {
          padding: 90px 0;
          background: #ffffff;
        }

        .molla-services-benefits-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 80px;
          align-items: center;
        }

        .molla-services-benefits-heading > p {
          max-width: 520px;
          margin: 18px 0 25px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.75;
        }

        .molla-services-benefits-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .molla-services-benefit-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .molla-services-benefit-item {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 70px;
          padding: 16px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #ffffff;
          color: #334155;
          font-size: 13px;
          font-weight: 650;
        }

        .molla-services-benefit-item svg {
          flex-shrink: 0;
          color: #16a34a;
        }

        /* =====================================================
           CONTACT
        ===================================================== */

        .molla-services-contact {
          padding: 0 0 90px;
          background: #ffffff;
        }

        .molla-services-contact-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          padding: 38px 42px;
          border: 1px solid #dbeafe;
          border-radius: 20px;
          background: #eff6ff;
        }

        .molla-services-contact-box > div > span {
          color: #2563eb;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.12em;
        }

        .molla-services-contact-box h2 {
          margin: 6px 0;
          font-size: 25px;
          letter-spacing: -0.025em;
        }

        .molla-services-contact-box p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
        }

        .molla-services-contact-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          min-height: 46px;
          padding: 0 18px;
          border-radius: 9px;
          background: #2563eb;
          color: #ffffff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 750;
          white-space: nowrap;
        }

        .molla-services-contact-btn:hover {
          background: #1d4ed8;
        }

        /* =====================================================
           RESPONSIVE
        ===================================================== */

        @media (max-width: 1000px) {
          .molla-services-hero .molla-services-container {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .molla-services-hero-card {
            max-width: 650px;
          }

          .molla-services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .molla-services-steps {
            grid-template-columns: repeat(2, 1fr);
          }

          .molla-services-benefits-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }
        }

        @media (max-width: 700px) {
          .molla-services-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .molla-services-hero .molla-services-container {
            min-height: auto;
            padding-top: 55px;
            padding-bottom: 55px;
          }

          .molla-services-hero h1 {
            font-size: 42px;
          }

          .molla-services-hero-content > p {
            font-size: 15px;
          }

          .molla-services-trust-row {
            flex-direction: column;
            gap: 10px;
          }

          .molla-services-hero-card {
            min-height: 300px;
            padding: 28px;
          }

          .molla-services-section,
          .molla-services-how-section,
          .molla-services-benefits {
            padding: 65px 0;
          }

          .molla-services-section-heading {
            display: block;
          }

          .molla-services-section-heading > p {
            margin-top: 14px;
          }

          .molla-services-section-heading h2,
          .molla-services-benefits-heading h2 {
            font-size: 30px;
          }

          .molla-services-grid,
          .molla-services-steps,
          .molla-services-benefit-list {
            grid-template-columns: 1fr;
          }

          .molla-services-booking-box {
            align-items: flex-start;
            flex-direction: column;
          }

          .molla-services-view-bookings-btn {
            width: 100%;
          }

          .molla-services-request-box {
            align-items: flex-start;
            flex-direction: column;
            padding: 24px;
          }

          .molla-services-request-btn {
            width: 100%;
          }

          .molla-services-contact-box {
            align-items: flex-start;
            flex-direction: column;
            padding: 28px 24px;
          }

          .molla-services-contact-btn {
            width: 100%;
          }

          .molla-services-benefits-actions {
            flex-direction: column;
          }

          .molla-services-benefits-actions button {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .molla-services-hero h1 {
            font-size: 36px;
          }

          .molla-services-hero-actions {
            flex-direction: column;
          }

          .molla-services-primary-btn,
          .molla-services-secondary-btn,
          .molla-services-bookings-btn {
            width: 100%;
          }

          .molla-services-floating-badge {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}