import { useParams, useNavigate } from "react-router-dom";
import {
  Shield,
  CheckCircle2,
  Truck,
  Wrench,
  CreditCard,
  ArrowLeft,
} from "lucide-react";

import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/home/FooterSection";

const featureData = {
  genuine: {
    title: "100% Genuine Products",
    subtitle: "Official products only",
    icon: Shield,
    iconBg: "#eaf0ff",
    iconColor: "#2563eb",
    description:
      "Molla IPS & Solar only provides 100% genuine and authentic products. We source our IPS, UPS, batteries, solar panels, inverters, and accessories from trusted manufacturers and authorized sources. This ensures that you receive original products with reliable performance and long-lasting quality.",
  },

  warranty: {
    title: "Official Warranty",
    subtitle: "Manufacturer backed",
    icon: CheckCircle2,
    iconBg: "#e7f9ef",
    iconColor: "#16a34a",
    description:
      "Our products come with official manufacturer-backed warranty support. If a product faces a covered manufacturing issue during the warranty period, you can receive proper service and support according to the manufacturer's warranty policy.",
  },

  delivery: {
    title: "Fast Delivery",
    subtitle: "Same day in Dhaka",
    icon: Truck,
    iconBg: "#fff6e0",
    iconColor: "#d97706",
    description:
      "We understand that reliable power products are often needed quickly. That's why we provide fast and convenient delivery services. Customers in Dhaka can benefit from same-day delivery for eligible products and locations, while delivery is also available across Bangladesh.",
  },

  installation: {
    title: "Pro Installation",
    subtitle: "Certified engineers",
    icon: Wrench,
    iconBg: "#f3ebff",
    iconColor: "#7c3aed",
    description:
      "Our professional installation service helps ensure that your IPS, inverter, battery, and solar systems are installed correctly and safely. Our experienced technicians focus on proper wiring, configuration, testing, and system setup.",
  },

  payment: {
    title: "Secure Payment",
    subtitle: "SSL secured checkout",
    icon: CreditCard,
    iconBg: "#e6fbfa",
    iconColor: "#0891b2",
    description:
      "Your payment security is important to us. We provide a secure checkout experience designed to protect your payment information. Customers can complete their purchases through trusted and secure payment methods.",
  },
};

export default function WhyChooseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const feature = featureData[slug];

  // =====================================================
  // INVALID FEATURE
  // =====================================================

  if (!feature) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#f8fafc",
        }}
      >
        <Navbar />

        <main
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 20px",
          }}
        >
          <div
            style={{
              textAlign: "center",
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "20px",
              padding: "50px",
              maxWidth: "600px",
              width: "100%",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: "30px",
                color: "#0f172a",
              }}
            >
              Feature Not Found
            </h1>

            <p
              style={{
                marginTop: "12px",
                color: "#64748b",
              }}
            >
              The requested feature could not be found.
            </p>

            <button
              type="button"
              onClick={() => navigate("/")}
              style={{
                marginTop: "24px",
                border: "none",
                borderRadius: "10px",
                backgroundColor: "#2563eb",
                color: "#ffffff",
                padding: "12px 22px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Back to Home
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const Icon = feature.icon;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f8fafc",
      }}
    >
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <Navbar />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main
        style={{
          flex: 1,
          width: "100%",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "32px 24px 70px",
            boxSizing: "border-box",
          }}
        >
          {/* BACK BUTTON */}

          <button
            type="button"
            onClick={() => navigate(-1)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              border: "none",
              background: "transparent",
              color: "#475569",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              padding: "8px 0",
              marginBottom: "30px",
            }}
          >
            <ArrowLeft size={18} />

            Back
          </button>

          {/* =================================================
              DESCRIPTION BOX
          ================================================= */}

          <section
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "24px",
              padding: "55px 60px",
              boxSizing: "border-box",
              boxShadow:
                "0 10px 35px rgba(15, 23, 42, 0.06)",
            }}
          >
            {/* ICON */}

            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "22px",
                backgroundColor: feature.iconBg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "28px",
              }}
            >
              <Icon
                size={40}
                color={feature.iconColor}
              />
            </div>

            {/* SMALL TITLE */}

            <div
              style={{
                color: feature.iconColor,
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                marginBottom: "10px",
              }}
            >
              Why Choose Molla IPS & Solar
            </div>

            {/* TITLE */}

            <h1
              style={{
                margin: 0,
                fontSize: "42px",
                lineHeight: 1.2,
                fontWeight: 800,
                color: "#0f172a",
              }}
            >
              {feature.title}
            </h1>

            {/* SUBTITLE */}

            <p
              style={{
                margin: "10px 0 0",
                fontSize: "18px",
                fontWeight: 600,
                color: "#64748b",
              }}
            >
              {feature.subtitle}
            </p>

            {/* DESCRIPTION */}

            <div
              style={{
                marginTop: "32px",
                paddingTop: "30px",
                borderTop: "1px solid #e2e8f0",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "17px",
                  lineHeight: 1.9,
                  color: "#475569",
                }}
              >
                {feature.description}
              </p>
            </div>

            {/* BACK HOME */}

            <button
              type="button"
              onClick={() => navigate("/")}
              style={{
                marginTop: "35px",
                border: "none",
                borderRadius: "10px",
                backgroundColor: feature.iconColor,
                color: "#ffffff",
                padding: "13px 24px",
                fontSize: "15px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Back to Home
            </button>
          </section>
        </div>
      </main>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <Footer />

      {/* =====================================================
          RESPONSIVE
      ===================================================== */}

      <style>
        {`
          @media (max-width: 768px) {
            .why-detail-content {
              padding-left: 20px;
              padding-right: 20px;
            }
          }
        `}
      </style>
    </div>
  );
}