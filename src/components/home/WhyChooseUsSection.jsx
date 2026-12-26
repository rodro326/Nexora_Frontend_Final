
import {
  ShieldCheck,
  BadgeCheck,
  Truck,
  RefreshCw,
  CreditCard,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const features = [
  {
    slug: "genuine",
    title: "100% Genuine Products",
    subtitle: "Shop authentic branded products",
    icon: ShieldCheck,
    iconBg: "#eaf0ff",
    iconColor: "#2563eb",
  },
  {
    slug: "vendors",
    title: "Verified Vendors",
    subtitle: "Trusted sellers you can rely on",
    icon: BadgeCheck,
    iconBg: "#f3ebff",
    iconColor: "#7c3aed",
  },
  {
    slug: "delivery",
    title: "Fast Delivery",
    subtitle: "Quick and reliable shipping",
    icon: Truck,
    iconBg: "#fff6e0",
    iconColor: "#d97706",
  },
  {
    slug: "returns",
    title: "Easy Returns",
    subtitle: "Hassle-free return experience",
    icon: RefreshCw,
    iconBg: "#e7f9ef",
    iconColor: "#16a34a",
  },
  {
    slug: "payment",
    title: "Secure Payment",
    subtitle: "Safe and secure checkout",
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

      <style>{`
        .why-choose-section {
          width: 100%;
          background: #ffffff;
        }

        .why-choose-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 64px;
          box-sizing: border-box;
          text-align: center;
        }

        .why-choose-title {
          font-size: 32px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 12px;
          letter-spacing: -0.7px;
        }

        .why-choose-title span {
          background: linear-gradient(90deg, #2563eb, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .why-choose-subtitle {
          font-size: 16px;
          color: #64748b;
          margin: 0 0 48px;
          line-height: 1.7;
        }

        .why-choose-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
        }

        .why-choose-card {
          border: 1px solid transparent;
          background: transparent;
          padding: 24px 12px;
          margin: 0;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          border-radius: 18px;
          transition: all 0.25s ease;
        }

        .why-choose-card:hover {
          background: #f8faff;
          border-color: #e0eaff;
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(37, 99, 235, 0.06);
        }

        .why-choose-icon-wrap {
          width: 72px;
          height: 72px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          transition: transform 0.25s ease;
        }

        .why-choose-card:hover .why-choose-icon-wrap {
          transform: scale(1.08);
        }

        .why-choose-icon {
          width: 31px;
          height: 31px;
        }

        .why-choose-card-title {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
        }

        .why-choose-card-subtitle {
          font-size: 13px;
          color: #64748b;
          margin-top: 7px;
          line-height: 1.5;
        }

        @media (max-width: 1024px) {
          .why-choose-container {
            padding: 48px 32px;
          }

          .why-choose-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
        }

        @media (max-width: 768px) {
          .why-choose-container {
            padding: 40px 24px;
          }

          .why-choose-title {
            font-size: 27px;
          }

          .why-choose-subtitle {
            font-size: 14px;
            margin-bottom: 30px;
          }

          .why-choose-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .why-choose-icon-wrap {
            width: 62px;
            height: 62px;
            margin-bottom: 14px;
          }

          .why-choose-card-title {
            font-size: 14px;
          }

          .why-choose-card-subtitle {
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .why-choose-container {
            padding: 36px 16px;
          }

          .why-choose-title {
            font-size: 24px;
          }

          .why-choose-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .why-choose-card {
            flex-direction: row;
            justify-content: flex-start;
            text-align: left;
            padding: 14px;
            border: 1px solid #f1f5f9;
          }

          .why-choose-icon-wrap {
            width: 54px;
            height: 54px;
            margin: 0 15px 0 0;
            flex-shrink: 0;
            border-radius: 15px;
          }

          .why-choose-icon {
            width: 25px;
            height: 25px;
          }

          .why-choose-card-title,
          .why-choose-card-subtitle {
            text-align: left;
          }
        }
      `}</style>

      <div className="why-choose-container">

        <h2 className="why-choose-title">
          Why Choose <span>Nexora?</span>
        </h2>

        <p className="why-choose-subtitle">
          Experience smarter shopping with quality products,
          trusted vendors and a seamless shopping experience.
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

                <div
                  className="why-choose-icon-wrap"
                  style={{ backgroundColor: iconBg }}
                >
                  <Icon
                    className="why-choose-icon"
                    style={{ color: iconColor }}
                  />
                </div>

                <div>
                  <div className="why-choose-card-title">
                    {title}
                  </div>

                  <div className="why-choose-card-subtitle">
                    {subtitle}
                  </div>
                </div>

              </button>
            )
          )}

        </div>
      </div>
    </section>
  );
}
