import { useEffect, useState } from "react";
import { ArrowLeft, Quote, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Navbar from "./navbar/Navbar";

const API_URL = "http://127.0.0.1:8000/api/reviews";

function initialsOf(name) {
  if (!name) return "C";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function CustomerReviews() {
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch reviews");
        }

        const data = await response.json();

        const reviewData = Array.isArray(data)
          ? data
          : Array.isArray(data.reviews)
          ? data.reviews
          : [];

        setReviews(reviewData);
      } catch (error) {
        console.error("Error loading reviews:", error);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <div className="customer-reviews-page">
      <Navbar />

      <main className="customer-reviews-main">
        <div className="customer-reviews-container">

          {/* Back Button */}
          <button
            type="button"
            className="customer-reviews-back"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={18} />
            Back
          </button>

          {/* Header */}
          <div className="customer-reviews-header">
            <span className="customer-reviews-label">
              CUSTOMER REVIEWS
            </span>

            <h1>What Our Customers Say</h1>

            <p>
              Read what our customers have to say about their
              experience with Molla IPS.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="customer-reviews-message">
              Loading reviews...
            </div>
          )}

          {/* Empty */}
          {!loading && reviews.length === 0 && (
            <div className="customer-reviews-message">
              No reviews available yet.
            </div>
          )}

          {/* Reviews */}
          {!loading && reviews.length > 0 && (
            <div className="customer-reviews-grid">
              {reviews.map((review, index) => {
                const customerName =
                  review.customer_name ||
                  review.user?.name ||
                  review.name ||
                  "Customer";

                const rating = Math.max(
                  0,
                  Math.min(
                    5,
                    Number(review.rating || 0)
                  )
                );

                const reviewText =
                  review.review ||
                  review.comment ||
                  review.message ||
                  review.description ||
                  "Great service and excellent experience.";

                return (
                  <article
                    className="customer-review-card"
                    key={review.id || index}
                  >
                    <div className="customer-review-card-top">
                      <div className="customer-review-avatar">
                        {initialsOf(customerName)}
                      </div>

                      <div className="customer-review-customer">
                        <h3>{customerName}</h3>

                        <div className="customer-review-stars">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={17}
                              fill={
                                star <= rating
                                  ? "currentColor"
                                  : "none"
                              }
                            />
                          ))}
                        </div>
                      </div>

                      <Quote
                        className="customer-review-quote"
                        size={32}
                      />
                    </div>

                    <p className="customer-review-text">
                      “{reviewText}”
                    </p>

                    {review.created_at && (
                      <div className="customer-review-date">
                        {new Date(
                          review.created_at
                        ).toLocaleDateString()}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <style>{`
        .customer-reviews-page {
          min-height: 100vh;
          background: #f7f8fa;
          color: #18212f;
        }

        .customer-reviews-main {
          padding: 50px 20px 80px;
        }

        .customer-reviews-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        .customer-reviews-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: none;
          background: #ffffff;
          color: #18212f;
          padding: 11px 18px;
          border-radius: 9px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 3px 12px rgba(0, 0, 0, 0.06);
          transition: 0.2s ease;
        }

        .customer-reviews-back:hover {
          transform: translateX(-3px);
        }

        .customer-reviews-header {
          text-align: center;
          max-width: 700px;
          margin: 45px auto 50px;
        }

        .customer-reviews-label {
          display: inline-block;
          margin-bottom: 12px;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #f97316;
        }

        .customer-reviews-header h1 {
          margin: 0;
          font-size: clamp(32px, 5vw, 48px);
          line-height: 1.15;
          font-weight: 800;
        }

        .customer-reviews-header p {
          margin: 16px auto 0;
          max-width: 600px;
          color: #667085;
          font-size: 16px;
          line-height: 1.7;
        }

        .customer-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .customer-review-card {
          position: relative;
          background: #ffffff;
          border-radius: 18px;
          padding: 26px;
          border: 1px solid #eaecf0;
          box-shadow: 0 8px 25px rgba(16, 24, 40, 0.06);
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .customer-review-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 35px rgba(16, 24, 40, 0.10);
        }

        .customer-review-card-top {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .customer-review-avatar {
          width: 48px;
          height: 48px;
          min-width: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #eef2ff;
          color: #334155;
          font-size: 15px;
          font-weight: 800;
        }

        .customer-review-customer {
          min-width: 0;
        }

        .customer-review-customer h3 {
          margin: 0 0 6px;
          font-size: 16px;
          font-weight: 700;
          color: #18212f;
        }

        .customer-review-stars {
          display: flex;
          align-items: center;
          gap: 2px;
          color: #f59e0b;
        }

        .customer-review-quote {
          margin-left: auto;
          color: #d8dee8;
          flex-shrink: 0;
        }

        .customer-review-text {
          margin: 22px 0 0;
          color: #596579;
          font-size: 15px;
          line-height: 1.8;
        }

        .customer-review-date {
          margin-top: 18px;
          padding-top: 14px;
          border-top: 1px solid #eef0f3;
          color: #98a2b3;
          font-size: 12px;
        }

        .customer-reviews-message {
          min-height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          background: #ffffff;
          border: 1px solid #eaecf0;
          border-radius: 18px;
          color: #667085;
          font-size: 16px;
        }

        @media (max-width: 900px) {
          .customer-reviews-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .customer-reviews-main {
            padding: 30px 15px 55px;
          }

          .customer-reviews-header {
            margin: 35px auto 35px;
          }

          .customer-reviews-header p {
            font-size: 14px;
          }

          .customer-reviews-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .customer-review-card {
            padding: 21px;
          }

          .customer-reviews-back {
            padding: 10px 15px;
          }
        }
      `}</style>
    </div>
  );
}