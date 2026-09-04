import {
  Zap,
  ExternalLink,
  Share2,
  Globe,
  Rss,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

const quickLinks = [
  "Home",
  "Shop",
  "Services",
  "About",
  "Contact",
  "AI Recommendation",
];

const supportLinks = [
  "FAQ",
  "Refund Policy",
  "Warranty Policy",
  "Privacy Policy",
  "Terms & Conditions",
];

const socialIcons = [ExternalLink, Share2, Globe, Rss];

// =====================================================
// FOOTER LINK
// =====================================================

function FooterLink({ children }) {
  const routes = {
    Home: "/",
    Shop: "/shop",
    Services: "/services",
    About: "/about",
    Contact: "/contact",
    "AI Recommendation": "/ai-recommendation",

    FAQ: "/faq",
    "Refund Policy": "/refund-policy",
    "Warranty Policy": "/warranty-policy",
    "Privacy Policy": "/privacy-policy",
    "Terms & Conditions": "/terms-conditions",
  };

  const path = routes[children] || "#";

  // যদি route থাকে, React Router Link ব্যবহার করবে
  if (path !== "#") {
    return (
      <Link to={path} className="footer-link">
        <span className="footer-link-dot" />
        {children}
      </Link>
    );
  }

  // route না থাকলে normal text/link
  return (
    <span className="footer-link footer-link-disabled">
      <span className="footer-link-dot" />
      {children}
    </span>
  );
}

// =====================================================
// FOOTER
// =====================================================

export default function Footer() {
  return (
    <footer className="footer">
      {/* ================= RAW CSS ================= */}

      <style>{`
        .footer {
          position: relative;
          width: 100%;
          background-color: #0b1220;
          overflow: hidden;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI",
            Roboto, Helvetica, Arial, sans-serif;
        }

        .footer-map-bg {
          position: absolute;
          top: -10%;
          right: -8%;
          width: 620px;
          height: 620px;
          pointer-events: none;

          background-image:
            radial-gradient(
              rgba(59, 130, 246, 0.35) 1px,
              transparent 1.4px
            );

          background-size: 14px 14px;

          -webkit-mask-image:
            radial-gradient(
              circle at 65% 35%,
              #000 0%,
              #000 35%,
              transparent 72%
            );

          mask-image:
            radial-gradient(
              circle at 65% 35%,
              #000 0%,
              #000 35%,
              transparent 72%
            );

          opacity: 0.6;
        }

        .footer-inner {
          position: relative;
          max-width: 1440px;
          margin: 0 auto;
          padding: 56px 64px 0;
          box-sizing: border-box;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr 1fr 1.2fr;
          gap: 32px;
        }

        /* =================================================
           BRAND
        ================================================= */

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .footer-logo {
          width: 44px;
          height: 44px;
          border-radius: 12px;

          background: linear-gradient(
            135deg,
            #3b82f6,
            #2563eb
          );

          display: flex;
          align-items: center;
          justify-content: center;

          flex-shrink: 0;

          box-shadow:
            0 6px 16px rgba(37, 99, 235, 0.35);
        }

        .footer-logo-icon {
          width: 22px;
          height: 22px;
          color: #ffffff;
        }

        .footer-brand-name {
          font-size: 18px;
          font-weight: 700;
          color: #ffffff;
        }

        .footer-brand-tag {
          font-size: 13px;
          color: #64748b;
          margin-top: 2px;
        }

        .footer-desc {
          font-size: 15px;
          color: #94a3b8;
          line-height: 1.6;
          margin: 0 0 24px;
          max-width: 320px;
        }

        /* =================================================
           SOCIAL
        ================================================= */

        .footer-social {
          display: flex;
          gap: 12px;
        }

        .footer-social-btn {
          width: 40px;
          height: 40px;

          border-radius: 10px;

          background-color: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.06);

          display: flex;
          align-items: center;
          justify-content: center;

          cursor: pointer;

          transition:
            background-color 0.2s ease,
            border-color 0.2s ease;
        }

        .footer-social-btn:hover {
          background-color: rgba(59, 130, 246, 0.18);
          border-color: rgba(59, 130, 246, 0.4);
        }

        .footer-social-icon {
          width: 18px;
          height: 18px;
          color: #cbd5e1;
        }

        /* =================================================
           HEADINGS
        ================================================= */

        .footer-heading {
          font-size: 16px;
          font-weight: 700;
          color: #ffffff;

          margin: 0 0 22px;

          display: inline-flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .footer-heading-bar {
          display: block;

          width: 28px;
          height: 3px;

          border-radius: 2px;

          background: linear-gradient(
            90deg,
            #3b82f6,
            #60a5fa
          );
        }

        /* =================================================
           FOOTER LINKS
        ================================================= */

        .footer-link {
          display: flex;
          align-items: center;

          gap: 10px;

          color: #94a3b8;

          font-size: 15px;

          text-decoration: none;

          margin-bottom: 16px;

          transition:
            color 0.2s ease,
            transform 0.2s ease;

          width: fit-content;

          cursor: pointer;
        }

        .footer-link:hover {
          color: #e2e8f0;
          transform: translateX(2px);
        }

        .footer-link-dot {
          width: 5px;
          height: 5px;

          border-radius: 999px;

          background-color: #3b82f6;

          flex: none;
        }

        .footer-link-disabled {
          cursor: default;
        }

        .footer-link-disabled:hover {
          transform: none;
        }

        /* =================================================
           CONTACT
        ================================================= */

        .footer-contact-row {
          display: flex;

          gap: 10px;

          margin-bottom: 18px;
        }

        .footer-contact-icon {
          width: 18px;
          height: 18px;

          color: #3b82f6;

          flex-shrink: 0;

          margin-top: 2px;
        }

        .footer-contact-text {
          font-size: 15px;

          color: #94a3b8;

          line-height: 1.6;
        }

        .footer-email-link {
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-email-link:hover {
          color: #e2e8f0;
        }

        /* =================================================
           BOTTOM
        ================================================= */

        .footer-bottom {
          position: relative;

          margin-top: 48px;

          border-top:
            1px solid rgba(255, 255, 255, 0.08);

          padding: 24px 0;

          display: flex;

          justify-content: space-between;

          align-items: center;

          flex-wrap: wrap;

          gap: 12px;
        }

        .footer-copyright {
          font-size: 14px;
          color: #64748b;
        }

        .footer-badges {
          display: flex;

          align-items: center;

          gap: 16px;
        }

        .footer-badges-divider {
          width: 1px;
          height: 16px;

          background-color:
            rgba(255, 255, 255, 0.15);
        }

        .footer-stripe {
          font-size: 16px;

          font-weight: 700;

          color: #818cf8;

          font-style: italic;
        }

        .footer-ssl {
          font-size: 14px;

          color: #64748b;
        }

        /* =================================================
           TABLET
        ================================================= */

        @media (max-width: 1024px) {
          .footer-inner {
            padding: 48px 40px 0;
          }

          .footer-grid {
            grid-template-columns: 1fr 1fr;

            row-gap: 40px;
          }

          .footer-map-bg {
            width: 420px;
            height: 420px;
          }
        }

        /* =================================================
           MOBILE
        ================================================= */

        @media (max-width: 640px) {
          .footer-inner {
            padding: 40px 24px 0;
          }

          .footer-grid {
            grid-template-columns: 1fr;

            row-gap: 36px;
          }

          .footer-desc {
            max-width: 100%;
          }

          .footer-bottom {
            flex-direction: column;

            align-items: flex-start;

            margin-top: 36px;
          }

          .footer-badges {
            width: 100%;

            justify-content: space-between;
          }

          .footer-map-bg {
            width: 280px;
            height: 280px;

            top: -6%;
            right: -20%;
          }
        }
      `}</style>

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="footer-map-bg" />

      <div className="footer-inner">

        {/* =================================================
            FOOTER GRID
        ================================================= */}

        <div className="footer-grid">

          {/* =================================================
              BRAND COLUMN
          ================================================= */}

          <div>
            <div className="footer-brand">

              <div className="footer-logo">
                <Zap className="footer-logo-icon" />
              </div>

              <div>
                <div className="footer-brand-name">
                  Molla IPS &amp; Solar
                </div>

                <div className="footer-brand-tag">
                  House Management System
                </div>
              </div>

            </div>

            <p className="footer-desc">
              Bangladesh's trusted provider of IPS,
              battery, and solar solutions.
              Powering homes and businesses since 2010.
            </p>

            <div className="footer-social">

              {socialIcons.map((Icon, i) => (
                <div
                  key={i}
                  className="footer-social-btn"
                >
                  <Icon className="footer-social-icon" />
                </div>
              ))}

            </div>
          </div>

          {/* =================================================
              QUICK LINKS
          ================================================= */}

          <div>

            <h3 className="footer-heading">
              Quick Links

              <span className="footer-heading-bar" />
            </h3>

            {quickLinks.map((link) => (
              <FooterLink key={link}>
                {link}
              </FooterLink>
            ))}

          </div>

          {/* =================================================
              SUPPORT
          ================================================= */}

          <div>

            <h3 className="footer-heading">
              Support

              <span className="footer-heading-bar" />
            </h3>

            {supportLinks.map((link) => (
              <FooterLink key={link}>
                {link}
              </FooterLink>
            ))}

          </div>

          {/* =================================================
              CONTACT
          ================================================= */}

          <div>

            <h3 className="footer-heading">
              Contact Us

              <span className="footer-heading-bar" />
            </h3>

            {/* PHONE */}

            <div className="footer-contact-row">

              <Phone className="footer-contact-icon" />

              <div className="footer-contact-text">
                +880 1621107571
                <br />
                +880 1724726293
              </div>

            </div>

            {/* EMAIL */}

            <div className="footer-contact-row">

              <Mail className="footer-contact-icon" />

              <div className="footer-contact-text">
                <a
                  href="mailto:sabbirahamed5511@gmail.com"
                  className="footer-email-link"
                >
                  sabbirahamed5511@gmail.com
                </a>
              </div>

            </div>

            {/* ADDRESS */}

            <div className="footer-contact-row">

              <MapPin className="footer-contact-icon" />

              <div className="footer-contact-text">
                Sreepur, Kewa bazar
                <br />
                Gazipur Bangladesh
              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            BOTTOM BAR
        ================================================= */}

        <div className="footer-bottom">

          <span className="footer-copyright">
            © 2026 Molla IPS &amp; Solar.
            All rights reserved.
          </span>

          <div className="footer-badges">

            <span className="footer-stripe">
              stripe
            </span>

            <span className="footer-badges-divider" />

            <span className="footer-ssl">
              Secured by SSLCommerz
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}