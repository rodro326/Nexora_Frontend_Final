import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function WarrantyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="support-page">
      <style>{`
        .support-page {
          min-height: 100vh;
          background: #f8fafc;
          padding: 40px 24px 60px;
          box-sizing: border-box;
        }

        .support-container {
          width: 100%;
          max-width: 1100px;
          margin: 0 auto;
        }

        .support-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: none;
          background: transparent;
          color: #2563eb;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          padding: 8px 0;
          margin-bottom: 28px;
        }

        .support-back:hover {
          color: #1d4ed8;
        }

        .support-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .support-icon {
          width: 52px;
          height: 52px;
          margin: 0 auto 16px;
          border-radius: 14px;
          background: #dbeafe;
          color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .support-title {
          margin: 0 0 12px;
          font-size: 36px;
          font-weight: 700;
          color: #0f172a;
        }

        .support-description {
          max-width: 720px;
          margin: 0 auto;
          font-size: 16px;
          line-height: 1.7;
          color: #64748b;
        }

        .policy-content {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .policy-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 26px;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
        }

        .policy-card h2 {
          margin: 0 0 12px;
          font-size: 19px;
          font-weight: 700;
          color: #0f172a;
        }

        .policy-card p {
          margin: 0;
          font-size: 15px;
          line-height: 1.8;
          color: #64748b;
        }

        .policy-card ul {
          margin: 12px 0 0;
          padding-left: 20px;
          color: #64748b;
        }

        .policy-card li {
          margin-bottom: 9px;
          font-size: 15px;
          line-height: 1.7;
        }

        @media (max-width: 640px) {
          .support-page {
            padding: 28px 16px 40px;
          }

          .support-title {
            font-size: 28px;
          }

          .support-description {
            font-size: 15px;
          }

          .policy-card {
            padding: 20px;
          }

          .policy-card h2 {
            font-size: 17px;
          }

          .policy-card p,
          .policy-card li {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="support-container">

        {/* BACK */}
        <button
          type="button"
          className="support-back"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* HEADER */}
        <div className="support-header">

          <div className="support-icon">
            <ShieldCheck size={28} />
          </div>

          <h1 className="support-title">
            Warranty Policy
          </h1>

          <p className="support-description">
            Our warranty policy is designed to provide customers
            with reliable after-sales support for eligible
            Molla IPS &amp; Solar products.
          </p>

        </div>

        {/* POLICY CONTENT */}
        <div className="policy-content">

          <div className="policy-card">
            <h2>1. Warranty Coverage</h2>

            <p>
              Warranty coverage applies to eligible products
              purchased from Molla IPS &amp; Solar. The warranty
              period and coverage may vary depending on the
              specific product and manufacturer terms.
            </p>
          </div>

          <div className="policy-card">
            <h2>2. What Is Covered</h2>

            <p>
              During the applicable warranty period, eligible
              manufacturing defects or product-related issues
              may be inspected and handled according to the
              applicable warranty terms.
            </p>

            <ul>
              <li>
                Manufacturing defects may be covered.
              </li>

              <li>
                Eligible technical problems may be inspected
                by our service team.
              </li>

              <li>
                Warranty service may include repair or
                replacement where applicable.
              </li>
            </ul>
          </div>

          <div className="policy-card">
            <h2>3. What Is Not Covered</h2>

            <p>
              Warranty service may not apply to damage caused
              by misuse, accidents, unauthorized modification,
              improper installation, physical damage, or
              conditions outside normal product usage.
            </p>
          </div>

          <div className="policy-card">
            <h2>4. Warranty Claim Process</h2>

            <p>
              Customers can contact our support team or submit
              a service request when they experience an issue
              with an eligible product. Our team may inspect
              the product before determining the appropriate
              warranty service.
            </p>
          </div>

          <div className="policy-card">
            <h2>5. Product Inspection</h2>

            <p>
              Depending on the issue, a technician may be
              assigned to inspect the product. The technician
              may record inspection details and service notes
              before the warranty claim is completed.
            </p>
          </div>

          <div className="policy-card">
            <h2>6. Warranty Service Decision</h2>

            <p>
              The final warranty service decision depends on
              the product condition, warranty eligibility,
              purchase information, and applicable warranty
              terms.
            </p>
          </div>

          <div className="policy-card">
            <h2>7. Contact Support</h2>

            <p>
              If you have questions about warranty coverage or
              need assistance with a product issue, please
              contact Molla IPS &amp; Solar through the contact
              information provided on our website.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}