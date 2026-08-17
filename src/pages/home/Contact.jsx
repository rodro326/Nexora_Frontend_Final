import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiPhone,
  FiMapPin,
  FiClock,
  FiMail,
  FiSend,
  FiMessageCircle,
} from "react-icons/fi";

export default function Contact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend contact API না আসা পর্যন্ত শুধু validation/feedback
    alert("Thank you for contacting Molla IPS & Solar.");

    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const handleCall = () => {
    window.location.href = "tel:01621107571";
  };

  return (
    <div className="contact-page">
      {/* =====================================================
          HERO
      ====================================================== */}

      <section className="contact-hero">
        <div className="contact-container">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">GET IN TOUCH</span>

            <h1>
              Let&apos;s Talk About Your{" "}
              <span>IPS &amp; Solar Needs</span>
            </h1>

            <p>
              Need an IPS, solar solution, installation, maintenance, or
              service? Get in touch with Molla IPS &amp; Solar and our team
              will be happy to help.
            </p>

            <div className="contact-hero-actions">
              <button
                type="button"
                onClick={handleCall}
                className="contact-primary-btn"
              >
                <FiPhone size={18} />
                Call Us
              </button>

              <button
                type="button"
                onClick={() => navigate("/services")}
                className="contact-secondary-btn"
              >
                <FiMessageCircle size={18} />
                Our Services
              </button>
            </div>
          </div>

          <div className="contact-hero-card">
            <div className="contact-hero-icon">
              <FiMessageCircle size={34} />
            </div>

            <h3>Need Assistance?</h3>

            <p>
              Our team is ready to help you choose the right IPS and Solar
              solution for your needs.
            </p>

            <button type="button" onClick={handleCall}>
              <FiPhone size={18} />
              01621107571
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT INFORMATION
      ====================================================== */}

      <section className="contact-info-section">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span>CONTACT INFORMATION</span>

            <h2>We&apos;re Here to Help</h2>

            <p>
              Whether you have a product question, service request, or need
              professional advice, feel free to contact us.
            </p>
          </div>

          <div className="contact-info-grid">
            {/* PHONE */}

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiPhone size={23} />
              </div>

              <div>
                <h3>Phone</h3>

                <p>Call us directly for assistance.</p>

                <button type="button" onClick={handleCall}>
                  01621107571
                </button>
              </div>
            </div>

            {/* EMAIL */}

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiMail size={23} />
              </div>

              <div>
                <h3>Email</h3>

                <p>For general inquiries and support.</p>

                <span className="contact-info-muted">
                  Email information coming soon
                </span>
              </div>
            </div>

            {/* LOCATION */}

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiMapPin size={23} />
              </div>

              <div>
                <h3>Our Branches</h3>

                <p>We currently operate through:</p>

                <strong>2 Branches</strong>
              </div>
            </div>

            {/* BUSINESS HOURS */}

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiClock size={23} />
              </div>

              <div>
                <h3>Business Hours</h3>

                <p>
                  Contact us by phone for current business hours and service
                  availability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTACT FORM
      ====================================================== */}

      <section className="contact-form-section">
        <div className="contact-container">
          <div className="contact-form-wrapper">
            {/* LEFT */}

            <div className="contact-form-intro">
              <span>CONTACT US</span>

              <h2>Send Us a Message</h2>

              <p>
                Have a question about our products or services? Fill out the
                form and tell us how we can help.
              </p>

              <div className="contact-form-callout">
                <div className="contact-form-callout-icon">
                  <FiPhone size={20} />
                </div>

                <div>
                  <small>Prefer to talk directly?</small>

                  <button type="button" onClick={handleCall}>
                    01621107571
                  </button>
                </div>
              </div>
            </div>

            {/* FORM */}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="name">Full Name</label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="phone">Phone Number</label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
              </div>

              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="email">Email Address</label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="subject">Subject</label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What can we help with?"
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="message">Message</label>

                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  rows="6"
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                <FiSend size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* =====================================================
          SERVICE CTA
      ====================================================== */}

      <section className="contact-cta-section">
        <div className="contact-container">
          <div className="contact-cta">
            <div>
              <span>NEED A SERVICE?</span>

              <h2>Let&apos;s Find the Right Solution for You</h2>

              <p>
                Explore our IPS and Solar services or contact us directly for
                professional assistance.
              </p>
            </div>

            <div className="contact-cta-actions">
              <button
                type="button"
                onClick={() => navigate("/services")}
                className="contact-cta-primary"
              >
                Explore Services
              </button>

              <button
                type="button"
                onClick={handleCall}
                className="contact-cta-secondary"
              >
                <FiPhone size={17} />
                01621107571
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PAGE CSS
      ====================================================== */}

      <style>{`
        .contact-page {
          min-height: 100vh;
          background: #ffffff;
          color: #0f172a;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            Helvetica, Arial, sans-serif;
        }

        .contact-page *,
        .contact-page *::before,
        .contact-page *::after {
          box-sizing: border-box;
        }

        .contact-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }

        /* =====================================================
           HERO
        ====================================================== */

        .contact-hero {
          padding: 70px 0 80px;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(37, 99, 235, 0.12),
              transparent 30%
            ),
            linear-gradient(135deg, #f8fbff 0%, #eef5ff 100%);
          border-bottom: 1px solid #e5edf8;
        }

        .contact-hero .contact-container {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(320px, 0.8fr);
          align-items: center;
          gap: 70px;
        }

        .contact-eyebrow,
        .contact-section-heading > span,
        .contact-form-intro > span,
        .contact-cta span {
          display: inline-block;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.14em;
        }

        .contact-hero-content h1 {
          max-width: 700px;
          margin: 16px 0 20px;
          font-size: clamp(38px, 5vw, 64px);
          line-height: 1.08;
          letter-spacing: -0.04em;
          font-weight: 800;
        }

        .contact-hero-content h1 span {
          color: #2563eb;
        }

        .contact-hero-content p {
          max-width: 650px;
          margin: 0;
          color: #64748b;
          font-size: 17px;
          line-height: 1.8;
        }

        .contact-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .contact-primary-btn,
        .contact-secondary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          padding: 0 22px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .contact-primary-btn {
          border: 1px solid #2563eb;
          background: #2563eb;
          color: #ffffff;
          box-shadow: 0 10px 24px rgba(37, 99, 235, 0.22);
        }

        .contact-primary-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        .contact-secondary-btn {
          border: 1px solid #dbe4f0;
          background: #ffffff;
          color: #334155;
        }

        .contact-secondary-btn:hover {
          border-color: #bfdbfe;
          color: #2563eb;
          background: #f8fbff;
        }

        .contact-hero-card {
          padding: 34px;
          border: 1px solid #dbeafe;
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.88);
          box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
        }

        .contact-hero-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          border-radius: 18px;
          background: #2563eb;
          color: #ffffff;
          box-shadow: 0 10px 22px rgba(37, 99, 235, 0.25);
        }

        .contact-hero-card h3 {
          margin: 0 0 10px;
          font-size: 23px;
        }

        .contact-hero-card p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        .contact-hero-card button {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 24px;
          padding: 13px 18px;
          border: 1px solid #bfdbfe;
          border-radius: 12px;
          background: #eff6ff;
          color: #1d4ed8;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
        }

        /* =====================================================
           INFORMATION
        ====================================================== */

        .contact-info-section {
          padding: 90px 0;
        }

        .contact-section-heading {
          max-width: 680px;
          margin: 0 auto 45px;
          text-align: center;
        }

        .contact-section-heading h2 {
          margin: 12px 0 12px;
          font-size: clamp(30px, 4vw, 42px);
          letter-spacing: -0.03em;
        }

        .contact-section-heading p {
          margin: 0;
          color: #64748b;
          font-size: 15px;
          line-height: 1.8;
        }

        .contact-info-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        .contact-info-card {
          display: flex;
          gap: 18px;
          padding: 25px;
          border: 1px solid #e5e7eb;
          border-radius: 18px;
          background: #ffffff;
          transition: all 0.2s ease;
        }

        .contact-info-card:hover {
          border-color: #bfdbfe;
          box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
          transform: translateY(-2px);
        }

        .contact-info-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 13px;
          background: #eff6ff;
          color: #2563eb;
        }

        .contact-info-card h3 {
          margin: 1px 0 6px;
          font-size: 17px;
        }

        .contact-info-card p {
          margin: 0 0 8px;
          color: #64748b;
          font-size: 13px;
          line-height: 1.6;
        }

        .contact-info-card button {
          padding: 0;
          border: none;
          background: transparent;
          color: #2563eb;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
        }

        .contact-info-card strong {
          color: #2563eb;
          font-size: 14px;
        }

        .contact-info-muted {
          color: #94a3b8;
          font-size: 13px;
          font-weight: 600;
        }

        /* =====================================================
           FORM
        ====================================================== */

        .contact-form-section {
          padding: 90px 0;
          background: #f8fafc;
          border-top: 1px solid #eef2f7;
          border-bottom: 1px solid #eef2f7;
        }

        .contact-form-wrapper {
          display: grid;
          grid-template-columns: minmax(280px, 0.75fr) minmax(0, 1.25fr);
          gap: 60px;
          align-items: start;
        }

        .contact-form-intro {
          padding-top: 10px;
        }

        .contact-form-intro h2 {
          margin: 13px 0 15px;
          font-size: clamp(30px, 4vw, 43px);
          line-height: 1.12;
          letter-spacing: -0.03em;
        }

        .contact-form-intro > p {
          margin: 0;
          color: #64748b;
          font-size: 15px;
          line-height: 1.8;
        }

        .contact-form-callout {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-top: 30px;
          padding: 16px;
          border: 1px solid #dbeafe;
          border-radius: 15px;
          background: #ffffff;
        }

        .contact-form-callout-icon {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 11px;
          background: #eff6ff;
          color: #2563eb;
        }

        .contact-form-callout small {
          display: block;
          margin-bottom: 4px;
          color: #64748b;
          font-size: 11px;
        }

        .contact-form-callout button {
          padding: 0;
          border: none;
          background: transparent;
          color: #1d4ed8;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
        }

        .contact-form {
          padding: 30px;
          border: 1px solid #e5e7eb;
          border-radius: 22px;
          background: #ffffff;
          box-shadow: 0 16px 40px rgba(15, 23, 42, 0.06);
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .contact-field {
          margin-bottom: 18px;
        }

        .contact-field label {
          display: block;
          margin-bottom: 8px;
          color: #334155;
          font-size: 13px;
          font-weight: 700;
        }

        .contact-field input,
        .contact-field textarea {
          width: 100%;
          border: 1px solid #dbe1e8;
          border-radius: 11px;
          outline: none;
          background: #ffffff;
          color: #1e293b;
          font-family: inherit;
          font-size: 14px;
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .contact-field input {
          height: 46px;
          padding: 0 14px;
        }

        .contact-field textarea {
          min-height: 140px;
          padding: 13px 14px;
          resize: vertical;
        }

        .contact-field input:focus,
        .contact-field textarea:focus {
          border-color: #60a5fa;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.08);
        }

        .contact-field input::placeholder,
        .contact-field textarea::placeholder {
          color: #94a3b8;
        }

        .contact-submit-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          padding: 0 24px;
          border: 1px solid #2563eb;
          border-radius: 11px;
          background: #2563eb;
          color: #ffffff;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(37, 99, 235, 0.2);
          transition: all 0.2s ease;
        }

        .contact-submit-btn:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        /* =====================================================
           CTA
        ====================================================== */

        .contact-cta-section {
          padding: 80px 0;
        }

        .contact-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          padding: 42px;
          border-radius: 24px;
          background: linear-gradient(135deg, #1d4ed8, #2563eb);
          color: #ffffff;
          box-shadow: 0 22px 50px rgba(37, 99, 235, 0.2);
        }

        .contact-cta span {
          color: #bfdbfe;
        }

        .contact-cta h2 {
          max-width: 650px;
          margin: 12px 0 10px;
          font-size: clamp(26px, 3vw, 38px);
          line-height: 1.15;
          letter-spacing: -0.03em;
        }

        .contact-cta p {
          max-width: 620px;
          margin: 0;
          color: #dbeafe;
          font-size: 14px;
          line-height: 1.7;
        }

        .contact-cta-actions {
          display: flex;
          flex-shrink: 0;
          flex-wrap: wrap;
          gap: 10px;
        }

        .contact-cta-primary,
        .contact-cta-secondary {
          min-height: 46px;
          padding: 0 18px;
          border-radius: 11px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
        }

        .contact-cta-primary {
          border: 1px solid #ffffff;
          background: #ffffff;
          color: #1d4ed8;
        }

        .contact-cta-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }

        /* =====================================================
           RESPONSIVE
        ====================================================== */

        @media (max-width: 900px) {
          .contact-hero .contact-container,
          .contact-form-wrapper {
            grid-template-columns: 1fr;
          }

          .contact-hero {
            padding: 55px 0 65px;
          }

          .contact-hero-card {
            max-width: 600px;
          }

          .contact-cta {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (max-width: 650px) {
          .contact-container {
            width: min(100% - 28px, 1180px);
          }

          .contact-info-section,
          .contact-form-section {
            padding: 65px 0;
          }

          .contact-info-grid,
          .contact-form-row {
            grid-template-columns: 1fr;
          }

          .contact-form {
            padding: 20px;
          }

          .contact-cta {
            padding: 28px 22px;
          }

          .contact-cta-actions {
            width: 100%;
            flex-direction: column;
          }

          .contact-cta-primary,
          .contact-cta-secondary {
            width: 100%;
          }

          .contact-hero-content h1 {
            font-size: 38px;
          }
        }
      `}</style>
    </div>
  );
}