import { Search } from "lucide-react";

const popularTags = [
  "IPS 800VA",
  "Solar 200W",
  "Battery 150Ah",
  "Hybrid Inverter",
  "Luminous",
];

export default function SearchSection() {
  return (
    <section
      style={{
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        width: "100%",
      }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingTop: "40px",
          paddingBottom: "40px",
          paddingLeft: "64px",
          paddingRight: "64px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div style={{ position: "relative", flex: "1 1 400px" }}>
            <Search
              style={{
                position: "absolute",
                left: "18px",
                top: "50%",
                transform: "translateY(-50%)",
                width: "20px",
                height: "20px",
                color: "#94a3b8",
                pointerEvents: "none",
              }}
            />
            <input
              type="text"
              placeholder="Search products, brands, categories..."
              style={{
                width: "100%",
                boxSizing: "border-box",
                borderRadius: "9999px",
                border: "1px solid #e2e8f0",
                backgroundColor: "#ffffff",
                padding: "16px 20px 16px 48px",
                fontSize: "16px",
                color: "#334155",
                outline: "none",
              }}
            />
          </div>

          <button
            style={{
              borderRadius: "9999px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "16px",
              padding: "16px 32px",
              border: "none",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            Search Products
          </button>
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span style={{ fontSize: "14px", color: "#64748b" }}>Popular:</span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              style={{
                borderRadius: "9999px",
                border: "1px solid #dbeafe",
                backgroundColor: "#eff6ff",
                color: "#2563eb",
                fontSize: "14px",
                fontWeight: 500,
                padding: "8px 18px",
                cursor: "pointer",
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}