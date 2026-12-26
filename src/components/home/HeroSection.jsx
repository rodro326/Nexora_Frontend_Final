
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    title: "MacBook Pro M3 Max",
    subtitle: "Unprecedented Power.",
    description:
      "Experience next-level performance with premium technology and powerful productivity.",
    label: "EXCLUSIVE TECHNOLOGY",
    button: "Explore Deal",
    path: "/shop",
  },
  {
    title: "Premium Smartphones",
    subtitle: "Upgrade Your World.",
    description:
      "Discover the latest smartphones with exceptional performance and innovative features.",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=90&w=2000&auto=format&fit=crop",
    label: "LATEST COLLECTION",
    button: "Shop Smartphones",
    path: "/shop",
  },
  {
    title: "Premium Headphones",
    subtitle: "Feel Every Moment.",
    description:
      "Experience immersive sound with premium audio products from trusted vendors.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=90&w=2000&auto=format&fit=crop",
    label: "FEATURED COLLECTION",
    button: "Explore Collection",
    path: "/shop",
  },
];

export default function HeroSection() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = slides[activeSlide];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  return (
    <section
      className="w-full bg-white"
      style={{ padding: "12px" }}
    >
      <div className="mx-auto w-full max-w-[1900px]">

        {/* HERO SLIDER */}
        <div className="group relative isolate min-h-[440px] overflow-hidden rounded-2xl bg-[#100525] shadow-sm sm:min-h-[500px] lg:min-h-[580px] xl:min-h-[675px]">

          {/* BACKGROUND IMAGE */}
          <img
            key={currentSlide.image}
            src={currentSlide.image}
            alt={currentSlide.title}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />

          {/* IMAGE OVERLAY */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100525]/95 via-[#160638]/80 to-transparent" />

          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#100525]/50 via-transparent to-transparent" />

          {/* CONTENT */}
          <div
            className="relative z-10 flex min-h-[440px] items-center py-20 sm:min-h-[500px] lg:min-h-[580px] xl:min-h-[675px]"
            style={{
              paddingLeft: "clamp(58px, 7.5vw, 140px)",
              paddingRight: "clamp(58px, 7.5vw, 140px)",
            }}
          >
            <div className="w-full max-w-[850px]">

              {/* BADGE */}
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-400/10 px-4 py-2 backdrop-blur-md">
                <Sparkles
                  size={17}
                  className="shrink-0 text-emerald-400"
                />

                <span className="text-xs font-extrabold tracking-wider text-emerald-300 sm:text-sm">
                  {currentSlide.label}
                </span>
              </div>

              {/* HEADING */}
              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl xl:text-[78px]">

                {currentSlide.title}

                <span className="mt-3 block text-emerald-400">
                  {currentSlide.subtitle}
                </span>
              </h1>

              {/* DESCRIPTION */}
              <p className="mt-7 max-w-[620px] text-sm font-medium leading-7 text-slate-200 sm:text-base sm:leading-8 lg:text-lg">
                {currentSlide.description}
              </p>

              {/* CTA BUTTON */}
              <button
                type="button"
                onClick={() => navigate(currentSlide.path)}
                className="mt-9 inline-flex items-center gap-4 rounded-xl bg-emerald-500 px-7 py-4 text-sm font-extrabold text-white shadow-[0_8px_30px_rgba(16,185,129,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-[0_12px_35px_rgba(16,185,129,0.4)] active:scale-95 sm:text-base"
              >
                {currentSlide.button}

                <ArrowRight
                  size={22}
                  strokeWidth={2.5}
                />
              </button>

            </div>
          </div>

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-emerald-500 hover:text-white sm:left-5 sm:h-12 sm:w-12 lg:left-7 lg:h-14 lg:w-14"
          >
            <ArrowLeft size={22} />
          </button>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-800 shadow-lg transition-all duration-300 hover:scale-110 hover:bg-emerald-500 hover:text-white sm:right-5 sm:h-12 sm:w-12 lg:right-7 lg:h-14 lg:w-14"
          >
            <ArrowRight size={22} />
          </button>

          {/* PAGINATION */}
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-black/20 px-3 py-2 backdrop-blur-sm">

            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={
                  activeSlide === index ? "true" : undefined
                }
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeSlide === index
                    ? "w-10 bg-emerald-400"
                    : "w-2.5 bg-white/80 hover:bg-white"
                }`}
              />
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}
