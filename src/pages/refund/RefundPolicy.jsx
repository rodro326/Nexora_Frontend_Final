import React, { useState } from "react";

/**
 * Refund & Cancellation Policy Page
 * Nexora
 * Built with raw CSS
 */

/* =========================================================
   ICONS
========================================================= */

const CheckIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 6L9 17l-5-5"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const InfoIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 16v-4M12 8h.01"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const WarningIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 9v4M12 17h.01"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const WalletIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="2"
      y="6"
      width="20"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M2 10h20"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="17"
      cy="14"
      r="1.2"
      fill="currentColor"
    />
  </svg>
);

const TruckIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="7"
      width="14"
      height="10"
      rx="1"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M15 10h3.5L21 13v4h-6v-7z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle
      cx="6"
      cy="19"
      r="1.8"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="17.5"
      cy="19"
      r="1.8"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

const ClockIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 7v5l3 3"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const ShieldIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const TimerIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="13"
      r="8"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 9v4l3 2M10 2h4"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const HeadsetIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 13a8 8 0 0116 0v4a2 2 0 01-2 2h-1v-6h3M4 17v-4h3v6H5a2 2 0 01-1-2z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const LockIcon = ({ className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="4"
      y="10"
      width="16"
      height="10"
      rx="2"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M7 10V7a5 5 0 0110 0v3"
      stroke="currentColor"
      strokeWidth="2"
    />
  </svg>
);

/* =========================================================
   DATA
========================================================= */

const refundWindow = [
  {
    time: "0 – 12 hours",
    fee: "0%",
    tone: "tone-green",
  },
  {
    time: "12 hours – 24 hours",
    fee: "10%",
    tone: "tone-amber",
  },
  {
    time: "After 24 hours",
    fee: "Not eligible",
    tone: "tone-red",
  },
];

const codCancellation = [
  {
    time: "Within 24 hours",
    status: "Allowed",
    tone: "tone-green",
  },
  {
    time: "After 24 hours",
    status: "Not allowed",
    tone: "tone-red",
  },
];

const importantInfo = [
  "Only paid online orders are eligible for a refund request.",
  "A refund request cannot be submitted more than once for the same order.",
  "Refund requests are reviewed by the admin before the refund is processed.",
  "Requests submitted after the 24-hour refund period are not eligible.",
];

const trustBar = [
  {
    icon: ShieldIcon,
    title: "Secure & Trusted",
    desc: "Your security is our priority",
  },
  {
    icon: TimerIcon,
    title: "Fast Processing",
    desc: "Quick review within policy time",
  },
  {
    icon: HeadsetIcon,
    title: "Need Help?",
    desc: "Contact our support team",
  },
];

/* =========================================================
   HERO
========================================================= */

