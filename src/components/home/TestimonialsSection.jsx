import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Star, Quote, ArrowRight } from "lucide-react";

function initialsOf(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

export default function TestimonialsSection() {
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/reviews")
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setReviews(data.reviews || []);
        }
      })
      .catch((error) => {
        console.error("Failed to load reviews:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section className="reviews-section">
      <style>{`
        .reviews-section {
          width: 100%;
          background-color: #f8fafc;
          overflow: hidden;
        }

        .reviews-container {
          width: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 56px 64px;
          box-sizing: border-box;
        }

        /* =========================
           HEADER
        ========================= */

        .reviews-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 40px;
        }

        .reviews-heading {
          text-align: left;
        }

        .reviews-title {
          margin: 0 0 12px;
          font-size: 32px;
          line-height: 1.2;
          font-weight: 700;
          color: #0f172a;
        }

        .reviews-subtitle {
          margin: 0;
          font-size: 17px;
          color: #64748b;
        }

        /* =========================
           VIEW ALL BUTTON
        ========================= */

        .reviews-view-all {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;

          border: 1px solid #2563eb;
          border-radius: 10px;

          background-color: #2563eb;
          color: #ffffff;

          padding: 11px 18px;

          font-size: 14px;
          font-weight: 700;

          cursor: pointer;

          transition:
            background-color 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease;
        }

        .reviews-view-all:hover {
          background-color: #1d4ed8;
          border-color: #1d4ed8;
          transform: translateY(-1px);
        }

        .reviews-view-all svg {
          transition: transform 0.2s ease;
        }

        .reviews-view-all:hover svg {
          transform: translateX(3px);
        }

        /* =========================
           LOADING / EMPTY
        ========================= */

        .reviews-loading {
          padding: 30px 0;
          text-align: center;
          font-size: 16px;
          color: #64748b;
        }

        .reviews-empty {
          padding: 30px 0;
          text-align: center;
          font-size: 16px;
          color: #64748b;
        }

        /* =========================
           SLIDER
        ========================= */

        .reviews-slider {
          width: 100%;
          overflow: hidden;
          position: relative;
        }

        .reviews-track {
          display: flex;
          width: max-content;
          gap: 24px;

          animation: reviews-scroll 35s linear infinite;

          will-change: transform;
        }

        .reviews-slider:hover .reviews-track {
          animation-play-state: paused;
        }

        @keyframes reviews-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 12px));
          }
        }

        /* =========================
           REVIEW CARD
        ========================= */

        .review-card {
          width: 390px;
          min-height: 230px;
          flex-shrink: 0;

          display: flex;
          flex-direction: column;

          box-sizing: border-box;

          padding: 28px;

          background-color: #ffffff;

          border: 1px solid #e2e8f0;
          border-radius: 16px;

          text-align: left;

          box-shadow:
            0 1px 2px rgba(15, 23, 42, 0.04);

          transition:
            box-shadow 0.2s ease,
            transform 0.2s ease;
        }

        .review-card:hover {
          transform: translateY(-2px);

          box-shadow:
            0 10px 25px rgba(15, 23, 42, 0.08);
        }

        /* =========================
           STARS
        ========================= */

        .review-stars {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 16px;
        }

        .review-star {
          width: 18px;
          height: 18px;
        }

        /* =========================
           QUOTE
        ========================= */

        .review-quote-icon {
          width: 26px;
          height: 26px;
          margin-bottom: 12px;
          color: #cbd5e1;
        }

        /* =========================
           REVIEW TEXT
        ========================= */

        .review-text {
          margin: 0 0 24px;

          flex: 1;

          font-size: 16px;
          line-height: 1.6;
          color: #334155;

          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* =========================
           AUTHOR
        ========================= */

        .review-author {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .review-avatar {
          width: 44px;
          height: 44px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 50%;

          background-color: #e0e7ff;
          color: #3730a3;

          font-size: 15px;
          font-weight: 700;
        }

        .review-author-info {
          min-width: 0;
        }

        .review-name {
          margin: 0;

          overflow: hidden;
          text-overflow: ellMobileis;
          white-space: nowrap;

          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
        }

        .review-location {
          margin-top: 3px;

          overflow: hidden;
          text-overflow: ellMobileis;
          white-space: nowrap;

          font-size: 14px;
          color: #94a3b8;
        }

        /* =========================
           RESPONSIVE
        ========================= */

        @media (max-width: 1024px) {
          .reviews-container {
            padding-left: 40px;
            padding-right: 40px;
          }

          .review-card {
            width: 350px;
          }

          .reviews-track {
            gap: 20px;
          }

          @keyframes reviews-scroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(calc(-50% - 10px));
            }
          }
        }

        @media (max-width: 768px) {
          .reviews-container {
            padding-top: 40px;
            padding-bottom: 40px;
            padding-left: 24px;
            padding-right: 24px;
          }

          .reviews-header {
            align-items: flex-start;
            flex-direction: column;
            margin-bottom: 28px;
          }

          .reviews-title {
            font-size: 27px;
          }

          .reviews-subtitle {
            font-size: 15px;
          }

          .reviews-view-all {
            padding: 10px 16px;
          }

          .review-card {
            width: 320px;
            min-height: 220px;
            padding: 24px;
          }

          .reviews-track {
            gap: 16px;
          }

          @keyframes reviews-scroll {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(calc(-50% - 8px));
            }
          }
        }

        @media (max-width: 480px) {
          .reviews-container {
            padding-left: 16px;
            padding-right: 16px;
          }

          .reviews-title {
            font-size: 23px;
          }

          .reviews-subtitle {
            font-size: 14px;
          }

          .reviews-view-all {
            width: 100%;
          }

          .review-card {
            width: 290px;
            min-height: 210px;
            padding: 20px;
          }

          .review-text {
            font-size: 15px;
          }

          .review-name {
            font-size: 15px;
          }

          .review-location {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reviews-track {
            animation: none;
          }
        }
      `}</style>

      <div className="reviews-container">

        {/* HEADER */}
        <div className="reviews-header">

          <div className="reviews-heading">
            <h2 className="reviews-title">
              Customer Reviews
            </h2>

            <p className="reviews-subtitle">
              What our customers say about us
            </p>
          </div>

          {/* VIEW ALL */}
          {!loading && reviews.length > 0 && (
            <button
              type="button"
              className="reviews-view-all"
              onClick={() => navigate("/reviews")}
            >
              View All Reviews
              <ArrowRight size={17} />
            </button>
          )}

        </div>

        {/* LOADING */}
        {loading && (
          <div className="reviews-loading">
            Loading reviews...
          </div>
        )}

        {/* EMPTY */}
        {!loading && reviews.length === 0 && (
          <div className="reviews-empty">
            No reviews yet.
          </div>
        )}

        {/* REVIEWS SLIDER */}
        {!loading && reviews.length > 0 && (
          <div className="reviews-slider">

            <div className="reviews-track">

              {/* FIRST SET */}
              {reviews.map((review, index) => (
                <ReviewCard
                  key={`first-${review.id || index}`}
                  review={review}
                />
              ))}

              {/* DUPLICATE SET FOR CONTINUOUS LOOP */}
              {reviews.map((review, index) => (
                <ReviewCard
                  key={`second-${review.id || index}`}
                  review={review}
                />
              ))}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}

/* =====================================================
   REVIEW CARD
===================================================== */

function ReviewCard({ review }) {
  const rating = Math.max(
    0,
    Math.min(5, Number(review?.rating || 0))
  );

  return (
    <div className="review-card">

      {/* STARS */}
      <div className="review-stars">
        {Array.from({ length: 5 }).map((_, index) => {
          const active = index < rating;

          return (
            <Star
              key={index}
              className="review-star"
              style={{
                color: active
                  ? "#f59e0b"
                  : "#cbd5e1",

                fill: active
                  ? "#f59e0b"
                  : "none",
              }}
            />
          );
        })}
      </div>

      {/* QUOTE */}
      <Quote className="review-quote-icon" />

      {/* COMMENT */}
      <p className="review-text">
        {review?.comment || "No review comment."}
      </p>

      {/* AUTHOR */}
      <div className="review-author">

        <div className="review-avatar">
          {initialsOf(review?.name || "Customer")}
        </div>

        <div className="review-author-info">

          <div className="review-name">
            {review?.name || "Customer"}
          </div>

          <div className="review-location">
            {review?.product_name || "Customer"}
          </div>

        </div>

      </div>

    </div>
  );
}