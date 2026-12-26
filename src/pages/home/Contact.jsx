
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiPhone,
  FiMapPin,
  FiClock,
  FiMail,
  FiSend,
  FiMessageCircle,
  FiShoppingBag,
  FiTruck,
  FiShield,
  FiArrowRight,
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

    alert(
      "Thank you for contacting Nexora! Our team will get back to you."
    );

    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const handleCall = () => {
    window.location.href = "tel:01881648001";
  };

  return (
    <div className="contact-page">
      <style>{`
        .contact-page {
          --contact-dark: #11130f;
          --contact-green: #c8f169;
          --contact-bg: #f5f6f0;
          --contact-muted: #77796f;
          width: 100%;
          min-height: 100vh;
          background: #fff;
          color: var(--contact-dark);
          font-family: Arial, Helvetica, sans-serif;
          overflow: hidden;
        }

        .contact-page *,
        .contact-page *::before,
        .contact-page *::after {
          box-sizing: border-box;
        }

        .contact-container {
          width: min(1240px, calc(100% - 48px));
          margin: 0 auto;
        }

        /* HERO */

        .contact-hero {
          position: relative;
          padding: 100px 0;
          background: var(--contact-dark);
          color: #fff;
          overflow: hidden;
        }

        .contact-hero::after {
          content: "N";
          position: absolute;
          right: 4%;
          bottom: -190px;
          color: rgba(255,255,255,.035);
          font-size: 550px;
          font-weight: 900;
          line-height: 1;
          pointer-events: none;
        }

        .contact-hero-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          align-items: center;
          gap: 65px;
        }

        .contact-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--contact-green);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .contact-eyebrow::before {
          content: "";
          width: 24px;
          height: 2px;
          background: var(--contact-green);
        }

        .contact-hero h1 {
          margin: 25px 0;
          max-width: 700px;
          font-size: clamp(45px, 6vw, 78px);
          line-height: 1.03;
          letter-spacing: -4px;
          font-weight: 900;
        }

        .contact-hero h1 span {
          display: block;
          color: var(--contact-green);
        }

        .contact-hero-content > p {
          max-width: 550px;
          color: #a4a69d;
          font-size: 16px;
          line-height: 1.9;
        }

        .contact-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .contact-primary-btn,
        .contact-secondary-btn {
          min-height: 52px;
          padding: 0 23px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: .25s ease;
        }

        .contact-primary-btn {
          background: var(--contact-green);
          color: var(--contact-dark);
          border: 1px solid var(--contact-green);
        }

        .contact-primary-btn:hover {
          background: #fff;
          border-color: #fff;
          transform: translateY(-3px);
        }

        .contact-secondary-btn {
          background: transparent;
          color: #fff;
          border: 1px solid #45483e;
        }

        .contact-secondary-btn:hover {
          color: var(--contact-green);
          border-color: var(--contact-green);
        }

        .contact-hero-card {
          padding: 35px;
          background: #1c2019;
          border: 1px solid #363b30;
        }

        .contact-hero-icon {
          width: 60px;
          height: 60px;
          display: grid;
          place-items: center;
          background: var(--contact-green);
          color: var(--contact-dark);
          font-size: 26px;
          margin-bottom: 25px;
        }

        .contact-hero-card h3 {
          margin: 0 0 12px;
          font-size: 25px;
        }

        .contact-hero-card p {
          margin: 0;
          color: #a4a69d;
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-hero-card button {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-top: 28px;
          padding: 15px;
          background: var(--contact-green);
          border: none;
          color: var(--contact-dark);
          font-size: 15px;
          font-weight: 900;
          cursor: pointer;
        }

        /* INFO */

        .contact-info-section {
          padding: 110px 0;
          background: var(--contact-bg);
        }

        .contact-section-heading {
          max-width: 650px;
          margin-bottom: 45px;
        }

        .contact-section-heading > span {
          color: #789b35;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .contact-section-heading h2 {
          margin: 18px 0 12px;
          font-size: clamp(35px, 4vw, 52px);
          letter-spacing: -2px;
        }

        .contact-section-heading p {
          max-width: 550px;
          color: var(--contact-muted);
          font-size: 15px;
          line-height: 1.8;
        }

        .contact-info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 15px;
        }

        .contact-info-card {
          display: flex;
          gap: 20px;
          padding: 28px;
          background: #fff;
          border: 1px solid #e4e6dc;
          transition: .25s ease;
        }

        .contact-info-card:hover {
          border-color: #a7c75b;
          transform: translateY(-4px);
        }

        .contact-info-icon {
          width: 50px;
          height: 50px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #edf4df;
          color: #6d9030;
          font-size: 22px;
        }

        .contact-info-card h3 {
          margin: 2px 0 8px;
          font-size: 18px;
        }

        .contact-info-card p {
          margin: 0 0 10px;
          color: var(--contact-muted);
          font-size: 13px;
          line-height: 1.7;
        }

        .contact-info-card button {
          padding: 0;
          border: 0;
          background: transparent;
          color: #718f35;
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
        }

        .contact-info-muted {
          color: #8b8d84;
          font-size: 13px;
          font-weight: 600;
        }

        /* CONTACT FORM */

        .contact-form-section {
          padding: 110px 0;
          background: #fff;
        }

        .contact-form-wrapper {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 70px;
          align-items: start;
        }

        .contact-form-intro h2 {
          margin: 20px 0;
          font-size: clamp(38px, 4vw, 54px);
          line-height: 1.1;
          letter-spacing: -2px;
        }

        .contact-form-intro > p {
          color: var(--contact-muted);
          font-size: 15px;
          line-height: 1.9;
        }

        .contact-form-callout {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-top: 30px;
          padding: 17px;
          background: var(--contact-bg);
          border-left: 3px solid #a4c74d;
        }

        .contact-form-callout-icon {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: var(--contact-green);
          color: var(--contact-dark);
        }

        .contact-form-callout small {
          display: block;
          margin-bottom: 5px;
          color: var(--contact-muted);
          font-size: 11px;
        }

        .contact-form-callout button {
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--contact-dark);
          font-size: 14px;
          font-weight: 900;
          cursor: pointer;
        }

        .contact-form {
          padding: 35px;
          background: var(--contact-bg);
        }

        .contact-form h3 {
          margin: 0 0 25px;
          font-size: 23px;
        }

        .contact-form-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .contact-field {
          margin-bottom: 20px;
        }

        .contact-field label {
          display: block;
          margin-bottom: 9px;
          font-size: 12px;
          font-weight: 800;
        }

        .contact-field input,
        .contact-field textarea {
          width: 100%;
          border: 1px solid #dfe2d7;
          border-radius: 0;
          outline: none;
          padding: 14px;
          background: #fff;
          color: var(--contact-dark);
          font-family: inherit;
          font-size: 14px;
          transition: .2s ease;
        }

        .contact-field input {
          height: 49px;
        }

        .contact-field textarea {
          min-height: 145px;
          resize: vertical;
        }

        .contact-field input:focus,
        .contact-field textarea:focus {
          border-color: #9cbd4c;
          box-shadow: 0 0 0 3px rgba(200,241,105,.15);
        }

        .contact-field input::placeholder,
        .contact-field textarea::placeholder {
          color: #a1a398;
        }

        .contact-submit-btn {
          min-height: 52px;
          padding: 0 25px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 0;
          background: var(--contact-dark);
          color: #fff;
          font-size: 13px;
          font-weight: 900;
          cursor: pointer;
          transition: .25s ease;
        }

        .contact-submit-btn:hover {
          background: #789b35;
          transform: translateY(-2px);
        }

        /* CTA */

        .contact-cta-section {
          padding: 0 0 100px;
        }

        .contact-cta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 30px;
          padding: 55px;
          background: var(--contact-dark);
          color: #fff;
        }

        .contact-cta span {
          color: var(--contact-green);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .contact-cta h2 {
          max-width: 650px;
          margin: 18px 0 12px;
          font-size: clamp(30px, 4vw, 46px);
          line-height: 1.1;
          letter-spacing: -2px;
        }

        .contact-cta p {
          max-width: 550px;
          margin: 0;
          color: #a4a69d;
          font-size: 14px;
          line-height: 1.8;
        }

        .contact-cta-actions {
          display: flex;
          flex-shrink: 0;
          flex-wrap: wrap;
          gap: 10px;
        }

        .contact-cta-primary,
        .contact-cta-secondary {
          min-height: 48px;
          padding: 0 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          font-size: 12px;
          font-weight: 900;
          cursor: pointer;
          transition: .2s ease;
        }

        .contact-cta-primary {
          border: 1px solid var(--contact-green);
          background: var(--contact-green);
          color: var(--contact-dark);
        }

        .contact-cta-secondary {
          border: 1px solid #4b5044;
          background: transparent;
          color: #fff;
        }

        .contact-cta-primary:hover {
          background: #fff;
          border-color: #fff;
        }

        .contact-cta-secondary:hover {
          border-color: var(--contact-green);
          color: var(--contact-green);
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .contact-hero-grid,
          .contact-form-wrapper {
            grid-template-columns: 1fr;
          }

          .contact-hero-grid,
          .contact-form-wrapper {
            gap: 40px;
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
            width: calc(100% - 32px);
          }

          .contact-hero {
            padding: 70px 0;
          }

          .contact-hero h1 {
            font-size: 45px;
            letter-spacing: -2px;
          }

          .contact-hero-content > p {
            font-size: 14px;
          }

          .contact-hero-actions {
            flex-direction: column;
          }

          .contact-primary-btn,
          .contact-secondary-btn {
            width: 100%;
          }

          .contact-info-section,
          .contact-form-section {
            padding: 75px 0;
          }

          .contact-info-grid,
          .contact-form-row {
            grid-template-columns: 1fr;
          }

          .contact-info-card {
            padding: 20px;
          }

          .contact-form {
            padding: 22px;
          }

          .contact-cta {
            padding: 35px 23px;
          }

          .contact-cta-actions {
            width: 100%;
            flex-direction: column;
          }

          .contact-cta-primary,
          .contact-cta-secondary {
            width: 100%;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="contact-hero">
        <div className="contact-container contact-hero-grid">
          <div className="contact-hero-content">
            <span className="contact-eyebrow">
              WE ARE HERE FOR YOU
            </span>

            <h1>
              Let's Talk About
              <span>Your Next Purchase.</span>
            </h1>

            <p>
              Have a question about a product, order, delivery, or
              payment? Get in touch with Nexora. We're happy to help
              you with your shopping experience.
            </p>

            <div className="contact-hero-actions">
              <button
                type="button"
                onClick={handleCall}
                className="contact-primary-btn"
              >
                <FiPhone size={18} />
                Call Nexora
              </button>

              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="contact-secondary-btn"
              >
                <FiShoppingBag size={18} />
                Explore Products
              </button>
            </div>
          </div>

          <div className="contact-hero-card">
            <div className="contact-hero-icon">
              <FiMessageCircle />
            </div>

            <h3>How can we help?</h3>

            <p>
              Our team is ready to assist you with product
              information, shopping questions, orders, and
              customer support.
            </p>

            <button type="button" onClick={handleCall}>
              <FiPhone size={18} />
              01881648001
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}

      <section className="contact-info-section">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span>CONTACT INFORMATION</span>

            <h2>Get in Touch With Nexora.</h2>

            <p>
              Need assistance with shopping, products, orders,
              or delivery? Reach out to our team.
            </p>
          </div>

          <div className="contact-info-grid">
            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiPhone />
              </div>

              <div>
                <h3>Phone Support</h3>
                <p>Call us directly for assistance.</p>

                <button type="button" onClick={handleCall}>
                  01881648001
                </button>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiMail />
              </div>

              <div>
                <h3>Email Support</h3>
                <p>
                  Contact us for general inquiries and
                  customer support.
                </p>

                <span className="contact-info-muted">
                  Email information coming soon
                </span>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiTruck />
              </div>

              <div>
                <h3>Order & Delivery</h3>
                <p>
                  Need help with your order or delivery?
                  Contact our support team.
                </p>

                <button type="button" onClick={handleCall}>
                  Get Order Support
                </button>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon">
                <FiClock />
              </div>

              <div>
                <h3>Customer Assistance</h3>
                <p>
                  Contact us by phone for current support
                  availability.
                </p>

                <span className="contact-info-muted">
                  We're here to help
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}

      <section className="contact-form-section">
        <div className="contact-container contact-form-wrapper">
          <div className="contact-form-intro">
            <span className="contact-eyebrow">
              SEND US A MESSAGE
            </span>

            <h2>
              We'd Love to
              Hear From You.
            </h2>

            <p>
              Have a question or need assistance? Fill out the
              contact form and tell us how we can help.
            </p>

            <div className="contact-form-callout">
              <div className="contact-form-callout-icon">
                <FiPhone />
              </div>

              <div>
                <small>Prefer to speak directly?</small>

                <button type="button" onClick={handleCall}>
                01881648001
                </button>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a Message</h3>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-name">
                  Your Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-phone">
                  Phone Number *
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-form-row">
              <div className="contact-field">
                <label htmlFor="contact-email">
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">
                  Subject *
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                Your Message *
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit-btn">
              Send Message <FiSend />
            </button>
          </form>
        </div>
      </section>

      {/* CTA */}

      <section className="contact-cta-section">
        <div className="contact-container">
          <div className="contact-cta">
            <div>
              <span>DISCOVER THE NEXORA EXPERIENCE</span>

              <h2>
                Your next favourite product is waiting.
              </h2>

              <p>
                Explore our collection and find the products
                that fit your everyday needs.
              </p>
            </div>

            <div className="contact-cta-actions">
              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="contact-cta-primary"
              >
                Start Shopping <FiArrowRight />
              </button>

              <button
                type="button"
                onClick={handleCall}
                className="contact-cta-secondary"
              >
                <FiPhone /> Call Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
