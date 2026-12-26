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
            Welcome to Nexora. These Terms &amp; Conditions
            explain the rules and guidelines for using our
            website, purchasing products, placing orders,
            making payments, and using our services.
          </p>
        </div>

        <div className="terms-content">

          <div className="terms-card">
            <h2>1. Acceptance of Terms</h2>

            <p>
              By accessing or using the Nexora website,
              creating an account, or purchasing products,
              you agree to follow these Terms &amp; Conditions.
              If you do not agree with these terms, please
              do not use our website or services.
            </p>
          </div>

          <div className="terms-card">
            <h2>2. Account Registration</h2>

            <p>
              Customers may create an account to access
              shopping features, manage their profile,
              place orders, and view order information.
              Customers are responsible for providing
              accurate and up-to-date information and
              keeping their login credentials secure.
            </p>
          </div>

          <div className="terms-card">
            <h2>3. Products &amp; Availability</h2>

            <p>
              Nexora offers electronics, gadgets, mobile
              accessories, and other listed products.
              Product descriptions, images, specifications,
              and availability are provided for customer
              information. Actual product appearance may
              vary slightly from displayed images.
              All orders are subject to product availability
              and confirmation.
            </p>
          </div>

          <div className="terms-card">
            <h2>4. Pricing &amp; Payments</h2>

            <p>
              Product prices are displayed on the website
              and may change when necessary. The applicable
              product price and delivery charge will be
              calculated during checkout.
              Customers can use the available payment
              methods, including online card payment and
              Cash on Delivery, where supported.
              Customers must provide accurate payment
              information when completing an order.
            </p>
          </div>

          <div className="terms-card">
            <h2>5. Order Placement &amp; Confirmation</h2>

            <p>
              Customers should review their selected
              products, quantities, delivery address,
              phone number, and total amount before
              confirming an order.
              After an order is placed, its information
              will be processed through our order system.
              Nexora reserves the right to contact customers
              when order verification is necessary.
            </p>
          </div>

          <div className="terms-card">
            <h2>6. Delivery Policy</h2>

            <p>
              Nexora provides product delivery based on
              the customer's selected delivery district
              and address. Delivery charges are calculated
              according to the applicable delivery area
              and total product quantity.
              Delivery time may vary depending on location,
              product availability, and delivery conditions.
              Customers should provide a complete and
              accurate delivery address and contact number.
            </p>
          </div>

          <div className="terms-card">
            <h2>7. Order Cancellation</h2>

            <p>
              Customers may request order cancellation
              depending on the current order status.
              Cancellation may not be available once an
              order has progressed to certain processing
              or delivery stages.
              Nexora will review cancellation requests
              according to the order status and applicable
              policies.
            </p>
          </div>

          <div className="terms-card">
            <h2>8. Return &amp; Refund Policy</h2>

            <p>
              Customers may submit a refund or return
              request according to the applicable product
              and order conditions.
              All refund requests are subject to admin
              review and approval.
              Refund eligibility may depend on product
              condition, order status, and the reason
              for the request.
              Approved refunds will be processed through
              the applicable refund procedure.
            </p>
          </div>

          <div className="terms-card">
            <h2>9. Warranty &amp; Product Support</h2>

            <p>
              Warranty coverage, if available, depends
              on the individual product and its applicable
              manufacturer or seller warranty terms.
              Customers should review warranty information
              before purchasing a product.
              Warranty claims may require proof of purchase
              and product inspection.
            </p>
          </div>

          <div className="terms-card">
            <h2>10. Customer Responsibilities</h2>

            <p>
              Customers agree to:
            </p>

            <ul>
              <li>
                Provide correct personal and delivery information.
              </li>

              <li>
                Review product details before placing an order.
              </li>

              <li>
                Use the website for lawful purposes only.
              </li>

              <li>
                Avoid submitting false or fraudulent orders.
              </li>

              <li>
                Keep account login information confidential.
              </li>

              <li>
                Follow the applicable payment and delivery procedures.
              </li>
            </ul>
          </div>

          <div className="terms-card">
            <h2>11. Prohibited Activities</h2>

            <p>
              Customers must not attempt unauthorized
              access to the website, interfere with
              website operations, misuse another
              customer's account, submit fraudulent
              information, or use Nexora services
              for illegal activities.
              Any misuse may result in account
              restrictions or other appropriate action.
            </p>
          </div>

          <div className="terms-card">
            <h2>12. Privacy &amp; Security</h2>

            <p>
              Nexora respects customer privacy and
              takes reasonable steps to protect
              information submitted through our website.
              Customer information may be used to
              process orders, arrange deliveries,
              provide customer support, and manage
              account-related activities.
              Customers should keep their account
              credentials secure.
            </p>
          </div>

          <div className="terms-card">
            <h2>13. Website Information</h2>

            <p>
              Nexora makes reasonable efforts to
              maintain accurate product information,
              prices, and website content.
              However, occasional errors, outdated
              information, or technical issues may
              occur. We reserve the right to correct
              such information when necessary.
            </p>
          </div>

          <div className="terms-card">
            <h2>14. Changes to These Terms</h2>

            <p>
              Nexora may update or modify these
              Terms &amp; Conditions when necessary.
              Updated terms will be published on
              this page. Continued use of the website
              after an update means that customers
              are subject to the updated terms.
            </p>
          </div>

          <div className="terms-card">
            <h2>15. Contact Us</h2>

            <p>
              If you have questions, concerns, or
              require assistance regarding these
              Terms &amp; Conditions, orders, payments,
              delivery, or refunds, please contact
              Nexora through the contact information
              available on our website.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}