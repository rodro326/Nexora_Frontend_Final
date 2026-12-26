
import {
  FiArrowUpRight,
  FiShoppingBag,
  FiTruck,
  FiShield,
  FiHeadphones,
  FiArrowRight,
  FiZap,
  FiStar,
  FiHeart,
  FiCheckCircle,
  FiPhone,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const products = [
  {
    name: "Smart Technology",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700&auto=format&fit=crop",
    className: "about-product-one",
  },
  {
    name: "Everyday Essentials",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&auto=format&fit=crop",
    className: "about-product-two",
  },
  {
    name: "Next Generation",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&auto=format&fit=crop",
    className: "about-product-three",
  },
];

const features = [
  {
    icon: <FiShield />,
    number: "01",
    title: "Quality First",
    description:
      "We focus on bringing quality products that deliver reliable performance and real value.",
  },
  {
    icon: <FiTruck />,
    number: "02",
    title: "Easy Delivery",
    description:
      "Enjoy a convenient shopping experience with delivery options designed around your needs.",
  },
  {
    icon: <FiHeadphones />,
    number: "03",
    title: "Customer Support",
    description:
      "Our team is here to help you make confident decisions before and after your purchase.",
  },
  {
    icon: <FiHeart />,
    number: "04",
    title: "Customer Focused",
    description:
      "Your experience matters. We aim to make every step of shopping simple and enjoyable.",
  },
];

export default function About() {
  const navigate = useNavigate();

  const handleShop = () => navigate("/shop");
  const handleAI = () => navigate("/ai-recommendation");

  const handleContact = () => {
    window.location.href = "tel:01621107571";
  };

  return (
    <main className="nx-about">
      <style>{`
        .nx-about {
          --nx-dark: #11130f;
          --nx-green: #c8f169;
          --nx-muted: #85877e;
          --nx-light: #f5f6f0;
          width: 100%;
          overflow: hidden;
          background: var(--nx-light);
          color: var(--nx-dark);
          font-family: Arial, Helvetica, sans-serif;
        }

        .nx-about *,
        .nx-about *::before,
        .nx-about *::after {
          box-sizing: border-box;
        }

        .nx-wrap {
          width: min(1240px, calc(100% - 48px));
          margin: 0 auto;
        }

        .nx-label {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .nx-label::before {
          content: "";
          width: 22px;
          height: 2px;
          background: currentColor;
        }

        /* HERO */

        .nx-hero {
          position: relative;
          min-height: 690px;
          display: flex;
          align-items: center;
          background: var(--nx-dark);
          color: white;
          padding: 85px 0 100px;
        }

        .nx-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr .95fr;
          align-items: center;
          gap: 50px;
        }

        .nx-hero-copy {
          position: relative;
          z-index: 2;
        }

        .nx-hero .nx-label {
          color: var(--nx-green);
          margin-bottom: 30px;
        }

        .nx-hero h1 {
          max-width: 720px;
          margin: 0;
          font-size: clamp(55px, 7vw, 94px);
          line-height: .99;
          letter-spacing: -6px;
          font-weight: 900;
        }

        .nx-hero h1 span {
          color: var(--nx-green);
          display: block;
        }

        .nx-hero-copy > p {
          max-width: 460px;
          margin: 28px 0 32px;
          color: #a7a99f;
          font-size: 16px;
          line-height: 1.9;
        }

        .nx-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
        }

        .nx-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          min-height: 54px;
          padding: 0 23px;
          border: 1px solid transparent;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          transition: .25s ease;
        }

        .nx-btn-primary {
          background: var(--nx-green);
          color: var(--nx-dark);
        }

        .nx-btn-primary:hover {
          background: white;
          transform: translateY(-3px);
        }

        .nx-btn-outline {
          background: transparent;
          color: white;
          border-color: #45483e;
        }

        .nx-btn-outline:hover {
          border-color: var(--nx-green);
          color: var(--nx-green);
        }

        .nx-hero-visual {
          position: relative;
          min-height: 490px;
        }

        .nx-hero-image-main {
          position: absolute;
          width: 72%;
          height: 410px;
          right: 0;
          top: 25px;
          object-fit: cover;
          border-radius: 3px;
        }

        .nx-hero-image-small {
          position: absolute;
          width: 43%;
          height: 210px;
          object-fit: cover;
          left: 0;
          bottom: 0;
          border: 8px solid var(--nx-dark);
          z-index: 2;
        }

        .nx-hero-sticker {
          position: absolute;
          right: 0;
          bottom: 12px;
          width: 125px;
          height: 125px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: var(--nx-green);
          color: var(--nx-dark);
          text-align: center;
          font-size: 12px;
          font-weight: 900;
          line-height: 1.5;
          transform: rotate(10deg);
        }

        .nx-hero-sticker svg {
          font-size: 25px;
          margin-bottom: 3px;
        }

        .nx-hero-bottom {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          border-top: 1px solid #30332b;
          padding: 19px 0;
        }

        .nx-hero-bottom-inner {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          color: #a4a69d;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        /* INTRO */

        .nx-intro {
          padding: 120px 0;
        }

        .nx-intro-grid {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 80px;
          align-items: start;
        }

        .nx-intro h2 {
          margin: 24px 0 0;
          font-size: clamp(38px, 5vw, 62px);
          line-height: 1.08;
          letter-spacing: -3px;
        }

        .nx-intro h2 span {
          color: #8aa83d;
        }

        .nx-intro-content {
          padding-top: 35px;
        }

        .nx-intro-content p {
          color: #66695f;
          font-size: 16px;
          line-height: 2;
          margin: 0 0 20px;
        }

        .nx-intro-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-top: 15px;
          padding: 0 0 8px;
          border: 0;
          border-bottom: 1px solid var(--nx-dark);
          background: transparent;
          color: var(--nx-dark);
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
        }

        .nx-intro-link:hover {
          color: #75952e;
        }

        /* PRODUCT STRIP */

        .nx-showcase {
          padding: 0 0 120px;
        }

        .nx-showcase-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-bottom: 35px;
        }

        .nx-showcase-heading h2 {
          margin: 15px 0 0;
          font-size: clamp(35px, 4vw, 52px);
          letter-spacing: -2px;
        }

        .nx-showcase-heading p {
          max-width: 330px;
          margin: 0;
          color: var(--nx-muted);
          line-height: 1.7;
          font-size: 14px;
        }

        .nx-product-grid {
          display: grid;
          grid-template-columns: 1.2fr .9fr .9fr;
          gap: 17px;
        }

        .nx-product-card {
          position: relative;
          height: 380px;
          overflow: hidden;
          background: #e6e8df;
        }

        .nx-product-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .6s ease;
        }

        .nx-product-card:hover img {
          transform: scale(1.07);
        }

        .nx-product-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 50px 20px 20px;
          color: white;
          background: linear-gradient(transparent, rgba(0,0,0,.75));
        }

        .nx-product-caption span {
          font-size: 10px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .nx-product-caption h3 {
          margin: 7px 0 0;
          font-size: 21px;
        }

        /* DARK STATEMENT */

        .nx-statement {
          background: var(--nx-green);
          padding: 90px 0;
        }

        .nx-statement-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 35px;
        }

        .nx-statement h2 {
          max-width: 800px;
          margin: 0;
          font-size: clamp(38px, 5vw, 66px);
          line-height: 1.08;
          letter-spacing: -3px;
        }

        .nx-statement-icon {
          flex-shrink: 0;
          width: 90px;
          height: 90px;
          display: grid;
          place-items: center;
          border: 1px solid rgba(17,19,15,.3);
          border-radius: 50%;
          font-size: 38px;
        }

        /* FEATURES */

        .nx-features {
          padding: 120px 0;
        }

        .nx-features-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 30px;
          margin-bottom: 55px;
        }

        .nx-features-heading h2 {
          margin: 18px 0 0;
          max-width: 600px;
          font-size: clamp(40px, 5vw, 62px);
          line-height: 1.05;
          letter-spacing: -3px;
        }

        .nx-features-heading p {
          max-width: 350px;
          color: var(--nx-muted);
          font-size: 14px;
          line-height: 1.8;
        }

        .nx-feature-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          border-top: 1px solid #d9dbd1;
          border-bottom: 1px solid #d9dbd1;
        }

        .nx-feature-card {
          padding: 30px 22px 35px;
          border-right: 1px solid #d9dbd1;
          transition: .25s ease;
        }

        .nx-feature-card:first-child {
          padding-left: 0;
        }

        .nx-feature-card:last-child {
          border-right: 0;
        }

        .nx-feature-card:hover {
          background: #ebeee2;
        }

        .nx-feature-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 48px;
          color: #85877e;
          font-size: 12px;
        }

        .nx-feature-icon {
          color: #799b35;
          font-size: 27px;
        }

        .nx-feature-card h3 {
          margin: 0 0 13px;
          font-size: 20px;
          letter-spacing: -.5px;
        }

        .nx-feature-card p {
          margin: 0;
          color: #77796f;
          font-size: 13px;
          line-height: 1.8;
        }

        /* CTA */

        .nx-final-cta {
          padding: 0 0 100px;
        }

        .nx-cta-box {
          position: relative;
          overflow: hidden;
          padding: 75px;
          background: var(--nx-dark);
          color: white;
        }

        .nx-cta-box::after {
          content: "N";
          position: absolute;
          right: 20px;
          bottom: -160px;
          color: rgba(255,255,255,.035);
          font-size: 420px;
          font-weight: 900;
          line-height: 1;
          pointer-events: none;
        }

        .nx-cta-content {
          position: relative;
          z-index: 1;
          max-width: 700px;
        }

        .nx-cta-content .nx-label {
          color: var(--nx-green);
        }

        .nx-cta-content h2 {
          margin: 25px 0 18px;
          font-size: clamp(40px, 5vw, 68px);
          line-height: 1.05;
          letter-spacing: -3px;
        }

        .nx-cta-content h2 span {
          color: var(--nx-green);
        }

        .nx-cta-content p {
          max-width: 500px;
          margin: 0 0 30px;
          color: #a5a79e;
          font-size: 15px;
          line-height: 1.8;
        }

        .nx-cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        /* RESPONSIVE */

        @media (max-width: 950px) {
          .nx-hero {
            min-height: auto;
            padding: 75px 0 100px;
          }

          .nx-hero-grid {
            grid-template-columns: 1fr 1fr;
            gap: 25px;
          }

          .nx-hero h1 {
            font-size: clamp(48px, 7vw, 70px);
            letter-spacing: -3px;
          }

          .nx-hero-visual {
            min-height: 390px;
          }

          .nx-hero-image-main {
            height: 330px;
          }

          .nx-intro-grid {
            gap: 40px;
          }

          .nx-feature-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .nx-feature-card:nth-child(2) {
            border-right: 0;
          }

          .nx-feature-card:nth-child(3),
          .nx-feature-card:nth-child(4) {
            border-top: 1px solid #d9dbd1;
          }

          .nx-feature-card:nth-child(3) {
            padding-left: 0;
          }
        }

        @media (max-width: 640px) {
          .nx-wrap {
            width: calc(100% - 32px);
          }

          .nx-hero {
            padding: 65px 0 90px;
          }

          .nx-hero-grid {
            grid-template-columns: 1fr;
          }

          .nx-hero h1 {
            font-size: 56px;
          }

          .nx-hero-copy > p {
            font-size: 14px;
          }

          .nx-hero-actions {
            flex-direction: column;
          }

          .nx-btn {
            width: 100%;
          }

          .nx-hero-visual {
            min-height: 340px;
            margin-top: 15px;
          }

          .nx-hero-image-main {
            width: 78%;
            height: 290px;
          }

          .nx-hero-image-small {
            height: 155px;
            width: 45%;
          }

          .nx-hero-sticker {
            width: 95px;
            height: 95px;
            font-size: 10px;
          }

          .nx-hero-bottom-inner {
            font-size: 9px;
            letter-spacing: .7px;
          }

          .nx-intro,
          .nx-features {
            padding: 75px 0;
          }

          .nx-intro-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .nx-intro-content {
            padding-top: 5px;
          }

          .nx-intro h2,
          .nx-features-heading h2 {
            font-size: 43px;
          }

          .nx-showcase {
            padding-bottom: 75px;
          }

          .nx-showcase-heading,
          .nx-features-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .nx-product-grid {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .nx-product-card {
            height: 230px;
          }

          .nx-product-card:first-child {
            grid-column: 1 / -1;
            height: 280px;
          }

          .nx-product-caption {
            padding: 35px 12px 13px;
          }

          .nx-product-caption h3 {
            font-size: 16px;
          }

          .nx-statement {
            padding: 65px 0;
          }

          .nx-statement-inner {
            align-items: flex-start;
            flex-direction: column;
          }

          .nx-statement h2 {
            font-size: 43px;
          }

          .nx-statement-icon {
            width: 65px;
            height: 65px;
            font-size: 28px;
          }

          .nx-feature-grid {
            grid-template-columns: 1fr;
          }

          .nx-feature-card,
          .nx-feature-card:first-child,
          .nx-feature-card:nth-child(3) {
            padding: 25px 0;
            border-right: 0;
            border-top: 1px solid #d9dbd1;
          }

          .nx-feature-card:first-child {
            border-top: 0;
          }

          .nx-feature-top {
            margin-bottom: 25px;
          }

          .nx-final-cta {
            padding-bottom: 50px;
          }

          .nx-cta-box {
            padding: 40px 24px;
          }

          .nx-cta-content h2 {
            font-size: 43px;
          }

          .nx-cta-actions {
            flex-direction: column;
          }

          .nx-cta-box::after {
            font-size: 250px;
            bottom: -90px;
          }
        }
      `}</style>

      {/* HERO */}

      <section className="nx-hero">
        <div className="nx-wrap nx-hero-grid">
          <div className="nx-hero-copy">
            <span className="nx-label">WELCOME TO NEXORA</span>

            <h1>
              Shopping
              <span>made</span>
              smarter.
            </h1>

            <p>
              Discover technology, explore everyday essentials, and
              find products that make your life better. Welcome to
              a smarter way to shop.
            </p>

            <div className="nx-hero-actions">
              <button
                className="nx-btn nx-btn-primary"
                onClick={handleShop}
              >
                Explore Collection <FiArrowUpRight />
              </button>

              
            </div>
          </div>

          <div className="nx-hero-visual">
            <img
              className="nx-hero-image-main"
              src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&auto=format&fit=crop"
              alt="Modern electronic products"
            />

            <img
              className="nx-hero-image-small"
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop"
              alt="Premium headphones"
            />

            <div className="nx-hero-sticker">
              <div>
                <FiStar />
                <br />
                SHOP
                <br />
                SMARTER
              </div>
            </div>
          </div>
        </div>

        <div className="nx-hero-bottom">
          <div className="nx-wrap nx-hero-bottom-inner">
            <span>Discover</span>
            <span>Choose</span>
            <span>Experience</span>
            <span>Enjoy Nexora</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="nx-intro">
        <div className="nx-wrap nx-intro-grid">
          <div>
            <span className="nx-label">WHO WE ARE</span>

            <h2>
              More than
              <br />
              just a <span>store.</span>
            </h2>
          </div>

          <div className="nx-intro-content">
            <p>
              Nexora is an online shopping destination built around
              convenience, product discovery, and a better customer
              experience.
            </p>

            <p>
              We bring different categories of products together in
              one place, helping customers explore their options and
              make shopping decisions with confidence.
            </p>

            <p>
              Our goal is simple: make finding and purchasing the
              products you need easier, more accessible, and more
              enjoyable.
            </p>

            <button className="nx-intro-link" onClick={handleShop}>
              Discover Nexora <FiArrowUpRight />
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}

      <section className="nx-showcase">
        <div className="nx-wrap">
          <div className="nx-showcase-heading">
            <div>
              <span className="nx-label">EXPLORE OUR WORLD</span>
              <h2>Find your next favourite.</h2>
            </div>

            <p>
              Explore a selection of products designed to fit
              different needs, interests, and lifestyles.
            </p>
          </div>

          <div className="nx-product-grid">
            {products.map((product) => (
              <div
                className={`nx-product-card ${product.className}`}
                key={product.name}
              >
                <img src={product.image} alt={product.name} />

                <div className="nx-product-caption">
                  <span>Explore Nexora</span>
                  <h3>{product.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STATEMENT */}

      <section className="nx-statement">
        <div className="nx-wrap nx-statement-inner">
          <h2>
            Good products.
            <br />
            Better experiences.
            <br />
            Smarter shopping.
          </h2>

          <div className="nx-statement-icon">
            <FiArrowUpRight />
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="nx-features">
        <div className="nx-wrap">
          <div className="nx-features-heading">
            <div>
              <span className="nx-label">THE NEXORA DIFFERENCE</span>
              <h2>
                Why shop
                <br />
                with us?
              </h2>
            </div>

            <p>
              We focus on the details that make online shopping
              easier, from product selection to customer support.
            </p>
          </div>

          <div className="nx-feature-grid">
            {features.map((feature) => (
              <article className="nx-feature-card" key={feature.number}>
                <div className="nx-feature-top">
                  <span>{feature.number}</span>
                  <span className="nx-feature-icon">
                    {feature.icon}
                  </span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="nx-final-cta">
        <div className="nx-wrap">
          <div className="nx-cta-box">
            <div className="nx-cta-content">
              <span className="nx-label">YOUR NEXT DISCOVERY STARTS HERE</span>

              <h2>
                Ready to shop
                <span> smarter?</span>
              </h2>

              <p>
                Explore the Nexora collection and discover products
                that match your needs.
              </p>

              <div className="nx-cta-actions">
                <button
                  className="nx-btn nx-btn-primary"
                  onClick={handleShop}
                >
                  Start Shopping <FiArrowRight />
                </button>

                <button
                  className="nx-btn nx-btn-outline"
                  onClick={handleContact}
                >
                  <FiPhone /> Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
