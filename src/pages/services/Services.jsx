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
      title: "Mobile Service",
      text: "Service support for Mobile and backup power products purchased from Nexora.",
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
    <main className="nexora-services-page">
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="nexora-services-hero">
        <div className="nexora-services-container">
          <div className="nexora-services-hero-content">
            <div className="nexora-services-eyebrow">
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

            <div className="nexora-services-hero-actions">
              <button
                type="button"
                onClick={handleRequestService}
                className="nexora-services-primary-btn"
              >
                Request a Service
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                onClick={handleViewBookings}
                className="nexora-services-bookings-btn"
              >
                <ClipboardList size={17} />
                View My Bookings
              </button>

              <a
                href="#available-services"
                className="nexora-services-secondary-btn"
              >
                Explore Services
              </a>
            </div>

            <div className="nexora-services-trust-row">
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

          <div className="nexora-services-hero-card">
            <div className="nexora-services-hero-icon">
              <Wrench size={42} />
            </div>

            <div className="nexora-services-hero-card-content">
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

            <div className="nexora-services-floating-badge">
              <CheckCircle2 size={16} />
              Service Support
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          MY BOOKINGS
      ===================================================== */}

      <section className="nexora-services-booking-section">
        <div className="nexora-services-container">
          <div className="nexora-services-booking-box">
            <div className="nexora-services-booking-icon">
              <ClipboardList size={25} />
            </div>

            <div className="nexora-services-booking-content">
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
              className="nexora-services-view-bookings-btn"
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
        className="nexora-services-section"
      >
        <div className="nexora-services-container">
          <div className="nexora-services-section-heading">
            <div>
              <span className="nexora-services-section-label">
                OUR SERVICES
              </span>

              <h2>How Can We Help You?</h2>
            </div>

            <p>
              Choose the type of support you need. You can submit
              your service request and our team will review it.
            </p>
          </div>

          <div className="nexora-services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              const isSelected =
                selectedService === service.title;

              return (
                <button
                  type="button"
                  key={service.title}
                  className={`nexora-service-card ${
                    isSelected
                      ? "nexora-service-card-selected"
                      : ""
                  }`}
                  onClick={() =>
                    setSelectedService(service.title)
                  }
                >
                  <div className="nexora-service-card-icon">
                    <Icon size={25} />
                  </div>

                  <div className="nexora-service-card-body">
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

      <section className="nexora-services-request-section">
        <div className="nexora-services-container">
          <div className="nexora-services-request-box">
            <div className="nexora-services-request-icon">
              <Send size={28} />
            </div>

            <div className="nexora-services-request-content">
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
              className="nexora-services-request-btn"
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

      <section className="nexora-services-how-section">
        <div className="nexora-services-container">
          <div className="nexora-services-section-heading centered">
            <div>
              <span className="nexora-services-section-label">
                SIMPLE PROCESS
              </span>

              <h2>How Service Works</h2>
            </div>

            <p>
              Getting support is simple. Send us your problem and
              we will handle the next steps.
            </p>
          </div>

          <div className="nexora-services-steps">
            <div className="nexora-services-step">
              <div className="nexora-services-step-number">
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

            <div className="nexora-services-step">
              <div className="nexora-services-step-number">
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

            <div className="nexora-services-step">
              <div className="nexora-services-step-number">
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

            <div className="nexora-services-step">
              <div className="nexora-services-step-number">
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

      <section className="nexora-services-benefits">
        <div className="nexora-services-container">
          <div className="nexora-services-benefits-grid">
            <div className="nexora-services-benefits-heading">
              <span className="nexora-services-section-label">
                WHY CHOOSE OUR SERVICE
              </span>

              <h2>Support You Can Depend On</h2>

              <p>
                From reporting a problem to completing the service,
                our goal is to make the process simple and transparent.
              </p>

              <div className="nexora-services-benefits-actions">
                <button
                  type="button"
                  onClick={handleRequestService}
                  className="nexora-services-primary-btn"
                >
                  Start a Service Request
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleViewBookings}
                  className="nexora-services-outline-btn"
                >
                  <ClipboardList size={17} />
                  View My Bookings
                </button>
              </div>
            </div>

            <div className="nexora-services-benefit-list">
              {servicePoints.map((point) => (
                <div
                  key={point}
                  className="nexora-services-benefit-item"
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

      <section className="nexora-services-contact">
        <div className="nexora-services-container">
          <div className="nexora-services-contact-box">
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
              className="nexora-services-contact-btn"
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
        .nexora-services-page {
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

        .nexora-services-page *,
        .nexora-services-page *::before,
        .nexora-services-page *::after {
          box-sizing: border-box;
        }

        .nexora-services-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding-left: 24px;
          padding-right: 24px;
        }

        /* =====================================================
           HERO
        ===================================================== */

        .nexora-services-hero {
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

        .nexora-services-hero::before {
          content: "";
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          border: 1px solid rgba(37, 99, 235, 0.08);
          right: -120px;
          top: -100px;
        }

        .nexora-services-hero::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          border: 1px solid rgba(37, 99, 235, 0.07);
          right: 100px;
          bottom: -150px;
        }

        .nexora-services-hero .nexora-services-container {
          min-height: 510px;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          align-items: center;
          gap: 70px;
          padding-top: 70px;
          padding-bottom: 70px;
        }

        .nexora-services-hero-content {
          position: relative;
          z-index: 1;
        }

        .nexora-services-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.12em;
          margin-bottom: 16px;
        }

        .nexora-services-hero h1 {
          max-width: 680px;
          margin: 0;
          font-size: clamp(40px, 5vw, 64px);
          line-height: 1.04;
          letter-spacing: -0.045em;
          font-weight: 850;
          color: #0f172a;
        }

        .nexora-services-hero h1 span {
          display: block;
          color: #2563eb;
        }

        .nexora-services-hero-content > p {
          max-width: 610px;
          margin: 22px 0 0;
          color: #64748b;
          font-size: 17px;
          line-height: 1.75;
        }

        .nexora-services-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .nexora-services-primary-btn,
        .nexora-services-secondary-btn,
        .nexora-services-bookings-btn,
        .nexora-services-outline-btn {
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

        .nexora-services-primary-btn {
          border: 1px solid #2563eb;
          background: #2563eb;
          color: #ffffff;
          box-shadow:
            0 8px 20px rgba(37, 99, 235, 0.18);
        }

        .nexora-services-primary-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
          box-shadow:
            0 10px 24px rgba(37, 99, 235, 0.24);
        }

        .nexora-services-bookings-btn {
          border: 1px solid #bfdbfe;
          background: #ffffff;
          color: #1d4ed8;
        }

        .nexora-services-bookings-btn:hover {
          background: #eff6ff;
          border-color: #93c5fd;
          transform: translateY(-1px);
        }

        .nexora-services-secondary-btn {
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #334155;
        }

        .nexora-services-secondary-btn:hover {
          background: #f8fafc;
        }

        .nexora-services-outline-btn {
          border: 1px solid #cbd5e1;
          background: #ffffff;
          color: #2563eb;
        }

        .nexora-services-outline-btn:hover {
          background: #eff6ff;
          border-color: #93c5fd;
        }

        .nexora-services-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 22px;
          margin-top: 28px;
        }

        .nexora-services-trust-row div {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #475569;
          font-size: 12px;
          font-weight: 650;
        }

        .nexora-services-trust-row svg {
          color: #16a34a;
        }

        /* =====================================================
           HERO CARD
        ===================================================== */

        .nexora-services-hero-card {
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

        .nexora-services-hero-icon {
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

        .nexora-services-hero-card-content > span {
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .nexora-services-hero-card h2 {
          margin: 7px 0 0;
          font-size: 30px;
          line-height: 1.15;
          letter-spacing: -0.025em;
        }

        .nexora-services-hero-card p {
          margin: 12px 0 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        .nexora-services-hero-card button {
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

        .nexora-services-floating-badge {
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

        .nexora-services-booking-section {
          padding: 28px 0 0;
          background: #ffffff;
        }

        .nexora-services-booking-box {
          display: flex;
          align-items: center;
          gap: 20px;
          padding: 22px 24px;
          border: 1px solid #dbeafe;
          border-radius: 16px;
          background: #f8fbff;
        }

        .nexora-services-booking-icon {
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

        .nexora-services-booking-content {
          flex: 1;
        }

        .nexora-services-booking-content > span {
          color: #2563eb;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.12em;
        }

        .nexora-services-booking-content h2 {
          margin: 4px 0 4px;
          color: #0f172a;
          font-size: 19px;
          letter-spacing: -0.02em;
        }

        .nexora-services-booking-content p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
        }

        .nexora-services-view-bookings-btn {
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

        .nexora-services-view-bookings-btn:hover {
          background: #1d4ed8;
        }

        /* =====================================================
           SECTIONS
        ===================================================== */

        .nexora-services-section {
          padding: 90px 0;
          background: #ffffff;
        }

        .nexora-services-section-heading {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 50px;
          margin-bottom: 42px;
        }

        .nexora-services-section-heading.centered {
          display: block;
          text-align: center;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .nexora-services-section-label {
          color: #2563eb;
          font-size: 11px;
          font-weight: 850;
          letter-spacing: 0.12em;
        }

        .nexora-services-section-heading h2,
        .nexora-services-benefits-heading h2 {
          margin: 8px 0 0;
          color: #0f172a;
          font-size: 36px;
          line-height: 1.15;
          letter-spacing: -0.035em;
        }

        .nexora-services-section-heading > p {
          max-width: 500px;
          margin: 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        .nexora-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .nexora-service-card {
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

        .nexora-service-card:hover,
        .nexora-service-card-selected {
          border-color: #93c5fd;
          box-shadow:
            0 14px 34px rgba(15, 23, 42, 0.08);
          transform: translateY(-3px);
        }

        .nexora-service-card-selected {
          background: #f8fbff;
        }

        .nexora-service-card-icon {
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          background: #eff6ff;
          color: #2563eb;
        }

        .nexora-service-card-body {
          width: 100%;
          margin-top: 22px;
        }

        .nexora-service-card h3 {
          margin: 0;
          color: #0f172a;
          font-size: 17px;
          font-weight: 800;
        }

        .nexora-service-card p {
          margin: 9px 0 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.7;
        }

        .nexora-service-card span {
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

        .nexora-services-request-section {
          padding: 0 0 90px;
          background: #ffffff;
        }

        .nexora-services-request-box {
          display: flex;
          align-items: center;
          gap: 22px;
          padding: 30px;
          border-radius: 20px;
          background: #0f172a;
          color: #ffffff;
        }

        .nexora-services-request-icon {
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

        .nexora-services-request-content {
          flex: 1;
        }

        .nexora-services-request-content > span {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #60a5fa;
        }

        .nexora-services-request-content h2 {
          margin: 4px 0 5px;
          font-size: 22px;
          letter-spacing: -0.02em;
        }

        .nexora-services-request-content p {
          margin: 0;
          max-width: 700px;
          color: #94a3b8;
          font-size: 13px;
          line-height: 1.65;
        }

        .nexora-services-request-btn {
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

        .nexora-services-request-btn:hover {
          background: #3b82f6;
        }

        /* =====================================================
           HOW IT WORKS
        ===================================================== */

        .nexora-services-how-section {
          padding: 90px 0;
          background: #f8fafc;
          border-top: 1px solid #f1f5f9;
          border-bottom: 1px solid #f1f5f9;
        }

        .nexora-services-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-top: 45px;
        }

        .nexora-services-step {
          position: relative;
          padding: 24px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
        }

        .nexora-services-step-number {
          color: #2563eb;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: 0.08em;
        }

        .nexora-services-step h3 {
          margin: 14px 0 7px;
          font-size: 16px;
          font-weight: 800;
        }

        .nexora-services-step p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
          line-height: 1.65;
        }

        /* =====================================================
           BENEFITS
        ===================================================== */

        .nexora-services-benefits {
          padding: 90px 0;
          background: #ffffff;
        }

        .nexora-services-benefits-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 80px;
          align-items: center;
        }

        .nexora-services-benefits-heading > p {
          max-width: 520px;
          margin: 18px 0 25px;
          color: #64748b;
          font-size: 14px;
          line-height: 1.75;
        }

        .nexora-services-benefits-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .nexora-services-benefit-list {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }

        .nexora-services-benefit-item {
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

        .nexora-services-benefit-item svg {
          flex-shrink: 0;
          color: #16a34a;
        }

        /* =====================================================
           CONTACT
        ===================================================== */

        .nexora-services-contact {
          padding: 0 0 90px;
          background: #ffffff;
        }

        .nexora-services-contact-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
          padding: 38px 42px;
          border: 1px solid #dbeafe;
          border-radius: 20px;
          background: #eff6ff;
        }

        .nexora-services-contact-box > div > span {
          color: #2563eb;
          font-size: 10px;
          font-weight: 850;
          letter-spacing: 0.12em;
        }

        .nexora-services-contact-box h2 {
          margin: 6px 0;
          font-size: 25px;
          letter-spacing: -0.025em;
        }

        .nexora-services-contact-box p {
          margin: 0;
          color: #64748b;
          font-size: 13px;
        }

        .nexora-services-contact-btn {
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

        .nexora-services-contact-btn:hover {
          background: #1d4ed8;
        }

        /* =====================================================
           RESPONSIVE
        ===================================================== */

        @media (max-width: 1000px) {
          .nexora-services-hero .nexora-services-container {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .nexora-services-hero-card {
            max-width: 650px;
          }

          .nexora-services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .nexora-services-steps {
            grid-template-columns: repeat(2, 1fr);
          }

          .nexora-services-benefits-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }
        }

        @media (max-width: 700px) {
          .nexora-services-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .nexora-services-hero .nexora-services-container {
            min-height: auto;
            padding-top: 55px;
            padding-bottom: 55px;
          }

          .nexora-services-hero h1 {
            font-size: 42px;
          }

          .nexora-services-hero-content > p {
            font-size: 15px;
          }

          .nexora-services-trust-row {
            flex-direction: column;
            gap: 10px;
          }

          .nexora-services-hero-card {
            min-height: 300px;
            padding: 28px;
          }

          .nexora-services-section,
          .nexora-services-how-section,
          .nexora-services-benefits {
            padding: 65px 0;
          }

          .nexora-services-section-heading {
            display: block;
          }

          .nexora-services-section-heading > p {
            margin-top: 14px;
          }

          .nexora-services-section-heading h2,
          .nexora-services-benefits-heading h2 {
            font-size: 30px;
          }

          .nexora-services-grid,
          .nexora-services-steps,
          .nexora-services-benefit-list {
            grid-template-columns: 1fr;
          }

          .nexora-services-booking-box {
            align-items: flex-start;
            flex-direction: column;
          }

          .nexora-services-view-bookings-btn {
            width: 100%;
          }

          .nexora-services-request-box {
            align-items: flex-start;
            flex-direction: column;
            padding: 24px;
          }

          .nexora-services-request-btn {
            width: 100%;
          }

          .nexora-services-contact-box {
            align-items: flex-start;
            flex-direction: column;
            padding: 28px 24px;
          }

          .nexora-services-contact-btn {
            width: 100%;
          }

          .nexora-services-benefits-actions {
            flex-direction: column;
          }

          .nexora-services-benefits-actions button {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .nexora-services-hero h1 {
            font-size: 36px;
          }

          .nexora-services-hero-actions {
            flex-direction: column;
          }

          .nexora-services-primary-btn,
          .nexora-services-secondary-btn,
          .nexora-services-bookings-btn {
            width: 100%;
          }

          .nexora-services-floating-badge {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}