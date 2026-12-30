
import { ArrowLeft, HelpCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FAQ() {
  const navigate = useNavigate();

  const faqs = [
    {
      question: "How can I place an order?",
      answer:
        "Browse our products, select the product you want, add it to your shopping cart, and proceed to checkout. Enter your delivery information, choose your preferred payment method, and confirm your order."
    },
    {
      question: "What types of products are available on Nexora?",
      answer:
        "Nexora offers a wide range of electronic products, including mobile phones, laptops, headphones, smartwatches, cameras, and other electronic accessories."
    },
    {
      question: "What payment methods are available?",
      answer:
        "Nexora supports Cash on Delivery (COD) and online card payments through the available payment gateway."
    },
    {
      question: "How much is the delivery charge?",
      answer:
        "Delivery charges depend on your delivery location and the total quantity of products ordered. Different delivery rates apply for customers inside and outside Dhaka."
    },
    {
      question: "Can I cancel my order?",
      answer:
        "Orders can be cancelled within the first 12 hours without any cancellation fee. A 10% cancellation fee applies between 12 and 24 hours. Orders cannot be cancelled after 24 hours."
    },
    {
      question: "How can I track my order?",
      answer:
        "You can check your order information and current order status through your customer account. Log in to your account and visit the order section to view your order details."
    },
    {
      question: "Can I request a refund?",
      answer:
        "Refund requests are subject to the applicable refund policy and order conditions. Please review our Refund Policy page for more information about refund eligibility and procedures."
    },
    {
      question: "How can I contact customer support?",
      answer:
        "If you have any questions or need assistance with products, orders, payments, or delivery, you can contact Nexora through the contact information provided on our website."
    }
  ];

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
          transition: border-color 0.2s ease,
                      box-shadow 0.2s ease;
        }

        .faq-card:hover {
          border-color: #bfdbfe;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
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
            Find answers to common questions about Nexora
            products, orders, payments, delivery, cancellations,
            refunds, and customer support.
          </p>

        </div>

        <div className="faq-list">

          {faqs.map((faq, index) => (
            <div className="faq-card" key={index}>
              <h3 className="faq-question">
                {faq.question}
              </h3>

              <p className="faq-answer">
                {faq.answer}
              </p>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}
