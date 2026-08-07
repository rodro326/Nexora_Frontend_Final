import { Zap, ExternalLink, Share2, Globe, Rss, Phone, Mail, MapPin } from "lucide-react";

const quickLinks = ["Home", "Shop", "Services", "About", "Contact", "AI Recommendation"];
const supportLinks = [
  "FAQ",
  "Refund Policy",
  "Warranty Policy",
  "Privacy Policy",
  "Terms & Conditions",
  "Track Order",
];
const socialIcons = [ExternalLink, Share2, Globe, Rss];

function FooterLink({ children }) {
  return (
    <a
      href="#"
      style={{
        display: "block",
        color: "#94a3b8",
        fontSize: "15px",
        textDecoration: "none",
        marginBottom: "16px",
      }}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0b1220", width: "100%" }}>
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "56px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.6fr 1fr 1fr 1.2fr",
            gap: "32px",
          }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  backgroundColor: "#2563eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Zap style={{ width: "22px", height: "22px", color: "#ffffff" }} />
              </div>
              <div>
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#ffffff" }}>
                  Molla IPS & Solar
                </div>
                <div style={{ fontSize: "13px", color: "#64748b" }}>
                  House Management System
                </div>
              </div>
            </div>

            <p
              style={{
                fontSize: "15px",
                color: "#94a3b8",
                lineHeight: 1.6,
                margin: "0 0 24px",
                maxWidth: "320px",
              }}
            >
              Bangladesh's trusted provider of IPS, battery, and solar
              solutions. Powering homes and businesses since 2010.
            </p>

            <div style={{ display: "flex", gap: "12px" }}>
              {socialIcons.map((Icon, i) => (
                <div
                  key={i}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    backgroundColor: "rgba(255,255,255,0.06)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <Icon style={{ width: "18px", height: "18px", color: "#cbd5e1" }} />
                </div>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 20px" }}>
              Quick Links
            </h3>
            {quickLinks.map((link) => (
              <FooterLink key={link}>{link}</FooterLink>
            ))}
          </div>

          {/* Support */}
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 20px" }}>
              Support
            </h3>
            {supportLinks.map((link) => (
              <FooterLink key={link}>{link}</FooterLink>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff", margin: "0 0 20px" }}>
              Contact Us
            </h3>

            <div style={{ display: "flex", gap: "10px", marginBottom: "18px" }}>
              <Phone style={{ width: "18px", height: "18px", color: "#3b82f6", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "15px", color: "#94a3b8", lineHeight: 1.6 }}>
                +880 1700-000000
                <br />
                +880 1800-000000
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", marginBottom: "18px" }}>
              <Mail style={{ width: "18px", height: "18px", color: "#3b82f6", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "15px", color: "#94a3b8" }}>
                info@mollasolar.com
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <MapPin style={{ width: "18px", height: "18px", color: "#3b82f6", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "15px", color: "#94a3b8", lineHeight: 1.6 }}>
                123 Gulshan Ave, Dhaka-1212, Bangladesh
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: "48px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            padding: "24px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "14px", color: "#64748b" }}>
            © 2024 Molla IPS & Solar. All rights reserved.
          </span>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "16px", fontWeight: 700, color: "#818cf8", fontStyle: "italic" }}>
              stripe
            </span>
            <span style={{ fontSize: "14px", color: "#64748b" }}>
              Secured by SSLCommerz
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}