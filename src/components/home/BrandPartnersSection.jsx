const brands = ["Walton", "Rahimafrooz", "Huawei", "Luminous", "Vision", "Microtek"];

export default function BrandPartners() {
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
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#334155",
            margin: "0 0 32px",
          }}
        >
          Official Brand Partners
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {brands.map((brand) => (
            <div
              key={brand}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "14px",
                padding: "16px 24px",
                boxSizing: "border-box",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  backgroundColor: "#eef2ff",
                  color: "#334155",
                  fontWeight: 700,
                  fontSize: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {brand.charAt(0)}
              </div>
              <span style={{ fontSize: "16px", fontWeight: 600, color: "#1e293b" }}>
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}