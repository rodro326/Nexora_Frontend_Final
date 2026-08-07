import { Shield, CheckCircle2, Truck, Wrench, CreditCard } from "lucide-react";

const features = [
  {
    title: "100% Genuine",
    subtitle: "Official products only",
    icon: Shield,
    iconBg: "#eaf0ff",
    iconColor: "#2563eb",
  },
  {
    title: "Official Warranty",
    subtitle: "Manufacturer backed",
    icon: CheckCircle2,
    iconBg: "#e7f9ef",
    iconColor: "#16a34a",
  },
  {
    title: "Fast Delivery",
    subtitle: "Same day in Dhaka",
    icon: Truck,
    iconBg: "#fff6e0",
    iconColor: "#d97706",
  },
  {
    title: "Pro Installation",
    subtitle: "Certified engineers",
    icon: Wrench,
    iconBg: "#f3ebff",
    iconColor: "#7c3aed",
  },
  {
    title: "Secure Payment",
    subtitle: "SSL secured checkout",
    icon: CreditCard,
    iconBg: "#e6fbfa",
    iconColor: "#0891b2",
  },
];

export default function WhyChooseUs() {
  return (
    <section style={{ backgroundColor: "#ffffff", width: "100%" }}>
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
          Why Choose Molla IPS & Solar?
        </h2>
        <p
          style={{
            fontSize: "17px",
            color: "#64748b",
            margin: "0 0 48px",
          }}
        >
          Trusted by thousands of homes and businesses across Bangladesh
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: "24px",
          }}
        >
          {features.map(({ title, subtitle, icon: Icon, iconBg, iconColor }) => (
            <div key={title} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "18px",
                  backgroundColor: iconBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                }}
              >
                <Icon style={{ width: "32px", height: "32px", color: iconColor }} />
              </div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>
                {title}
              </div>
              <div style={{ fontSize: "14px", color: "#64748b", marginTop: "6px" }}>
                {subtitle}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}