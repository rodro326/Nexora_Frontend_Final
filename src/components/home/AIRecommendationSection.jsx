import { Sparkles, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const checklist = [
  "Personalized power calculation",
  "Budget-optimized packages",
  "Instant AI analysis in seconds",
];

const recommendations = [
  { label: "Recommended Mobile", value: "Rahimafrooz 1200VA" },
  { label: "Battery", value: "200Ah Tall Tubular" },
  { label: "Solar (Optional)", value: "400W Panel" },
];

export default function AiRecommendationBanner() {
  const navigate = useNavigate();

  return (
    <section className="ai-section">
      <style>{`
        .ai-section {
          background-color: #f8fafc;
          width: 100%;
        }

        .ai-inner {
          max-width: 1440px;
          margin: 0 auto;
          padding: 48px 64px;
          box-sizing: border-box;
        }

        .ai-card {
          background: linear-gradient(120deg, #3b5bfd, #4338ca);
          border-radius: 24px;
          padding: 48px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 48px;
          box-sizing: border-box;
        }

        .ai-left {
          flex: 1 1 420px;
        }

        .ai-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background-color: rgba(255, 255, 255, 0.15);
          color: #ffffff;
          font-size: 14px;
          font-weight: 500;
          padding: 8px 16px;
          border-radius: 9999px;
          margin-bottom: 24px;
        }

        .ai-badge-icon {
          width: 16px;
          height: 16px;
          color: #fbbf24;
          flex-shrink: 0;
        }

        .ai-title {
          font-size: 36px;
          font-weight: 700;
          color: #ffffff;
          margin: 0 0 20px;
          line-height: 1.2;
        }

        .ai-desc {
          font-size: 17px;
          color: rgba(255, 255, 255, 0.85);
          line-height: 1.6;
          max-width: 560px;
          margin: 0 0 24px;
        }

        .ai-checklist {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
        }

        .ai-checklist-item {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ai-checklist-icon {
          width: 20px;
          height: 20px;
          color: #34d399;
          flex-shrink: 0;
        }

        .ai-checklist-text {
          font-size: 16px;
          color: #ffffff;
        }

        .ai-cta {
          display: flex;
          align-items: center;
          gap: 10px;
          background-color: #ffffff;
          color: #2563eb;
          font-weight: 700;
          font-size: 16px;
          border: none;
          border-radius: 12px;
          padding: 16px 28px;
          cursor: pointer;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .ai-cta:hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
        }

        .ai-cta-icon {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .ai-right {
          flex: 1 1 340px;
          display: flex;
          justify-content: flex-end;
        }

        .ai-glass {
          background-color: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 18px;
          padding: 28px;
          width: 100%;
          max-width: 420px;
          box-sizing: border-box;
        }

        .ai-glass-head {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 24px;
        }

        .ai-glass-icon-wrap {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background-color: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ai-glass-icon {
          width: 20px;
          height: 20px;
          color: #ffffff;
        }

        .ai-glass-title {
          font-size: 16px;
          font-weight: 700;
          color: #ffffff;
        }

        .ai-glass-sub {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
        }

        .ai-rows {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 20px;
        }

        .ai-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 12px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.15);
        }

        .ai-row-label {
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
        }

        .ai-row-value {
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          text-align: right;
        }

        .ai-savings {
          background-color: rgba(255, 255, 255, 0.12);
          border-radius: 14px;
          padding: 16px 20px;
        }

        .ai-savings-label {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.75);
          margin-bottom: 6px;
        }

        .ai-savings-value {
          font-size: 26px;
          font-weight: 700;
          color: #4ade80;
        }

        @media (max-width: 1024px) {
          .ai-inner {
            padding: 40px 32px;
          }

          .ai-card {
            padding: 36px;
            gap: 36px;
          }

          .ai-title {
            font-size: 32px;
          }
        }

        @media (max-width: 768px) {
          .ai-inner {
            padding: 32px 20px;
          }

          .ai-card {
            padding: 28px;
            gap: 28px;
            border-radius: 20px;
          }

          .ai-title {
            font-size: 28px;
          }

          .ai-desc {
            font-size: 16px;
          }

          .ai-right {
            justify-content: flex-start;
          }
        }

        @media (max-width: 640px) {
          .ai-inner {
            padding: 24px 12px;
          }

          .ai-card {
            padding: 20px;
            gap: 24px;
          }

          .ai-badge {
            font-size: 13px;
            padding: 6px 12px;
            margin-bottom: 18px;
          }

          .ai-title {
            font-size: 24px;
            margin-bottom: 14px;
          }

          .ai-desc {
            font-size: 15px;
            margin-bottom: 18px;
          }

          .ai-checklist {
            margin-bottom: 22px;
          }

          .ai-checklist-text {
            font-size: 14px;
          }

          .ai-cta {
            width: 100%;
            justify-content: center;
            font-size: 15px;
            padding: 14px 20px;
          }

          .ai-glass {
            padding: 20px;
          }

          .ai-savings-value {
            font-size: 22px;
          }
        }
      `}</style>

      {/* <div className="ai-inner">
        <div className="ai-card">
          <div className="ai-left">
            <span className="ai-badge">
              <Sparkles className="ai-badge-icon" />
              AI-Powered Feature
            </span>

            <h2 className="ai-title">Not Sure What to Buy?</h2>

            <p className="ai-desc">
              Our AI analyzes your home's power needs, budget, and usage
              patterns to recommend the perfect Mobile, battery, and solar
              solution.
            </p>

            <div className="ai-checklist">
              {checklist.map((item) => (
                <div key={item} className="ai-checklist-item">
                  <CheckCircle2 className="ai-checklist-icon" />
                  <span className="ai-checklist-text">{item}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate("/ai-recommendation")}
              className="ai-cta"
            >
              <Sparkles className="ai-cta-icon" />
              Try AI Recommendation
            </button>
          </div>

          <div className="ai-right">
            <div className="ai-glass">
              <div className="ai-glass-head">
                <div className="ai-glass-icon-wrap">
                  <Sparkles className="ai-glass-icon" />
                </div>

                <div>
                  <div className="ai-glass-title">
                    AI Analysis Complete
                  </div>

                  <div className="ai-glass-sub">
                    Optimal solution found
                  </div>
                </div>
              </div>

              <div className="ai-rows">
                {recommendations.map((row) => (
                  <div key={row.label} className="ai-row">
                    <span className="ai-row-label">{row.label}</span>
                    <span className="ai-row-value">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="ai-savings">
                <div className="ai-savings-label">
                  Estimated Monthly Savings
                </div>

                <div className="ai-savings-value">
                  &#2547;3,200
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}