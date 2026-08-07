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
    <section style={{ backgroundColor: "#f8fafc", width: "100%" }}>
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "56px",
          paddingBottom: "56px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            fontWeight: 700,
            color: "#0f172a",
            margin: "0 0 12px",
          }}
        >
          Customer Reviews
        </h2>
        <p
          style={{
            fontSize: "17px",
            color: "#64748b",
            margin: "0 0 40px",
          }}
        >
          What our customers say about us
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
            textAlign: "left",
          }}
        >
          {reviews.map(({ rating, text, name, location }) => (
            <div
              key={name}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "28px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", gap: "4px", marginBottom: "16px" }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    style={{
                      width: "18px",
                      height: "18px",
                      color: i < rating ? "#f59e0b" : "#cbd5e1",
                      fill: i < rating ? "#f59e0b" : "none",
                    }}
                  />
                ))}
              </div>

              <Quote
                style={{ width: "26px", height: "26px", color: "#cbd5e1", marginBottom: "12px" }}
              />

              <p
                style={{
                  fontSize: "16px",
                  color: "#334155",
                  lineHeight: 1.6,
                  margin: "0 0 24px",
                  flex: 1,
                }}
              >
                {text}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    backgroundColor: "#e0e7ff",
                    color: "#3730a3",
                    fontWeight: 700,
                    fontSize: "15px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {initialsOf(name)}
                </div>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#0f172a" }}>
                    {name}
                  </div>
                  <div style={{ fontSize: "14px", color: "#94a3b8" }}>{location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}