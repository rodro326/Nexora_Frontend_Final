import {
  Shield,
  CheckCircle2,
  Truck,
  Wrench,
  CreditCard,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const features = [
  {
    slug: "genuine",
    title: "100% Genuine",
    subtitle: "Official products only",
    icon: Shield,
    iconBg: "#eaf0ff",
    iconColor: "#2563eb",
  },
  {
    slug: "warranty",
    title: "Official Warranty",
    subtitle: "Manufacturer backed",
    icon: CheckCircle2,
    iconBg: "#e7f9ef",
    iconColor: "#16a34a",
  },
  {
    slug: "delivery",
    title: "Fast Delivery",
    subtitle: "Same day in Dhaka",
    icon: Truck,
    iconBg: "#fff6e0",
    iconColor: "#d97706",
  },
  {
    slug: "installation",
    title: "Pro Installation",
    subtitle: "Certified engineers",
    icon: Wrench,
    iconBg: "#f3ebff",
    iconColor: "#7c3aed",
  },
  {
    slug: "payment",
    title: "Secure Payment",
    subtitle: "SSL secured checkout",
    icon: CreditCard,
    iconBg: "#e6fbfa",
    iconColor: "#0891b2",
  },
];

export default function WhyChooseUs() {
  const navigate = useNavigate();

  const handleFeatureClick = (slug) => {
    navigate(`/why-choose/${slug}`);
  };

  return (
    <section className="why-choose-section">
      {/* Raw CSS — replaces the old inline style={{}} attributes, with responsive breakpoints */}
      <style>{`
        .why-choose-section {
          background-color: #ffffff;
          width: 100%;
        }

        .why-choose-container {
          max-width: 1440px;
          margin: 0 auto;
          padding-top: 56px;
          padding-bottom: 56px;
          padding-left: 64px;
          padding-right: 64px;
          box-sizing: border-box;
          text-align: center;
        }

        .why-choose-title {
          font-size: 32px;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 12px;
        }

        .why-choose-subtitle {
          font-size: 17px;
          color: #64748b;
          margin: 0 0 48px;
        }

        .why-choose-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 24px;
        }

        .why-choose-card {
          border: none;
          background: transparent;
          padding: 10px;
          margin: 0;
          cursor: pointer;

          display: flex;
          flex-direction: column;
          align-items: center;

          border-radius: 18px;

          transition: transform 0.2s ease, background-color 0.2s ease;
        }

        .why-choose-card:hover {
          background-color: #f8fafc;
          transform: translateY(-4px);
        }

        .why-choose-icon-wrap {
          width: 72px;
          height: 72px;
          border-radius: 18px;

          display: flex;
          align-items: center;
          justify-content: center;

          margin-bottom: 20px;
        }

        .why-choose-icon {
          width: 32px;
          height: 32px;
        }

        .why-choose-card-title {
          font-size: 18px;
          font-weight: 700;
          color: #0f172a;
        }

        .why-choose-card-subtitle {
          font-size: 14px;
          color: #64748b;
          margin-top: 6px;
        }

        /* Tablets / small laptops */
        @media (max-width: 1024px) {
          .why-choose-container {
            padding-left: 40px;
            padding-right: 40px;
          }

          .why-choose-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }

        /* Tablets / large phones */
        @media (max-width: 768px) {
          .why-choose-container {
            padding-top: 40px;
            padding-bottom: 40px;
            padding-left: 24px;
            padding-right: 24px;
          }

          .why-choose-title {
            font-size: 26px;
          }

          .why-choose-subtitle {
            font-size: 15px;
            margin-bottom: 32px;
          }

          .why-choose-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }

          .why-choose-icon-wrap {
            width: 64px;
            height: 64px;
            margin-bottom: 16px;
          }

          .why-choose-icon {
            width: 28px;
            height: 28px;
          }

          .why-choose-card-title {
            font-size: 16px;
          }

          .why-choose-card-subtitle {
            font-size: 13px;
          }
        }

        /* Mobile phones */
        @media (max-width: 480px) {
          .why-choose-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .why-choose-title {
            font-size: 22px;
          }

          .why-choose-grid {
            grid-template-columns: repeat(1, 1fr);
            gap: 12px;
          }

          .why-choose-card {
            flex-direction: row;
            justify-content: flex-start;
            text-align: left;
            padding: 12px;
          }

          .why-choose-icon-wrap {
            margin-bottom: 0;
            margin-right: 16px;
            flex-shrink: 0;
          }

          .why-choose-card-title,
          .why-choose-card-subtitle {
            text-align: left;
          }
        }
      `}</style>

      <div className="why-choose-container">
        <h2 className="why-choose-title">
          Why Choose Molla IPS & Solar?
        </h2>

        <p className="why-choose-subtitle">
          Trusted by thousands of homes and businesses across Bangladesh
        </p>

        <div className="why-choose-grid">
          {features.map(
            ({
              slug,
              title,
              subtitle,
              icon: Icon,
              iconBg,
              iconColor,
            }) => (
              <button
                key={slug}
                type="button"
                onClick={() => handleFeatureClick(slug)}
                className="why-choose-card"
              >
                {/* ICON */}
                <div
                  className="why-choose-icon-wrap"
                  style={{ backgroundColor: iconBg }}
                >
                  <Icon
                    className="why-choose-icon"
                    style={{ color: iconColor }}
                  />
                </div>

                {/* TITLE */}
                <div className="why-choose-card-title">{title}</div>

                {/* SUBTITLE */}
                <div className="why-choose-card-subtitle">{subtitle}</div>
              </button>
            )
          )}
        </div>
      </div>
    </section>
  );
}