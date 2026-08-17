import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiHeadphones,
  FiMessageCircle,
  FiPhone,
  FiShield,
  FiSun,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const heroProductImage =
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=900&auto=format&fit=crop";

export default function About() {
  const navigate = useNavigate();

  const handleAIRecommendation = () => {
    navigate("/ai-recommendation");
  };

  const handleContact = () => {
    window.location.href = "tel:01621107571";
  };

  // Kept as its own handler so the existing navigate/contact
  // logic above is never touched.
  const handleExploreSolutions = () => {
    navigate("/shop");
  };

  return (
    <div className="molla-about-page">
      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="molla-about-hero">
        <div className="molla-about-hero-overlay"></div>

        <div className="molla-about-container molla-about-hero-content">
          <div className="molla-about-hero-grid">
            <div className="molla-about-hero-text">
              <span className="molla-about-eyebrow">
                POWERING A BETTER TOMORROW
              </span>

              <h1>
                Reliable Power.
                <br />
                <span>Smarter Energy.</span>
              </h1>

              <p>
                Powering homes and businesses with dependable IPS and solar
                solutions since 2018.
              </p>

              <div className="molla-about-hero-actions">
                <button
                  type="button"
                  onClick={handleExploreSolutions}
                  className="molla-about-primary-btn"
                >
                  <FiZap size={18} />
                  Explore Solutions
                </button>

                <button
                  type="button"
                  onClick={handleAIRecommendation}
                  className="molla-about-secondary-btn"
                >
                  Get AI Recommendation
                  <FiArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="molla-about-hero-image-wrap">
              <img
                src={heroProductImage}
                alt="IPS and solar power backup system"
                className="molla-about-hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          INTRODUCTION
      ====================================================== */}

      <section className="molla-about-intro">
        <div className="molla-about-container">
          <div className="molla-about-intro-grid">
            <div className="molla-about-intro-heading">
              <span className="molla-about-section-label">
                ABOUT MOLLA IPS
              </span>

              <h2>
                Power solutions you can
                <span> depend on.</span>
              </h2>
            </div>

            <div className="molla-about-intro-content">
              <p>
                Molla IPS &amp; Solar is a trusted solution for homes,
                offices, shops, and businesses.
              </p>

              <p>
                Since 2018, we have been helping our customers ensure smooth
                and uninterrupted power with high-quality products and
                expert support.
              </p>

              <p>
                From personal solutions for small households, our goal is to
                empower every customer with dependable and efficient energy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ====================================================== */}

      <section className="molla-about-stats-section">
        <div className="molla-about-container">
          <div className="molla-about-stats-grid">
            <div className="molla-about-stat-card">
              <div className="molla-about-stat-icon">
                <FiCalendar size={26} />
              </div>

              <div>
                <strong>2018</strong>
                <span>Since</span>
              </div>
            </div>

            <div className="molla-about-stat-card">
              <div className="molla-about-stat-icon">
                <FiShield size={26} />
              </div>

              <div>
                <strong>8+</strong>
                <span>Years of Trust</span>
              </div>
            </div>

            <div className="molla-about-stat-card">
              <div className="molla-about-stat-icon">
                <FiSun size={26} />
              </div>

              <div>
                <strong>IPS &amp; Solar</strong>
                <span>Power Solutions</span>
              </div>
            </div>

            <div className="molla-about-stat-card">
              <div className="molla-about-stat-icon">
                <FiUsers size={26} />
              </div>

              <div>
                <strong>Customer</strong>
                <span>Focused Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BUSINESS INFORMATION
      ====================================================== */}

      <section className="molla-about-business">
        <div className="molla-about-container">
          <div className="molla-about-business-grid">
            <div className="molla-about-business-visual">
              <div className="molla-about-visual-card">
                <div className="molla-about-visual-icon">
                  <FiSun size={42} />
                </div>

                <span>BUILT FOR YOU</span>

                <h3>
                  Built around
                  <br />
                  reliable power.
                </h3>

                <div className="molla-about-visual-line"></div>

                <p>
                  Our products are designed to deliver performance, safety,
                  and long-term value you can count on.
                </p>
              </div>
            </div>

            <div className="molla-about-business-content">
              <span className="molla-about-section-label">
                WHAT WE OFFER
              </span>

              <h2>
                More than products,
                <span> we provide solutions.</span>
              </h2>

              <p>
                Choosing the right power solution is not just about buying a
                product &ndash; it&apos;s about ensuring safety, performance,
                and reliability you can depend on.
              </p>

              <p>
                At Molla IPS &amp; Solar, we focus on understanding your
                needs and helping you choose the solution that fits best
                with:
              </p>

              <div className="molla-about-check-list">
                <div className="molla-about-check-item">
                  <FiCheckCircle size={20} />
                  <span>Wide range of authentic IPS &amp; Solar products</span>
                </div>

                <div className="molla-about-check-item">
                  <FiCheckCircle size={20} />
                  <span>Expert consultation &amp; installation support</span>
                </div>

                <div className="molla-about-check-item">
                  <FiCheckCircle size={20} />
                  <span>Service and spare parts availability</span>
                </div>

                <div className="molla-about-check-item">
                  <FiCheckCircle size={20} />
                  <span>Trusted after-sales service and assistance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE US
      ====================================================== */}

      <section className="molla-about-values">
        <div className="molla-about-container">
          <div className="molla-about-section-heading">
            <span className="molla-about-section-label">
              WHY CHOOSE US
            </span>

            <h2>
              Simple approach.
              <br />
              <span>Reliable results.</span>
            </h2>

            <p>
              We believe good power solutions should be dependable,
              accessible, and easy for everyone to understand.
            </p>
          </div>

          <div className="molla-about-values-grid">
            <div className="molla-about-value-card">
              <div className="molla-about-value-icon">
                <FiShield size={25} />
              </div>

              <h3>Reliable Solutions</h3>

              <p>
                We provide high-quality, tested, and certified products you
                can rely on every day.
              </p>
            </div>

            <div className="molla-about-value-card">
              <div className="molla-about-value-icon">
                <FiUsers size={25} />
              </div>

              <h3>Customer First</h3>

              <p>
                Your needs come first. We listen and provide solutions that
                fit your exact requirements.
              </p>
            </div>

            <div className="molla-about-value-card">
              <div className="molla-about-value-icon">
                <FiHeadphones size={25} />
              </div>

              <h3>Smarter Energy</h3>

              <p>
                We promote energy-efficient solutions that give better
                performance and long-term savings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}

      <section className="molla-about-cta">
        <div className="molla-about-container">
          <div className="molla-about-cta-box">
            <div className="molla-about-cta-content">
              <span className="molla-about-section-label">
                LET'S WORK TOGETHER
              </span>

              <h2>
                Need a reliable
                <span> power solution?</span>
              </h2>

              <p>
                We are ready to help you find the best solution and keep
                your life and business powered.
              </p>
            </div>

            <div className="molla-about-cta-actions">
              <button
                type="button"
                onClick={handleContact}
                className="molla-about-cta-primary"
              >
                <FiPhone size={18} />
                Contact Us
              </button>

              <button
                type="button"
                onClick={handleAIRecommendation}
                className="molla-about-cta-secondary"
              >
                <FiMessageCircle size={18} />
                Talk to Our Specialist
                <FiArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          PAGE CSS
      ====================================================== */}

      <style>{`
        .molla-about-page {
          width: 100%;
          background: #ffffff;
          color: #0f172a;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
            Roboto, Helvetica, Arial, sans-serif;
        }

        .molla-about-page *,
        .molla-about-page *::before,
        .molla-about-page *::after {
          box-sizing: border-box;
        }

        .molla-about-container {
          width: min(1180px, calc(100% - 40px));
          margin: 0 auto;
        }

        /* =====================================================
           HERO
        ====================================================== */

        .molla-about-hero {
          position: relative;
          min-height: 590px;
          display: flex;
          align-items: center;
          background:
            radial-gradient(
              circle at 78% 35%,
              rgba(59, 130, 246, 0.18),
              transparent 28%
            ),
            radial-gradient(
              circle at 90% 85%,
              rgba(14, 165, 233, 0.12),
              transparent 25%
            ),
            linear-gradient(120deg, #07152f 0%, #0b2450 52%, #0d3b72 100%);
        }

        .molla-about-hero::before {
          content: "";
          position: absolute;
          width: 430px;
          height: 430px;
          right: -130px;
          top: 40px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 50%;
        }

        .molla-about-hero::after {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          right: 80px;
          bottom: -160px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 50%;
        }

        .molla-about-hero-overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              90deg,
              rgba(7, 21, 47, 0.9) 0%,
              rgba(7, 21, 47, 0.55) 45%,
              rgba(7, 21, 47, 0.15) 100%
            );
        }

        .molla-about-hero-content {
          position: relative;
          z-index: 2;
          padding: 70px 0;
        }

        .molla-about-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 40px;
          align-items: center;
        }

        .molla-about-hero-text {
          max-width: 620px;
        }

        .molla-about-eyebrow {
          display: inline-flex;
          align-items: center;
          margin-bottom: 22px;
          padding: 8px 13px;
          border: 1px solid rgba(147, 197, 253, 0.35);
          border-radius: 999px;
          background: rgba(37, 99, 235, 0.12);
          color: #bfdbfe;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.7px;
        }

        .molla-about-hero h1 {
          margin: 0;
          color: #ffffff;
          font-size: clamp(38px, 5.4vw, 64px);
          line-height: 1.05;
          letter-spacing: -2.5px;
          font-weight: 800;
        }

        .molla-about-hero h1 span {
          color: #60a5fa;
        }

        .molla-about-hero-text > p {
          max-width: 520px;
          margin: 26px 0 0;
          color: #cbd5e1;
          font-size: 17px;
          line-height: 1.75;
        }

        .molla-about-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 34px;
        }

        .molla-about-hero-image-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .molla-about-hero-image {
          width: 100%;
          max-width: 440px;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          box-shadow: 0 30px 60px rgba(2, 8, 23, 0.55);
        }

        .molla-about-primary-btn,
        .molla-about-secondary-btn,
        .molla-about-cta-primary,
        .molla-about-cta-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          padding: 0 20px;
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 700;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
        }

        .molla-about-primary-btn {
          border: 1px solid #2563eb;
          background: #2563eb;
          color: #ffffff;
          box-shadow: 0 12px 25px rgba(37, 99, 235, 0.28);
        }

        .molla-about-primary-btn:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
        }

        .molla-about-secondary-btn {
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          backdrop-filter: blur(8px);
        }

        .molla-about-secondary-btn:hover {
          background: rgba(255, 255, 255, 0.14);
          transform: translateY(-2px);
        }

        /* =====================================================
           INTRO
        ====================================================== */

        .molla-about-intro {
          padding: 95px 0;
          background: #ffffff;
        }

        .molla-about-intro-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 90px;
          align-items: start;
        }

        .molla-about-section-label {
          display: inline-block;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.8px;
        }

        .molla-about-intro-heading h2,
        .molla-about-business-content h2,
        .molla-about-section-heading h2,
        .molla-about-cta-content h2 {
          margin: 13px 0 0;
          color: #0f172a;
          font-size: clamp(31px, 4vw, 48px);
          line-height: 1.13;
          letter-spacing: -1.5px;
        }

        .molla-about-intro-heading h2 span,
        .molla-about-business-content h2 span,
        .molla-about-section-heading h2 span,
        .molla-about-cta-content h2 span {
          color: #2563eb;
        }

        .molla-about-intro-content p {
          margin: 0 0 18px;
          color: #64748b;
          font-size: 16px;
          line-height: 1.85;
        }

        .molla-about-intro-content p:last-child {
          margin-bottom: 0;
        }

        /* =====================================================
           STATS
        ====================================================== */

        .molla-about-stats-section {
          padding: 0 0 95px;
        }

        .molla-about-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .molla-about-stat-card {
          display: flex;
          align-items: center;
          gap: 15px;
          min-height: 120px;
          padding: 22px;
          border: 1px solid #e5e7eb;
          border-radius: 18px;
          background: #ffffff;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
        }

        .molla-about-stat-icon {
          width: 50px;
          height: 50px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #eff6ff;
          color: #2563eb;
        }

        .molla-about-stat-card strong {
          display: block;
          color: #0f172a;
          font-size: 20px;
          font-weight: 800;
        }

        .molla-about-stat-card span {
          display: block;
          margin-top: 4px;
          color: #64748b;
          font-size: 13px;
        }

        /* =====================================================
           BUSINESS
        ====================================================== */

        .molla-about-business {
          padding: 100px 0;
          background: #f8fafc;
        }

        .molla-about-business-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 85px;
          align-items: center;
        }

        .molla-about-business-visual {
          min-height: 460px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 28px;
          background:
            radial-gradient(
              circle at 25% 20%,
              rgba(96, 165, 250, 0.28),
              transparent 30%
            ),
            linear-gradient(145deg, #0b2450, #123f76);
          overflow: hidden;
          position: relative;
        }

        .molla-about-business-visual::before,
        .molla-about-business-visual::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .molla-about-business-visual::before {
          width: 340px;
          height: 340px;
          right: -110px;
          top: -90px;
        }

        .molla-about-business-visual::after {
          width: 250px;
          height: 250px;
          left: -110px;
          bottom: -100px;
        }

        .molla-about-visual-card {
          position: relative;
          z-index: 1;
          width: 72%;
          padding: 34px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
        }

        .molla-about-visual-icon {
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 28px;
          border-radius: 20px;
          background: #2563eb;
          color: #ffffff;
          box-shadow: 0 14px 30px rgba(37, 99, 235, 0.35);
        }

        .molla-about-visual-card > span {
          color: #93c5fd;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.7px;
        }

        .molla-about-visual-card h3 {
          margin: 13px 0 0;
          color: #ffffff;
          font-size: 31px;
          line-height: 1.18;
        }

        .molla-about-visual-line {
          width: 55px;
          height: 3px;
          margin: 25px 0;
          border-radius: 999px;
          background: #60a5fa;
        }

        .molla-about-visual-card p {
          margin: 0;
          color: #cbd5e1;
          font-size: 14px;
          line-height: 1.7;
        }

        .molla-about-business-content > p {
          margin: 22px 0 0;
          color: #64748b;
          font-size: 16px;
          line-height: 1.8;
        }

        .molla-about-check-list {
          display: grid;
          gap: 14px;
          margin-top: 30px;
        }

        .molla-about-check-item {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #334155;
          font-size: 14px;
          font-weight: 600;
        }

        .molla-about-check-item svg {
          flex-shrink: 0;
          color: #2563eb;
        }

        /* =====================================================
           VALUES
        ====================================================== */

        .molla-about-values {
          padding: 100px 0;
          background: #ffffff;
        }

        .molla-about-section-heading {
          max-width: 700px;
          margin-bottom: 45px;
        }

        .molla-about-section-heading p {
          max-width: 600px;
          margin: 18px 0 0;
          color: #64748b;
          font-size: 16px;
          line-height: 1.8;
        }

        .molla-about-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .molla-about-value-card {
          padding: 30px;
          border: 1px solid #e5e7eb;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 8px 25px rgba(15, 23, 42, 0.04);
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .molla-about-value-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 35px rgba(15, 23, 42, 0.08);
        }

        .molla-about-value-icon {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 15px;
          background: #eff6ff;
          color: #2563eb;
        }

        .molla-about-value-card h3 {
          margin: 22px 0 10px;
          color: #0f172a;
          font-size: 19px;
        }

        .molla-about-value-card p {
          margin: 0;
          color: #64748b;
          font-size: 14px;
          line-height: 1.75;
        }

        /* =====================================================
           CTA
        ====================================================== */

        .molla-about-cta {
          padding: 0 0 100px;
          background: #ffffff;
        }

        .molla-about-cta-box {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          padding: 50px;
          border-radius: 26px;
          background:
            radial-gradient(
              circle at 85% 20%,
              rgba(96, 165, 250, 0.22),
              transparent 30%
            ),
            linear-gradient(135deg, #0b2450, #123f76);
        }

        .molla-about-cta-content {
          max-width: 680px;
        }

        .molla-about-cta-content h2 {
          color: #ffffff;
        }

        .molla-about-cta-content h2 span {
          color: #60a5fa;
        }

        .molla-about-cta-content p {
          max-width: 600px;
          margin: 17px 0 0;
          color: #cbd5e1;
          font-size: 15px;
          line-height: 1.75;
        }

        .molla-about-cta-actions {
          display: flex;
          flex-direction: column;
          gap: 11px;
          flex-shrink: 0;
        }

        .molla-about-cta-primary {
          border: 1px solid #2563eb;
          background: #2563eb;
          color: #ffffff;
        }

        .molla-about-cta-primary:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
        }

        .molla-about-cta-secondary {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
        }

        .molla-about-cta-secondary:hover {
          background: rgba(255, 255, 255, 0.14);
          transform: translateY(-2px);
        }

        /* =====================================================
           TABLET
        ====================================================== */

        @media (max-width: 900px) {
          .molla-about-hero-grid {
            grid-template-columns: 1fr;
          }

          .molla-about-hero-image-wrap {
            order: -1;
          }

          .molla-about-hero-image {
            max-width: 340px;
            margin: 0 auto;
          }

          .molla-about-intro-grid,
          .molla-about-business-grid {
            grid-template-columns: 1fr;
            gap: 45px;
          }

          .molla-about-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .molla-about-values-grid {
            grid-template-columns: 1fr;
          }

          .molla-about-cta-box {
            flex-direction: column;
            align-items: flex-start;
          }

          .molla-about-cta-actions {
            width: 100%;
            flex-direction: row;
            flex-wrap: wrap;
          }
        }

        /* =====================================================
           MOBILE
        ====================================================== */

        @media (max-width: 640px) {
          .molla-about-container {
            width: min(100% - 28px, 1180px);
          }

          .molla-about-hero-content {
            padding: 55px 0;
          }

          .molla-about-hero h1 {
            font-size: 40px;
            letter-spacing: -1.8px;
          }

          .molla-about-hero-text > p {
            font-size: 16px;
          }

          .molla-about-hero-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .molla-about-primary-btn,
          .molla-about-secondary-btn {
            width: 100%;
          }

          .molla-about-hero-image {
            max-width: 100%;
          }

          .molla-about-intro,
          .molla-about-business,
          .molla-about-values {
            padding: 70px 0;
          }

          .molla-about-stats-section {
            padding-bottom: 70px;
          }

          .molla-about-stats-grid {
            grid-template-columns: 1fr;
          }

          .molla-about-business-visual {
            min-height: 390px;
          }

          .molla-about-visual-card {
            width: 82%;
            padding: 25px;
          }

          .molla-about-visual-card h3 {
            font-size: 26px;
          }

          .molla-about-value-card {
            padding: 25px;
          }

          .molla-about-cta {
            padding-bottom: 70px;
          }

          .molla-about-cta-box {
            padding: 32px 24px;
            border-radius: 20px;
          }

          .molla-about-cta-actions {
            flex-direction: column;
            width: 100%;
          }

          .molla-about-cta-primary,
          .molla-about-cta-secondary {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}