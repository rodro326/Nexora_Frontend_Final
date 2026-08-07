import { Sparkles, CheckCircle2 } from "lucide-react";

const checklist = [
  "Personalized power calculation",
  "Budget-optimized packages",
  "Instant AI analysis in seconds",
];

const recommendations = [
  { label: "Recommended IPS", value: "Rahimafrooz 1200VA" },
  { label: "Battery", value: "200Ah Tall Tubular" },
  { label: "Solar (Optional)", value: "400W Panel" },
];

export default function AiRecommendationBanner() {
  return (
    <section style={{ backgroundColor: "#f8fafc", width: "100%" }}>
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "48px",
          paddingBottom: "48px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            background: "linear-gradient(120deg, #3b5bfd, #4338ca)",
            borderRadius: "24px",
            padding: "48px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "48px",
            boxSizing: "border-box",
          }}
        >
          {/* Left column */}
          <div style={{ flex: "1 1 420px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "rgba(255,255,255,0.15)",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 500,
                padding: "8px 16px",
                borderRadius: "9999px",
                marginBottom: "24px",
              }}
            >
              <Sparkles style={{ width: "16px", height: "16px", color: "#fbbf24" }} />
              AI-Powered Feature
            </span>

            <h2
              style={{
                fontSize: "36px",
                fontWeight: 700,
                color: "#ffffff",
                margin: "0 0 20px",
                lineHeight: 1.2,
              }}
            >
              Not Sure What to Buy?
            </h2>

            <p
              style={{
                fontSize: "17px",
                color: "rgba(255,255,255,0.85)",
                lineHeight: 1.6,
                maxWidth: "560px",
                margin: "0 0 24px",
              }}
            >
              Our AI analyzes your home's power needs, budget, and usage
              patterns to recommend the perfect IPS, battery, and solar
              solution.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "32px" }}>
              {checklist.map((item) => (
                <div
                  key={item}
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <CheckCircle2
                    style={{ width: "20px", height: "20px", color: "#34d399", flexShrink: 0 }}
                  />
                  <span style={{ fontSize: "16px", color: "#ffffff" }}>{item}</span>
                </div>
              ))}
            </div>

            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: "#ffffff",
                color: "#2563eb",
                fontWeight: 700,
                fontSize: "16px",
                border: "none",
                borderRadius: "12px",
                padding: "16px 28px",
                cursor: "pointer",
              }}
            >
              <Sparkles style={{ width: "18px", height: "18px" }} />
              Try AI Recommendation
            </button>
          </div>

          {/* Right column — glass card */}
          <div style={{ flex: "1 1 340px", display: "flex", justifyContent: "flex-end" }}>
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "18px",
                padding: "28px",
                width: "100%",
                maxWidth: "420px",
                boxSizing: "border-box",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "24px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    backgroundColor: "rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Sparkles style={{ width: "20px", height: "20px", color: "#ffffff" }} />
                </div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#ffffff" }}>
                    AI Analysis Complete
                  </div>
                  <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
                    Optimal solution found
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "20px" }}>
                {recommendations.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "12px",
                      paddingBottom: "16px",
                      borderBottom: "1px solid rgba(255,255,255,0.15)",
                    }}
                  >
                    <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
                      {row.label}
                    </span>
                    <span style={{ fontSize: "15px", fontWeight: 600, color: "#ffffff", textAlign: "right" }}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "rgba(255,255,255,0.12)",
                  borderRadius: "14px",
                  padding: "16px 20px",
                }}
              >
                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)", marginBottom: "6px" }}>
                  Estimated Monthly Savings
                </div>
                <div style={{ fontSize: "26px", fontWeight: 700, color: "#4ade80" }}>
                  &#2547;3,200
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}