function Hero() {
  return (
    <section className="hero-section">

      {/* Decorative background */}
      <div className="hero-blob-1" aria-hidden="true" />

      <div className="hero-blob-2" aria-hidden="true" />

      <div className="hero-inner">

        {/* Hero text */}
        <div className="hero-text">

          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span className="hero-badge-label">
              nexora Mobile &amp; Electronics
            </span>
          </div>

          <h1 className="hero-title">
            Refund &amp;
            <span className="hero-title-accent">
              Cancellation Policy
            </span>
          </h1>

          <p className="hero-desc">
            Please review the following guidelines before
            completing your payment or placing your order.
          </p>

          <div className="hero-chMobile">
            <div className="hero-chip">
              <ShieldIcon className="icon-16 icon-emerald" />
              Secure Policy
            </div>

            <div className="hero-chip">
              <ClockIcon className="icon-16 icon-emerald" />
              Clear Time Windows
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="hero-illustration-wrap">
          <div className="hero-illustration">

            <div className="hero-illus-circle" />

            <div className="hero-illus-shield">
              <ShieldIcon className="icon-80" />
            </div>

            <div className="hero-illus-check">
              <CheckIcon className="icon-20 icon-emerald-dark" />
            </div>

            <div className="hero-illus-card">
              <div className="hero-illus-card-bar" />

              <div className="hero-illus-card-lines">
                {[100, 88, 100, 72, 84].map(
                  (width, index) => (
                    <div
                      key={index}
                      className="hero-illus-card-line"
                      style={{ width: `${width}%` }}
                    />
                  )
                )}
              </div>
            </div>

            <div className="hero-illus-lock">
              <LockIcon className="icon-24 icon-emerald-dark" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION CARD
========================================================= */

function SectionCard({
  icon: Icon,
  title,
  subtitle,
  children,
}) {
  return (
    <article className="section-card">

      <div className="section-card-inner">

        <div className="section-card-head">
          <div className="section-card-icon">
            <Icon className="icon-20" />
          </div>

          <div className="section-card-head-text">
            <h2 className="section-card-title">
              {title}
            </h2>

            <p className="section-card-subtitle">
              {subtitle}
            </p>
          </div>
        </div>

        <div className="section-card-body">
          {children}
        </div>
      </div>
    </article>
  );
}

/* =========================================================
   TABLE
========================================================= */

function ResponsiveTable({
  headers,
  rows,
  columns,
}) {
  return (
    <div className="policy-table">

      {/* Table Header */}
      <div className="policy-table-head">
        <span>{headers[0]}</span>

        <span className="align-right">
          {headers[1]}
        </span>
      </div>

      {/* Table Body */}
      <div className="policy-table-body">
        {rows.map((row, index) => (
          <div
            key={index}
            className="policy-table-row"
          >
            <span className="policy-table-cell">
              {row[columns[0]]}
            </span>

            <span
              className={`policy-table-cell align-right cell-strong ${row.tone}`}
            >
              {row[columns[1]]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN CONTENT
========================================================= */

function MainContent() {
  return (
    <main className="main-content">
      <div className="main-content-inner">

        <div className="main-grid">

          {/* =================================================
              LEFT COLUMN
          ================================================= */}
          <div className="main-col-left">

            {/* Online Payment Refund */}
            <SectionCard
              icon={WalletIcon}
              title="Online Payment Refund"
              subtitle="Refund policy for orders paid online."
            >

              <div className="notice-green">
                <CheckIcon className="icon-16 icon-emerald notice-icon" />

                <p>
                  Refund requests are available only for
                  orders placed using online payment. The
                  payment must already be marked as paid.
                </p>
              </div>

              <div className="subcard">

                <div className="subcard-head">
                  <ClockIcon className="icon-20 icon-slate" />

                  <h3>
                    Refund Time Window
                  </h3>
                </div>

                <p className="subcard-desc">
                  Refund requests are accepted only within
                  the first 24 hours after the order is created.
                </p>

                <div className="subcard-table">
                  <ResponsiveTable
                    headers={[
                      "Time",
                      "Refund Fee",
                    ]}
                    rows={refundWindow.map((item) => ({
                      time: item.time,
                      fee: item.fee,
                      tone: item.tone,
                    }))}
                    columns={["time", "fee"]}
                  />
                </div>
              </div>
            </SectionCard>

            {/* COD Cancellation */}
            <SectionCard
              icon={TruckIcon}
              title="Cash on Delivery Cancellation"
              subtitle="Cancellation policy for COD orders."
            >
              <p className="body-text">
                Cash on Delivery orders are not eligible
                for refund requests because payment is
                collected when the order is delivered.
                However, you can cancel your COD order
                within the allowed cancellation period.
              </p>

              <ResponsiveTable
                headers={[
                  "Order Time",
                  "Cancellation",
                ]}
                rows={codCancellation.map((item) => ({
                  time: item.time,
                  status: item.status,
                  tone: item.tone,
                }))}
                columns={["time", "status"]}
              />
            </SectionCard>
          </div>

          {/* =================================================
              RIGHT COLUMN
          ================================================= */}
          <aside className="main-col-right">

            {/* Important Information */}
            <div className="info-box">

              <div className="info-box-head">
                <div className="info-box-icon">
                  <InfoIcon className="icon-20 icon-emerald-dark" />
                </div>

                <h2>
                  Important Information
                </h2>
              </div>

              <ul className="info-list">
                {importantInfo.map((item, index) => (
                  <li
                    key={index}
                    className="info-list-item"
                  >
                    <CheckIcon className="icon-16 icon-emerald notice-icon" />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Warning */}
            <div className="warning-box">

              <div className="warning-box-inner">
                <div className="warning-box-icon">
                  <WarningIcon className="icon-20 icon-amber" />
                </div>

                <p>
                  Please make sure that the information
                  provided in your refund request is accurate.
                  Refund eligibility and applicable fees are
                  determined according to the policy described
                  above.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

/* =========================================================
   TRUST BAR
========================================================= */

function TrustBar() {
  return (
    <section className="trust-bar">

      <div className="trust-bar-inner">

        {trustBar.map(
          ({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="trust-item"
            >
              <div className="trust-item-icon">
                <Icon className="icon-20 icon-emerald-dark" />
              </div>

              <div className="trust-item-text">
                <p className="trust-item-title">
                  {title}
                </p>

                <p className="trust-item-desc">
                  {desc}
                </p>
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}

/* =========================================================
   FOOTER
========================================================= */

function Footer() {
  return (
    <footer className="site-footer">

      {/* Main Footer */}
      <div className="footer-main">

        <div className="footer-grid">

          {/* Brand */}
          <div>
            <Logo light />

            <p className="footer-tagline">
              Powering a Brighter Tomorrow
            </p>

            <p className="footer-about">
              Reliable Mobile and solar solutions for homes,
              businesses and everyday power needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="footer-heading">
              Quick Links
            </h3>

            <ul className="footer-list">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="footer-link"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="footer-heading">
              Help &amp; Support
            </h3>

            <ul className="footer-list">
              {helpLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="footer-link"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="footer-heading">
              Contact Us
            </h3>

            <ul className="footer-contact-list">

              <li className="footer-contact-item">
                <PhoneIcon className="icon-16 icon-emerald-light" />

                <span>
                  +880 1234-567890
                </span>
              </li>

              <li className="footer-contact-item">
                <MailIcon className="icon-16 icon-emerald-light" />

                <span>
                  support@nexora.com
                </span>
              </li>

              <li className="footer-contact-item">
                <PinIcon className="icon-16 icon-emerald-light" />

                <span className="footer-contact-address">
                  123, Green Road,
                  <br />
                  Dhaka, Bangladesh
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">

        <div className="footer-bottom-inner">
          <p className="footer-copyright">
            © 2024 nexora Mobile &amp; Solar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function RefundCancellationPolicy() {
  return (
    <div className="refund-page">

      {/* Raw CSS — replaces the old Tailwind utility classes, with responsive breakpoints */}
      <style>{`
        .refund-page {
          display: flex;
          min-height: 100vh;
          width: 100%;
          flex-direction: column;
          overflow-x: hidden;
          background-color: #ffffff;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
            Roboto, Helvetica, Arial, sans-serif;
          color: #0f172a;
        }

        .refund-page *,
        .refund-page *::before,
        .refund-page *::after {
          box-sizing: border-box;
        }

        .refund-page a {
          text-decoration: none;
        }

        .refund-page ul {
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .icon-14 { width: 14px; height: 14px; }
        .icon-16 { width: 16px; height: 16px; }
        .icon-20 { width: 20px; height: 20px; }
        .icon-24 { width: 24px; height: 24px; }
        .icon-80 { width: 80px; height: 80px; }
        .icon-emerald { color: #059669; }
        .icon-emerald-dark { color: #047857; }
        .icon-emerald-light { color: #6ee7b7; }
        .icon-slate { color: #64748b; }
        .icon-amber { color: #f59e0b; }

        .tone-green { color: #059669; }
        .tone-amber { color: #f59e0b; }
        .tone-red { color: #f43f5e; }

        /* ===================== LOGO ===================== */

        .logo-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo-mark {
          height: 36px;
          width: 36px;
          flex-shrink: 0;
        }

        .logo-text {
          font-size: 18px;
          font-weight: 700;
          line-height: 1;
          letter-spacing: -0.02em;
          color: #022c22;
        }

        .logo-text-light {
          color: #ffffff;
        }

        /* ===================== HEADER ===================== */

        .site-header {
          position: sticky;
          top: 0;
          z-index: 50;
          width: 100%;
          border-bottom: 1px solid rgba(226, 232, 240, 0.8);
          background-color: rgba(255, 255, 255, 0.95);
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          backdrop-filter: blur(8px);
        }

        .site-header-inner {
          margin: 0 auto;
          display: flex;
          min-height: 68px;
          max-width: 1280px;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 0 16px;
        }

        .site-header-logo {
          flex-shrink: 0;
        }

        .site-nav {
          display: none;
          align-items: center;
          gap: 24px;
        }

        .site-nav-link {
          padding: 8px 0;
          font-size: 14px;
          font-weight: 500;
          color: #475569;
          transition: color 0.2s ease;
        }

        .site-nav-link:hover {
          color: #047857;
        }

        .site-header-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .secure-checkout {
          display: none;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 600;
          color: #047857;
        }

        .back-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          border-radius: 12px;
          border: none;
          background-color: #065f46;
          padding: 10px 12px;
          font-size: 14px;
          font-weight: 600;
          color: #ffffff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
          cursor: pointer;
          transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.1s ease;
        }

        .back-btn:hover {
          background-color: #064e3b;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
        }

        .back-btn:active {
          transform: scale(0.98);
        }

        .back-btn-full {
          display: none;
        }

        .mobile-menu-btn {
          display: flex;
          height: 40px;
          width: 40px;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background: transparent;
          color: #334155;
          cursor: pointer;
          transition: border-color 0.2s ease, color 0.2s ease;
        }

        .mobile-menu-btn:hover {
          border-color: #6ee7b7;
          color: #047857;
        }

        .mobile-nav-wrap {
          border-top: 1px solid #f1f5f9;
          background-color: #ffffff;
        }

        .mobile-nav {
          margin: 0 auto;
          max-width: 1280px;
          padding: 12px 16px;
        }

        .mobile-nav-list {
          display: flex;
          flex-direction: column;
        }

        .mobile-nav-link {
          border-radius: 8px;
          padding: 12px;
          font-size: 14px;
          font-weight: 500;
          color: #334155;
          transition: background-color 0.2s ease, color 0.2s ease;
        }

        .mobile-nav-link:hover {
          background-color: #ecfdf5;
          color: #047857;
        }

        /* ===================== HERO ===================== */

        .hero-section {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: linear-gradient(to bottom right, #ecfdf5, #ffffff, #ffffff);
        }

        .hero-blob-1 {
          pointer-events: none;
          position: absolute;
          right: -96px;
          top: -96px;
          height: 288px;
          width: 288px;
          border-radius: 9999px;
          background-color: rgba(209, 250, 229, 0.7);
          filter: blur(64px);
        }

        .hero-blob-2 {
          pointer-events: none;
          position: absolute;
          left: -128px;
          bottom: 0;
          height: 256px;
          width: 256px;
          border-radius: 9999px;
          background-color: #ecfdf5;
          filter: blur(64px);
        }

        .hero-inner {
          position: relative;
          margin: 0 auto;
          display: grid;
          max-width: 1280px;
          align-items: center;
          gap: 32px;
          padding: 40px 16px;
        }

        .hero-text {
          max-width: 640px;
        }

        .hero-badge {
          margin-bottom: 12px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border-radius: 9999px;
          border: 1px solid #d1fae5;
          background-color: rgba(255, 255, 255, 0.8);
          padding: 6px 12px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .hero-badge-dot {
          height: 8px;
          width: 8px;
          border-radius: 9999px;
          background-color: #10b981;
        }

        .hero-badge-label {
          font-size: 13px;
          font-weight: 600;
          color: #047857;
        }

        .hero-title {
          max-width: 720px;
          margin: 0;
          font-size: 38px;
          font-weight: 800;
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: #020617;
        }

        .hero-title-accent {
          display: block;
          color: #065f46;
        }

        .hero-desc {
          margin: 20px 0 0;
          max-width: 560px;
          font-size: 16px;
          line-height: 1.7;
          color: #475569;
        }

        .hero-chMobile {
          margin-top: 24px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .hero-chip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border-radius: 8px;
          border: 1px solid #d1fae5;
          background-color: #ffffff;
          padding: 10px 14px;
          font-size: 14px;
          font-weight: 500;
          color: #334155;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .hero-illustration-wrap {
          display: none;
        }

        .hero-illustration {
          position: relative;
          height: 256px;
          width: 256px;
        }

        .hero-illus-circle {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background-color: rgba(209, 250, 229, 0.9);
        }

        .hero-illus-shield {
          position: absolute;
          left: 32px;
          top: 48px;
          display: flex;
          height: 144px;
          width: 144px;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          background-color: #047857;
          box-shadow: 0 20px 45px rgba(4, 120, 87, 0.25);
        }

        .hero-illus-check {
          position: absolute;
          left: 28px;
          top: 107px;
          display: flex;
          height: 44px;
          width: 44px;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          background-color: #ffffff;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
        }

        .hero-illus-card {
          position: absolute;
          right: 0;
          top: 20px;
          width: 128px;
          transform: rotate(3deg);
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          padding: 12px;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.12);
        }

        .hero-illus-card-bar {
          margin-bottom: 12px;
          height: 8px;
          width: 36px;
          border-radius: 9999px;
          background-color: #a7f3d0;
        }

        .hero-illus-card-lines {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .hero-illus-card-line {
          height: 6px;
          border-radius: 9999px;
          background-color: #e2e8f0;
        }

        .hero-illus-lock {
          position: absolute;
          bottom: 28px;
          right: 16px;
          display: flex;
          height: 48px;
          width: 48px;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background-color: #ffffff;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
        }

        /* ===================== SECTION CARD ===================== */

        .section-card {
          overflow: hidden;
          border-radius: 16px;
          border: 1px solid #e2e8f0;
          background-color: #ffffff;
          box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
          transition: box-shadow 0.2s ease;
        }

        .section-card:hover {
          box-shadow: 0 8px 30px rgba(15, 23, 42, 0.08);
        }

        .section-card-inner {
          padding: 20px;
        }

        .section-card-head {
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .section-card-icon {
          display: flex;
          height: 48px;
          width: 48px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background-color: #065f46;
          color: #ffffff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        .section-card-head-text {
          min-width: 0;
        }

        .section-card-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: #020617;
        }

        .section-card-subtitle {
          margin: 4px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        .section-card-body {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .notice-green {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          border-radius: 12px;
          border: 1px solid #d1fae5;
          background-color: #ecfdf5;
          padding: 14px 16px;
          font-size: 14px;
          line-height: 1.6;
          color: #065f46;
        }

        .notice-icon {
          margin-top: 2px;
          flex-shrink: 0;
        }

        .subcard {
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          background-color: rgba(248, 250, 252, 0.4);
          padding: 16px;
        }

        .subcard-head {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #0f172a;
        }

        .subcard-head h3 {
          margin: 0;
          font-weight: 700;
        }

        .subcard-desc {
          margin: 8px 0 0;
          font-size: 14px;
          line-height: 1.6;
          color: #64748b;
        }

        .subcard-table {
          margin-top: 16px;
        }

        .body-text {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
        }

        /* ===================== TABLE ===================== */

        .policy-table {
          overflow: hidden;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .policy-table-head {
          display: grid;
          grid-template-columns: 1fr 1fr;
          border-bottom: 1px solid #e2e8f0;
          background-color: #f8fafc;
          padding: 12px 16px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #64748b;
        }

        .policy-table-body {
          background-color: #ffffff;
        }

        .policy-table-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 12px 16px;
          font-size: 14px;
          border-top: 1px solid #f1f5f9;
        }

        .policy-table-row:first-child {
          border-top: none;
        }

        .policy-table-cell {
          font-weight: 500;
          color: #334155;
        }

        .align-right {
          text-align: right;
        }

        .cell-strong {
          font-weight: 700;
        }

        /* ===================== MAIN CONTENT ===================== */

        .main-content {
          width: 100%;
          background-color: #ffffff;
        }

        .main-content-inner {
          margin: 0 auto;
          max-width: 1280px;
          padding: 32px 16px;
        }

        .main-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .main-col-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .main-col-right {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .info-box {
          border-radius: 16px;
          border: 1px solid #d1fae5;
          background-color: rgba(236, 253, 245, 0.7);
          padding: 20px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .info-box-head {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #022c22;
        }

        .info-box-head h2 {
          margin: 0;
          font-size: 16px;
          font-weight: 700;
        }

        .info-box-icon {
          display: flex;
          height: 36px;
          width: 36px;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background-color: #ffffff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .info-list {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .info-list-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          line-height: 1.6;
          color: #334155;
        }

        .warning-box {
          border-radius: 16px;
          border: 1px solid #fde68a;
          background-color: #fffbeb;
          padding: 20px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .warning-box-inner {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .warning-box-icon {
          display: flex;
          height: 36px;
          width: 36px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background-color: rgba(255, 255, 255, 0.8);
        }

        .warning-box p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #78350f;
        }

        /* ===================== TRUST BAR ===================== */

        .trust-bar {
          width: 100%;
          border-top: 1px solid #d1fae5;
          border-bottom: 1px solid #d1fae5;
          background-color: rgba(236, 253, 245, 0.7);
        }

        .trust-bar-inner {
          margin: 0 auto;
          display: grid;
          max-width: 1280px;
          grid-template-columns: 1fr;
          gap: 20px;
          padding: 24px 16px;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 12px;
          border-radius: 12px;
          background-color: rgba(255, 255, 255, 0.7);
          padding: 12px 16px;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
        }

        .trust-item-icon {
          display: flex;
          height: 40px;
          width: 40px;
          flex-shrink: 0;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          background-color: #d1fae5;
        }

        .trust-item-text {
          min-width: 0;
        }

        .trust-item-title {
          margin: 0;
          font-weight: 700;
          color: #0f172a;
        }

        .trust-item-desc {
          margin: 2px 0 0;
          font-size: 14px;
          color: #64748b;
        }

        /* ===================== FOOTER ===================== */

        .site-footer {
          width: 100%;
          background-color: #022c22;
          color: #d1fae5;
        }

        .footer-main {
          border-top: 1px solid rgba(6, 78, 59, 0.7);
        }

        .footer-grid {
          margin: 0 auto;
          display: grid;
          max-width: 1280px;
          grid-template-columns: 1fr;
          gap: 36px;
          padding: 40px 20px;
        }

        .footer-tagline {
          margin: 16px 0 0;
          font-size: 14px;
          font-weight: 500;
          color: #6ee7b7;
        }

        .footer-about {
          margin: 12px 0 0;
          max-width: 320px;
          font-size: 14px;
          line-height: 1.6;
          color: #34d399;
        }

        .footer-heading {
          margin: 0;
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #ffffff;
        }

        .footer-list {
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-link {
          font-size: 14px;
          color: #6ee7b7;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: #ffffff;
        }

        .footer-contact-list {
          margin-top: 16px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          color: #6ee7b7;
        }

        .footer-contact-address {
          line-height: 1.4;
        }

        .footer-bottom {
          border-top: 1px solid rgba(6, 78, 59, 0.8);
        }

        .footer-bottom-inner {
          margin: 0 auto;
          display: flex;
          min-height: 56px;
          max-width: 1280px;
          align-items: center;
          justify-content: center;
          padding: 16px 20px;
        }

        .footer-copyright {
          margin: 0;
          text-align: center;
          font-size: 12px;
          color: #34d399;
        }

        /* ===================== RESPONSIVE ===================== */

        @media (min-width: 640px) {
          .site-header-inner {
            padding: 0 24px;
          }

          .back-btn {
            padding: 10px 16px;
          }

          .hero-inner {
            padding: 40px 24px;
          }

          .hero-title {
            font-size: 48px;
          }

          .hero-desc {
            font-size: 18px;
          }

          .hero-badge-label {
            font-size: 14px;
          }

          .section-card-inner {
            padding: 24px;
          }

          .section-card-title {
            font-size: 20px;
          }

          .body-text {
            font-size: 15px;
          }

          .policy-table-head {
            font-size: 12px;
          }

          .policy-table-row {
            padding: 14px 16px;
          }

          .main-content-inner {
            padding: 40px 24px;
          }

          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            padding: 40px 24px;
          }

          .trust-bar-inner {
            grid-template-columns: repeat(3, 1fr);
            padding: 24px 24px;
          }

          .info-box,
          .warning-box {
            padding: 24px;
          }

          .footer-bottom-inner {
            padding: 16px 24px;
          }

          .footer-copyright {
            font-size: 14px;
          }
        }

        @media (min-width: 768px) {
          .hero-inner {
            grid-template-columns: 1.15fr 0.85fr;
            padding-top: 56px;
            padding-bottom: 56px;
          }

          .hero-illustration-wrap {
            display: flex;
            justify-content: center;
          }
        }

        @media (min-width: 900px) {
          .hero-illustration-wrap {
            justify-content: flex-end;
          }

          .hero-illustration {
            height: 288px;
            width: 288px;
          }
        }

        @media (min-width: 1024px) {
          .site-header-inner {
            padding: 0 32px;
          }

          .site-nav {
            display: flex;
          }

          .secure-checkout {
            display: flex;
          }

          .mobile-menu-btn {
            display: none;
          }

          .back-btn-full {
            display: inline;
          }

          .back-btn-short {
            display: none;
          }

          .hero-inner {
            padding-left: 32px;
            padding-right: 32px;
            padding-top: 64px;
            padding-bottom: 64px;
          }

          .main-content-inner {
            padding: 48px 32px;
          }

          .main-grid {
            grid-template-columns: 2fr 1fr;
            gap: 32px;
          }

          .main-col-right {
            position: sticky;
            top: 96px;
            align-self: start;
          }

          .footer-grid {
            grid-template-columns: repeat(4, 1fr);
            padding: 40px 32px;
          }

          .footer-bottom-inner {
            padding: 16px 32px;
          }

          .trust-bar-inner {
            padding: 24px 32px;
          }
        }
      `}</style>

      <Hero />

      <MainContent />

      <TrustBar />

    </div>
  );
}