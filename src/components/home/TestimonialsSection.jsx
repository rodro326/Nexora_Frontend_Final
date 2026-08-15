import { Star, Quote } from "lucide-react";

const reviews = [
  {
    rating: 5,
    text: "Excellent quality IPS! The installation was professional and quick. My family never faces power issues anymore.",
    name: "Mohammed Hasan",
    location: "Dhaka",
  },
  {
    rating: 5,
    text: "Best solar panel I have ever bought. Already saving 4,000 BDT monthly on electricity bills. Highly recommended!",
    name: "Farida Khanam",
    location: "Chittagong",
  },
  {
    rating: 4,
    text: "The AI recommendation tool is brilliant. It perfectly calculated my power needs and suggested the right package.",
    name: "Arif Rahman",
    location: "Sylhet",
  },
];

function initialsOf(name) {
  return name
    .split(" ")
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}

export default function CustomerReviews() {
  return (
    <section className="reviews-section">
      {/* Raw CSS — replaces the old inline style={{}} attributes, with responsive breakpoints */}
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

        /* Tablets / small laptops */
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

        /* Tablets / large phones */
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

        /* Mobile phones */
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
        }
      `}</style>

      <div className="reviews-container">
        <h2 className="reviews-title">Customer Reviews</h2>
        <p className="reviews-subtitle">What our customers say about us</p>

        <div className="reviews-grid">
          {reviews.map(({ rating, text, name, location }) => (
            <div key={name} className="review-card">
              <div className="review-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="review-star"
                    style={{
                      color: i < rating ? "#f59e0b" : "#cbd5e1",
                      fill: i < rating ? "#f59e0b" : "none",
                    }}
                  />
                ))}
              </div>

              <Quote className="review-quote-icon" />

              <p className="review-text">{text}</p>

              <div className="review-author">
                <div className="review-avatar">{initialsOf(name)}</div>
                <div>
                  <div className="review-name">{name}</div>
                  <div className="review-location">{location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}