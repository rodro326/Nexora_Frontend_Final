import { ArrowLeft, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TermsConditions() {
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

        .terms-content {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .terms-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 26px;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
        }

        .terms-card h2 {
          margin: 0 0 12px;
          font-size: 19px;
          font-weight: 700;
          color: #0f172a;
        }

        .terms-card p {
          margin: 0;
          font-size: 15px;
          line-height: 1.8;
          color: #64748b;
        }

        .terms-card ul {
          margin: 12px 0 0;
          padding-left: 20px;
          color: #64748b;
        }

        .terms-card li {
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

          .terms-card {
            padding: 20px;
          }

          .terms-card h2 {
            font-size: 17px;
          }

          .terms-card p,
          .terms-card li {
            font-size: 14px;
          }
        }
      `}</style>

      <div className="support-container">

        <button
          type="button"
          className="support-back"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="support-header">
          <div className="support-icon">
            <FileText size={28} />
          </div>

          <h1 className="support-title">
            Terms &amp; Conditions
          </h1>

          <p className="support-description">
            These terms and conditions explain the rules and
            guidelines for using Molla IPS &amp; Solar products,
            website, orders, payments, and services.
          </p>
        </div>

        <div className="terms-content">

          <div className="terms-card">
            <h2>1. Acceptance of Terms</h2>

            <p>
              By using the Molla IPS &amp; Solar website or
              purchasing our products and services, you agree
              to follow these Terms &amp; Conditions. If you do
              not agree with these terms, please do not use
              the website or services.
            </p>
          </div>

          <div className="terms-card">
            <h2>2. Account Registration</h2>

            <p>
              Customers may need to create an account to access
              certain features such as placing orders, viewing
              order information, requesting services, or managing
              their profile. Customers are responsible for
              providing accurate information.
            </p>
          </div>

          <div className="terms-card">
            <h2>3. Orders &amp; Products</h2>

            <p>
              Customers are responsible for reviewing product
              details, quantities, prices, and order information
              before placing an order. Orders are subject to
              availability and confirmation.
            </p>
          </div>

          <div className="terms-card">
            <h2>4. Pricing &amp; Payments</h2>

            <p>
              Product and service prices displayed on the website
              may be updated when necessary. Customers are
              responsible for completing the selected payment
              process for confirmed orders.
            </p>
          </div>

          <div className="terms-card">
            <h2>5. Service &amp; Technician Visits</h2>

            <p>
              Customers may request installation, inspection,
              repair, or other eligible services. A technician
              may be assigned to a service request based on
              availability and service requirements.
            </p>
          </div>

          <div className="terms-card">
            <h2>6. Order Cancellation</h2>

            <p>
              Order cancellation depends on the current order
              status and applicable cancellation rules. Once an
              order has progressed to certain fulfillment or
              service stages, cancellation may no longer be
              available.
            </p>
          </div>

          <div className="terms-card">
            <h2>7. Refunds</h2>

            <p>
              Refund requests are handled according to the
              applicable refund policy and order status. A refund
              may be unavailable after an order has reached
              certain processing, assignment, delivery, or
              completion stages.
            </p>
          </div>

          <div className="terms-card">
            <h2>8. Warranty</h2>

            <p>
              Warranty coverage is subject to the applicable
              product warranty terms. Customers may be required
              to provide purchase information and allow product
              inspection before warranty service is approved.
            </p>
          </div>

          <div className="terms-card">
            <h2>9. Prohibited Use</h2>

            <p>
              Customers must not misuse the website, attempt
              unauthorized access, submit fraudulent information,
              interfere with website operations, or use the
              services for unlawful purposes.
            </p>
          </div>

          <div className="terms-card">
            <h2>10. Website Information</h2>

            <p>
              We make reasonable efforts to keep product,
              service, and website information accurate. However,
              information may occasionally contain errors or
              require updates.
            </p>
          </div>

          <div className="terms-card">
            <h2>11. Changes to These Terms</h2>

            <p>
              Molla IPS &amp; Solar may update these Terms &amp;
              Conditions when necessary. Updated terms will be
              published on this page and will apply from the
              time they become effective.
            </p>
          </div>

          <div className="terms-card">
            <h2>12. Contact</h2>

            <p>
              If you have any questions about these Terms &amp;
              Conditions, please contact Molla IPS &amp; Solar
              through the contact information available on
              our website.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}