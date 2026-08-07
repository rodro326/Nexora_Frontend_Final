import { Mail } from "lucide-react";

export default function NewsletterSection() {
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
            backgroundColor: "#0f172a",
            borderRadius: "24px",
            padding: "56px 40px",
            textAlign: "center",
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Mail style={{ width: "32px", height: "32px", color: "#60a5fa" }} />
          </div>

          <h2
            style={{
              fontSize: "30px",
              fontWeight: 700,
              color: "#ffffff",
              margin: "0 0 16px",
            }}
          >
            Stay Updated
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "#94a3b8",
              lineHeight: 1.6,
              maxWidth: "520px",
              margin: "0 auto 32px",
            }}
          >
            Get the latest deals, product updates, and energy-saving tips
            delivered to your inbox.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              style={{
                width: "320px",
                maxWidth: "100%",
                boxSizing: "border-box",
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "10px",
                padding: "16px 20px",
                fontSize: "16px",
                color: "#e2e8f0",
                outline: "none",
              }}
            />
            <button
              style={{
                backgroundColor: "#2563eb",
                color: "#ffffff",
                fontWeight: 700,
                fontSize: "16px",
                border: "none",
                borderRadius: "10px",
                padding: "16px 32px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}