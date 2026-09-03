import {
  Sparkles,
  Zap,
  BatteryCharging,
  Sun,
  Home,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const cards = [
  {
    label: "IPS Systems",
    icon: Zap,
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    from: "from-blue-600/70",
    to: "to-blue-900/70",
  },
  {
    label: "Batteries",
    icon: BatteryCharging,
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?q=80&w=800&auto=format&fit=crop",
    from: "from-emerald-600/70",
    to: "to-emerald-900/70",
  },
  {
    label: "Solar Panels",
    icon: Sun,
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=800&auto=format&fit=crop",
    from: "from-amber-600/70",
    to: "to-amber-900/70",
  },
  {
    label: "Home Solutions",
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    from: "from-violet-600/70",
    to: "to-violet-900/70",
  },
];

const stats = [
  { value: "10,000+", label: "Happy Customers" },
  { value: "14+", label: "Years Experience" },
  { value: "5,000+", label: "Installations" },
];

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 min-h-[88vh] place-content-center">
      {/* Decorative radial gradients */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full bg-blue-500/20 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[32rem] w-[32rem] rounded-full bg-emerald-500/20 blur-3xl" />

      <div
        className="relative mx-auto max-w-[1440px] py-20 lg:py-28"
        style={{
          paddingLeft: "64px",
          paddingRight: "64px",
        }}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* =====================================================
              LEFT COLUMN
          ===================================================== */}

          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-blue-200">
              <Sparkles className="h-4 w-4" />

              AI-Powered Energy Solutions
            </span>

            <h1 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Reliable IPS &{" "}
              <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Solar Solutions
              </span>{" "}
              For Homes & Businesses
            </h1>

            <p
              className="max-w-lg text-slate-300"
              style={{
                marginBottom: "40px",
                fontSize: "18px",
                lineHeight: 1.6,
              }}
            >
              Bangladesh&apos;s most trusted provider of IPS, battery, and
              solar systems. Official warranty, professional installation,
              AI-powered recommendations.
            </p>

            {/* =====================================================
                BUTTONS
            ===================================================== */}

            <div
              className="flex flex-wrap items-center"
              style={{
                gap: "16px",
                marginBottom: "40px",
              }}
            >
              {/* SHOP NOW */}

              <button
                type="button"
                onClick={() => navigate("/shop")}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 font-semibold text-white transition-colors hover:bg-blue-500 cursor-pointer"
                style={{
                  padding: "16px 32px",
                  fontSize: "16px",
                }}
              >
                Shop Now

                <ArrowRight className="h-5 w-5" />
              </button>

              {/* AI RECOMMENDATION */}

              <button
                type="button"
                onClick={() => navigate("/ai-recommendation")}
                className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                style={{
                  padding: "16px 32px",
                  fontSize: "16px",
                }}
              >
                <Sparkles className="h-5 w-5 text-amber-400" />

                Try AI Recommendation
              </button>
            </div>

            {/* =====================================================
                STATS
            ===================================================== */}

            <div
              className="grid grid-cols-3 border-t border-white/10"
              style={{
                gap: "24px",
                paddingTop: "32px",
              }}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-xl font-bold text-white sm:text-2xl lg:text-3xl">
                    {stat.value}
                  </p>

                  <p className="text-xs text-slate-400 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* =====================================================
              RIGHT COLUMN — ILLUSTRATION
          ===================================================== */}

          <div
            className="mt-10 lg:mt-0"
            style={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <div
              className="grid grid-cols-2"
              style={{
                maxWidth: "384px",
                width: "100%",
                gap: "16px",
                marginRight: "0px",
              }}
            >
              {cards.map(
                ({
                  label,
                  icon: Icon,
                  image,
                  from,
                  to,
                }) => (
                  <div
                    key={label}
                    className="group relative aspect-square overflow-hidden rounded-2xl"
                  >
                    <img
                      src={image}
                      alt={label}
                      className="h-full w-full object-cover"
                    />

                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${from} ${to}`}
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
                      <Icon className="h-7 w-7" />

                      <span className="text-sm font-semibold">
                        {label}
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}