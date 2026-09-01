import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";

function initialsOf(name) {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

export default function CustomerReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/reviews")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setReviews(data.reviews);
        }
      })
      .catch((error) => {
        console.error("Failed to load reviews:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const visibleReviews = showAll ? reviews : reviews.slice(0, 3);

  return (
    <section className="reviews-section">
      <style>{`
        .reviews-section {
          background-color: #f8fafc;
          width: 100%;
        }

        .reviews-container {
          max-width: 1440px;
          margin: 0 auto;
          padding-top: 56px;
          padding-bottom: 56px;
          padding-left: 64px;
          padding-right: 64px;
          box-sizing: border-box;
          text-align: center;
        }

        .reviews-title {
          font-size: 32px;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 12px;
        }

        .reviews-subtitle {
          font-size: 17px;
          color: #64748b;
          margin: 0 0 40px;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          text-align: left;
        }

        .review-card {
          background-color: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 28px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .review-stars {
          display: flex;
          gap: 4px;
          margin-bottom: 16px;
        }

        .review-star {
          width: 18px;
          height: 18px;
        }

        .review-quote-icon {
          width: 26px;
          height: 26px;
          color: #cbd5e1;
          margin-bottom: 12px;
        }

        .review-text {
          font-size: 16px;
          color: #334155;
          line-height: 1.6;
          margin: 0 0 24px;
          flex: 1;
        }

        .review-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .review-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background-color: #e0e7ff;
          color: #3730a3;
          font-weight: 700;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .review-name {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
        }

        .review-location {
          font-size: 14px;
          color: #94a3b8;
        }

        .reviews-loading {
          color: #64748b;
          font-size: 16px;
          padding: 20px 0;
        }

        .reviews-empty {
          color: #64748b;
          font-size: 16px;
          padding: 20px 0;
        }

        .reviews-button-wrapper {
          margin-top: 32px;
          text-align: center;
        }

        .reviews-button {
          border: none;
          background-color: #2563eb;
          color: #ffffff;
          font-size: 15px;
          font-weight: 600;
          padding: 12px 24px;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .reviews-button:hover {
          background-color: #1d4ed8;
        }

        @media (max-width: 1024px) {
          .reviews-container {
            padding-left: 40px;
            padding-right: 40px;
          }

          .reviews-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
        }

        @media (max-width: 768px) {
          .reviews-container {
            padding-top: 40px;
            padding-bottom: 40px;
            padding-left: 24px;
            padding-right: 24px;
          }

          .reviews-title {
            font-size: 26px;
          }

          .reviews-subtitle {
            font-size: 15px;
            margin-bottom: 32px;
          }

          .reviews-grid {
            grid-template-columns: repeat(1, 1fr);
            gap: 16px;
          }

          .review-card {
            padding: 24px;
          }
        }

        @media (max-width: 480px) {
          .reviews-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .reviews-title {
            font-size: 22px;
          }

          .review-card {
            padding: 20px;
          }

          .review-text {
            font-size: 15px;
          }

          .reviews-button {
            width: 100%;
          }
        }
      `}</style>

      <div className="reviews-container">
        <h2 className="reviews-title">Customer Reviews</h2>

        <p className="reviews-subtitle">
          What our customers say about us
        </p>

        {loading ? (
          <div className="reviews-loading">
            Loading reviews...
          </div>
        ) : reviews.length === 0 ? (
          <div className="reviews-empty">
            No reviews yet.
          </div>
        ) : (
          <>
            <div className="reviews-grid">
              {visibleReviews.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="review-star"
                        style={{
                          color:
                            i < review.rating
                              ? "#f59e0b"
                              : "#cbd5e1",
                          fill:
                            i < review.rating
                              ? "#f59e0b"
                              : "none",
                        }}
                      />
                    ))}
                  </div>

                  <Quote className="review-quote-icon" />

                  <p className="review-text">
                    {review.comment}
                  </p>

                  <div className="review-author">
                    <div className="review-avatar">
                      {initialsOf(review.name)}
                    </div>

                    <div>
                      <div className="review-name">
                        {review.name}
                      </div>

                      <div className="review-location">
                        {review.product_name || "Customer"}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {reviews.length > 3 && (
              <div className="reviews-button-wrapper">
                <button
                  type="button"
                  className="reviews-button"
                  onClick={() => setShowAll((prev) => !prev)}
                >
                  {showAll ? "Show Less" : "View All Reviews"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}