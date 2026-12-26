import { ArrowLeft, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FAQ() {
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
          max-width: 700px;
          margin: 0 auto;
          font-size: 16px;
          line-height: 1.7;
          color: #64748b;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
        }

        .faq-question {
          margin: 0 0 10px;
          font-size: 17px;
          font-weight: 700;
          color: #0f172a;
        }

        .faq-answer {
          margin: 0;
          font-size: 15px;
          line-height: 1.7;
          color: #64748b;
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

          .faq-card {
            padding: 20px;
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
            <HelpCircle size={28} />
          </div>

          <h1 className="support-title">
            Frequently Asked Questions
          </h1>

          <p className="support-description">
            Find answers to the most common questions about
            nexora Mobile &amp; Solar products, services, orders,
            payments, delivery, and support.
          </p>

        </div>

        <div className="faq-list">

          <div className="faq-card">
            <h3 className="faq-question">
              How can I place an order?
            </h3>

            <p className="faq-answer">
              Browse our products, select the product you want,
              add it to your cart, and proceed to checkout.
              You can then choose your preferred payment method
              and complete your order.
            </p>
          </div>

          <div className="faq-card">
            <h3 className="faq-question">
              What payment methods are available?
            </h3>

            <p className="faq-answer">
              We support Cash on Delivery and online payment
              options through our available payment gateway.
            </p>
          </div>

          <div className="faq-card">
            <h3 className="faq-question">
              Can I request a refund?
            </h3>

            <p className="faq-answer">
              Refund eligibility depends on the order status,
              payment method, and our refund policy. Please
              review the Refund Policy page for complete details.
            </p>
          </div>

          <div className="faq-card">
            <h3 className="faq-question">
              Do you provide Mobile installation and service?
            </h3>

            <p className="faq-answer">
              Yes. Customers can request Mobile-related services
              through our Service Request system. An admin can
              assign a technician to handle the service.
            </p>
          </div>

          <div className="faq-card">
            <h3 className="faq-question">
              How can I contact customer support?
            </h3>

            <p className="faq-answer">
              You can contact nexora Mobile &amp; Solar using the
              phone number, email address, or location information
              provided in the footer of our website.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}