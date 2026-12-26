import { ArrowLeft, LockKeyhole } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PrivacyPolicy() {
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
            <LockKeyhole size={28} />
          </div>

          <h1 className="support-title">
            Privacy Policy
          </h1>

          <p className="support-description">
            Your privacy is important to us. This policy explains
            how nexora Mobile &amp; Solar handles customer information
            when you use our website and services.
          </p>
        </div>

        <div className="policy-content">

          <div className="policy-card">
            <h2>1. Information We Collect</h2>

            <p>
              We may collect information that customers provide
              when creating an account, placing an order,
              requesting a service, contacting support, or using
              other features of our website.
            </p>
          </div>

          <div className="policy-card">
            <h2>2. How We Use Your Information</h2>

            <p>
              Customer information may be used to process orders,
              provide services, manage payments, respond to
              support requests, and improve the overall customer
              experience.
            </p>
          </div>

          <div className="policy-card">
            <h2>3. Account Information</h2>

            <p>
              Customers are responsible for keeping their account
              information accurate and protecting their login
              credentials. We recommend that customers do not
              share their account password with anyone else.
            </p>
          </div>

          <div className="policy-card">
            <h2>4. Order &amp; Service Information</h2>

            <p>
              Information related to orders and service requests
              may be stored so that we can process purchases,
              arrange technician services, maintain service
              records, and provide appropriate support.
            </p>
          </div>

          <div className="policy-card">
            <h2>5. Payment Information</h2>

            <p>
              Payment information is handled according to the
              applicable payment process. We use payment-related
              information to verify and manage transactions and
              keep appropriate records of customer payments.
            </p>
          </div>

          <div className="policy-card">
            <h2>6. Information Security</h2>

            <p>
              We take reasonable measures to protect customer
              information from unauthorized access, misuse,
              alteration, or disclosure. However, no online
              system can be guaranteed to be completely secure.
            </p>
          </div>

          <div className="policy-card">
            <h2>7. Sharing of Information</h2>

            <p>
              Customer information may be shared only when
              necessary to provide requested services, process
              transactions, operate the website, comply with
              applicable requirements, or protect our services
              and users.
            </p>
          </div>

          <div className="policy-card">
            <h2>8. Cookies &amp; Website Usage</h2>

            <p>
              Our website may use cookies or similar technologies
              to support essential website functions, improve
              performance, and understand how visitors use the
              website.
            </p>
          </div>

          <div className="policy-card">
            <h2>9. Changes to This Policy</h2>

            <p>
              We may update this Privacy Policy when necessary.
              Any changes will be reflected on this page so that
              customers can remain informed about how their
              information is handled.
            </p>
          </div>

          <div className="policy-card">
            <h2>10. Contact Us</h2>

            <p>
              If you have questions or concerns about this Privacy
              Policy or the handling of your information, please
              contact nexora Mobile &amp; Solar through the contact
              information available on our website.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}